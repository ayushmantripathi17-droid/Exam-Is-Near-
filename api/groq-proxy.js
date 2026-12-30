// api/groq-proxy.js — ported from exports.groqProxy in functions/index.js
// Env vars: GROQ_API_KEY, GEMINI_API_KEY, FIREBASE_SERVICE_ACCOUNT, ALLOWED_ORIGINS
//
// The in-memory limiter below only smooths bursts on one instance. The real limits are the
// per-user DAILY counter in Firestore (usage/{uid}_{day}) and the per-plan token cap.

const { handleCORS } = require("./_lib/cors");
const { verifyToken } = require("./_lib/auth");
const { isProUid, takeDaily } = require("./_lib/quota");
const { parseInput, readTimetable } = require("./_lib/readTimetable");
const { limitsFor, buildMessages } = require("./_lib/quotaRules");

// The model is chosen by the SERVER from the user's plan. (The app used to send model ids such as
// "claude-sonnet-4-6" that were not on this list, so everyone silently got the default model.)
const MODEL_FREE = "openai/gpt-oss-20b";
const MODEL_PRO = process.env.GROQ_MODEL_PRO || "openai/gpt-oss-120b";
const GEMINI_FALLBACK_MODEL = "gemini-flash-lite-latest";

const _rateLimiter = new Map();
const RATE_LIMIT = 60;
const RATE_WINDOW = 60 * 1000;

function checkRateLimit(uid) {
  const now = Date.now();
  const entry = _rateLimiter.get(uid) || { count: 0, windowStart: now };
  if (now - entry.windowStart > RATE_WINDOW) {
    _rateLimiter.set(uid, { count: 1, windowStart: now });
    return true;
  }
  if (entry.count >= RATE_LIMIT) return false;
  entry.count++;
  _rateLimiter.set(uid, entry);
  return true;
}

module.exports = async (req, res) => {
  if (handleCORS(req, res)) return;
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const decoded = await verifyToken(req, res);
  if (!decoded) return;

  if (!checkRateLimit(decoded.uid)) {
    res.status(429).json({ error: "Too many requests. Please slow down." });
    return;
  }

  const body = req.body || {};
  if (body.timetable) {
    const input = parseInput(body.timetable);
    if (input.error) return void res.status(400).json({ error: input.error });
    if (!process.env.GEMINI_API_KEY) return void res.status(500).json({ error: "AI service not configured" });
    try {
      // Reading a file costs more than a chat message, so it counts for Pro users too.
      const q = await takeDaily(decoded.uid, limitsFor(await isProUid(decoded.uid)).dailyRequests);
      if (!q.ok) return void res.status(429).json({ error: "You have used today's AI limit. Try again tomorrow." });
      const out = await readTimetable(input, process.env.GEMINI_API_KEY);
      return void res.status(out.status).json(out.body);
    } catch (e) {
      console.error("[groqProxy] timetable:", e.message);
      return void res.status(500).json({ error: "Could not read the timetable. Try again." });
    }
  }
  if (!Array.isArray(body.messages) || !body.messages.length) {
    res.status(400).json({ error: "Invalid request: messages array required" });
    return;
  }

  // Plan + daily allowance, decided on the server. If Firestore itself fails we let the request
  // through rather than take the whole AI feature down (logged below).
  let isPro = false;
  let limits = limitsFor(false);
  try {
    isPro = await isProUid(decoded.uid);
    limits = limitsFor(isPro);
    if (!isPro) {
      const q = await takeDaily(decoded.uid, limits.dailyRequests);
      if (!q.ok) {
        res.status(429).json({ error: "Daily free AI limit reached. Upgrade to Pro for more.", code: "FREE_DAILY_LIMIT", limit: q.limit });
        return;
      }
    }
  } catch (e) {
    console.error("[groqProxy] quota check failed, allowing request:", e.message);
  }

  const sanitizedMessages = buildMessages(body.messages, limits.maxInputChars, { demoteSystem: process.env.DEMOTE_CLIENT_SYSTEM === "1" });
  if (sanitizedMessages.length < 2) {
    res.status(400).json({ error: "No valid messages after sanitization" });
    return;
  }

  const model = isPro ? MODEL_PRO : MODEL_FREE;
  const maxTokens = Math.min(typeof body.max_tokens === "number" && body.max_tokens > 0 ? body.max_tokens : 800, limits.maxTokens);
  const temperature = typeof body.temperature === "number" ? Math.min(Math.max(body.temperature, 0), 1) : 0.7;

  // Primary: Groq
  const groqKey = process.env.GROQ_API_KEY;
  if (groqKey) {
    try {
      const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${groqKey}` },
        body: JSON.stringify({ model, max_tokens: maxTokens, messages: sanitizedMessages, temperature }),
      });
      if (groqRes.ok) {
        const data = await groqRes.json();
        res.status(200).json(data);
        return;
      }
      console.warn("[groqProxy] Groq error, falling back to Gemini:", groqRes.status);
    } catch (err) {
      console.warn("[groqProxy] Groq fetch error, falling back to Gemini:", err.message);
    }
  } else {
    console.warn("[groqProxy] GROQ_API_KEY empty, going straight to Gemini");
  }

  // Fallback: Gemini, reshaped into the OpenAI-style contract
  const geminiKey = process.env.GEMINI_API_KEY;
  if (!geminiKey) {
    res.status(500).json({ error: "AI service not configured" });
    return;
  }

  try {
    const systemText = sanitizedMessages
      .filter((m) => m.role === "system")
      .map((m) => m.content)
      .join("\n\n");
    const contents = sanitizedMessages
      .filter((m) => m.role !== "system")
      .map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] }));

    if (!contents.length) {
      res.status(400).json({ error: "No valid messages after sanitization" });
      return;
    }

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_FALLBACK_MODEL}:generateContent?key=${geminiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents,
          ...(systemText ? { systemInstruction: { parts: [{ text: systemText }] } } : {}),
          generationConfig: { maxOutputTokens: maxTokens, temperature },
        }),
      }
    );
    const data = await geminiRes.json();

    if (!geminiRes.ok) {
      console.error("[groqProxy] Gemini error:", geminiRes.status, data?.error?.message);
      res.status(geminiRes.status).json({ error: data?.error?.message || "Gemini error" });
      return;
    }

    const text = (data.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("");

    res.status(200).json({
      id: data.responseId || "gemini-" + Date.now(),
      model: GEMINI_FALLBACK_MODEL,
      choices: [
        {
          index: 0,
          message: { role: "assistant", content: text },
          finish_reason: data.candidates?.[0]?.finishReason === "MAX_TOKENS" ? "length" : "stop",
        },
      ],
      usage: {
        prompt_tokens: data.usageMetadata?.promptTokenCount,
        completion_tokens: data.usageMetadata?.candidatesTokenCount,
        total_tokens: data.usageMetadata?.totalTokenCount,
      },
    });
  } catch (err) {
    console.error("[groqProxy] Gemini fetch error:", err.message);
    res.status(500).json({ error: "Proxy network error" });
  }
};

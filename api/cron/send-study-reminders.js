// api/cron/send-study-reminders.js — one push per day to everyone who turned on the daily reminder.
// Triggered by Vercel Cron (see vercel.json): 13:30 UTC = 19:00 IST. Vercel Hobby crons run once a
// day with up to ~1 hour of timing slack, so this is a daily nudge, not an alarm clock.
// Auth: Vercel sends `Authorization: Bearer <CRON_SECRET>` when CRON_SECRET is set (set it!).
// Messages are data-only; the service worker (public/sw.js) shows them, so there are no duplicates.

const admin = require("../_lib/firebaseAdmin");
const db = admin.firestore();

const BATCH = 500; // sendEach limit
const MAX_TOKENS_PER_RUN = 5000; // protects the free read quota (1 read per token)

module.exports = async (req, res) => {
  const auth = req.headers.authorization || "";
  if (!process.env.CRON_SECRET || auth !== `Bearer ${process.env.CRON_SECRET}`) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  try {
    const snap = await db.collection("fcm_tokens").limit(MAX_TOKENS_PER_RUN).get();
    const rescued = await require("../_lib/radar").runAuto().catch((e) => { console.error("[radar]", e); return new Set(); });
    let entries = snap.docs.map((d) => ({ uid: d.id, token: d.data().token })).filter((e) => typeof e.token === "string" && e.token);
    entries = entries.filter((e) => !rescued.has(e.uid)); // they already got a personal one
    let sent = 0;
    let removed = 0;

    for (let i = 0; i < entries.length; i += BATCH) {
      const chunk = entries.slice(i, i + BATCH);
      const result = await admin.messaging().sendEach(
        chunk.map((e) => ({
          token: e.token,
          data: { title: "Exam Is Near", body: "Time for today's study session. Even 25 minutes counts.", url: "/" },
        }))
      );
      const dead = [];
      result.responses.forEach((r, idx) => {
        if (r.success) sent++;
        else if (r.error && /registration-token-not-registered|invalid-registration-token|invalid-argument/.test(r.error.code || "")) dead.push(chunk[idx].uid);
      });
      // Tokens the browser has dropped (uninstalled, permission revoked) are removed so they stop costing reads.
      await Promise.all(dead.map((uid) => db.collection("fcm_tokens").doc(uid).delete().catch(() => {})));
      removed += dead.length;
    }
    await db.collection("app_config").doc("cronStatus").set({ at: Date.now(), sent, rescued: rescued.size });
    res.status(200).json({ result: { tokens: entries.length, sent, removed } });
  } catch (e) {
    console.error("[send-study-reminders]", e);
    res.status(500).json({ error: "Failed to send reminders" });
  }
};

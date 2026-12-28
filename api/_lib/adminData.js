// Super-admin data tools: full user export, Firestore explorer, course manager config.
const admin = require("./firebaseAdmin");
const db = admin.firestore();
const { userCode } = require("./userCode");
const fail = (code, message) => Object.assign(new Error(message), { code });
const LOCKED = ["payments", "payment_logs", "admin_audit", "coupons"]; // accounting, audit trail, coupon guards

const enc = (v) => v && typeof v.toDate === "function" ? { __ts: v.toDate().toISOString() }
  : Array.isArray(v) ? v.map(enc) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, enc(x)])) : v;
const dec = (v) => Array.isArray(v) ? v.map(dec) : v && typeof v === "object"
  ? (typeof v.__ts === "string" ? admin.firestore.Timestamp.fromDate(new Date(v.__ts)) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, dec(x)]))) : v;
function parts(path) {
  const s = String(path || "").split("/").filter(Boolean);
  if (s.length > 12 || s.some((x) => x === "." || x === "..")) throw fail(400, "Invalid path.");
  return s;
}
const writable = (path) => {
  const s = parts(path);
  if (!s.length || s.length % 2) throw fail(400, "Pick a document.");
  if (LOCKED.includes(s[0])) throw fail(400, `${s[0]} is read-only here.`);
  return db.doc(s.join("/"));
};
const list = (q) => q.get().then((r) => r.docs.map((d) => ({ id: d.id, ...enc(d.data()) })));
// Names are shown in the app with innerHTML, so strip markup characters.
const clean = (v) => typeof v === "string" ? v.replace(/'/g, "’").replace(/[<>"`\\]/g, "").slice(0, 500)
  : Array.isArray(v) ? v.map(clean) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [clean(k), clean(x)])) : v;

const DAY = 86400000;
const dayNo = (v) => { const t = new Date(v).getTime(); return Number.isNaN(t) ? null : Math.floor((t + 19800000) / DAY); }; // India days
// users: [{ joined, lastSeen, practised, days: Set of India day numbers }]
function retentionOf(users, today) {
  const d1 = users.filter((u) => today - u.joined >= 2), d7 = users.filter((u) => today - u.joined >= 7);
  return {
    signups: users.length, practised: users.filter((u) => u.practised).length,
    d1: d1.filter((u) => u.days.has(u.joined + 1)).length, d1Of: d1.length,
    d7: d7.filter((u) => u.lastSeen - u.joined >= 7 || [...u.days].some((d) => d - u.joined >= 7)).length, d7Of: d7.length,
  };
}

// Groq first, then Gemini, like the app's own assistant. Failures say why.
async function askAI(system, user) {
  const why = [];
  const post = async (name, url, headers, body, read) => {
    try {
      const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body) });
      const j = await r.json();
      const text = r.ok && read(j);
      if (text) return text;
      why.push(`${name} ${r.status}: ${String(j.error?.message || "empty reply").slice(0, 120)}`);
    } catch (e) { why.push(`${name}: ${e.message}`); }
    return null;
  };
  const { GROQ_API_KEY: groq, GEMINI_API_KEY: gemini } = process.env;
  const text = (groq && await post("Groq", "https://api.groq.com/openai/v1/chat/completions", { Authorization: "Bearer " + groq },
      { model: process.env.GROQ_MODEL_PRO || "openai/gpt-oss-120b", max_tokens: 4000, messages: [{ role: "system", content: system }, { role: "user", content: user }] },
      (j) => j.choices?.[0]?.message?.content))
    || (gemini && await post("Gemini", "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=" + gemini, {},
      { systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: [{ text: user }] }] },
      (j) => j.candidates?.[0]?.content?.parts?.map((p) => p.text).join("")));
  if (!text) throw fail(502, "AI failed. " + why.join(" | "));
  return text;
}

module.exports = (audit) => ({
  async retention() {
    const today = dayNo(Date.now()), map = new Map();
    let token;
    do {
      const page = await admin.auth().listUsers(1000, token);
      for (const u of page.users) {
        const joined = dayNo(u.metadata.creationTime);
        if (today - joined <= 90) map.set(u.uid, { joined, lastSeen: dayNo(u.metadata.lastRefreshTime || u.metadata.lastSignInTime) ?? joined, practised: false, days: new Set() });
      }
      token = page.pageToken;
    } while (token);
    const [st, mock] = await Promise.all([db.collection("study_tracker").limit(2000).get(), db.collection("mock_attempts").limit(5000).get()]);
    const seen = (u, v) => { const d = dayNo(v); if (d !== null) u.days.add(d); };
    st.docs.forEach((doc) => {
      const u = map.get(doc.id);
      if (!u) return;
      for (const [k, v] of Object.entries(doc.data())) {
        if (/^studyLog(_|$)/.test(k)) Object.entries(v || {}).forEach(([date, x]) => x?.hours > 0 && seen(u, date));
        if (/^quizLog(_|$)/.test(k) && Array.isArray(v)) v.forEach((q) => { u.practised = true; seen(u, q.date); });
      }
    });
    mock.docs.forEach((doc) => { const m = doc.data(), u = map.get(m.uid); if (u) { u.practised = true; seen(u, m.createdAt?.toDate?.() || m.createdAt); } });
    return retentionOf([...map.values()], today);
  },
  async dbGet(p, by) {
    const s = parts(p.path);
    if (!s.length) return { collections: (await db.listCollections()).map((c) => c.id) };
    const path = s.join("/");
    if (s.length % 2) {
      let q = db.collection(path).orderBy("__name__").limit(50);
      if (p.after) q = q.startAfter(String(p.after));
      const ids = (await q.get()).docs.map((d) => d.id);
      return { ids, next: ids.length === 50 ? ids[49] : null };
    }
    const ref = db.doc(path), snap = await ref.get();
    await audit(by, "db_read", null, path);
    return { data: snap.exists ? enc(snap.data()) : null, subs: (await ref.listCollections()).map((c) => c.id) };
  },
  async dbSave(p, by) {
    const ref = writable(p.path);
    if (!p.data || typeof p.data !== "object" || Array.isArray(p.data)) throw fail(400, "Data must be a JSON object.");
    await ref.set(dec(p.data));
    await audit(by, "db_save", null, ref.path);
    return {};
  },
  async dbDelete(p, by) {
    const ref = writable(p.path);
    await db.recursiveDelete(ref);
    await audit(by, "db_delete", null, ref.path);
    return {};
  },
  async userData(p, by) {
    const uid = String(p.uid || "");
    if (!uid || uid.length > 128 || uid.includes("/")) throw fail(400, "Valid uid required.");
    const rec = await admin.auth().getUser(uid).catch(() => { throw fail(404, "User not found."); });
    const { passwordHash, passwordSalt, ...auth } = rec.toJSON();
    const data = { auth };
    for (const c of ["users", "study_tracker", "proUsers"]) data[c] = enc((await db.collection(c).doc(uid).get()).data() || null);
    for (const c of ["users", "user-files"]) for (const sub of await db.collection(c).doc(uid).listCollections()) data[`${c}/${sub.id}`] = await list(sub.limit(500));
    for (const c of ["mock_attempts", "feedback", "question_reports", "payments", "payment_logs", "free_grants", "usage"])
      data[c] = await list(db.collection(c).where("uid", "==", uid).limit(500));
    await audit(by, "view_user_data", uid, "", rec);
    return { data };
  },
  async broadcast(p, by) {
    const title = String(p.title || "").trim().slice(0, 100), body = String(p.body || "").trim().slice(0, 300);
    if (!title || !body) throw fail(400, "Title and message are required.");
    const tokens = (await db.collection("fcm_tokens").limit(10000).get()).docs.map((d) => d.data().token).filter(Boolean);
    let sent = 0;
    for (let i = 0; i < tokens.length; i += 500) {
      const r = await admin.messaging().sendEach(tokens.slice(i, i + 500).map((token) => ({ token, data: { title, body, url: "/" } })));
      sent += r.successCount;
    }
    await audit(by, "broadcast", null, `${title} (${sent}/${tokens.length})`);
    return { sent, total: tokens.length };
  },
  async signOutUser(p, by) {
    const uid = String(p.uid || "");
    const rec = await admin.auth().getUser(uid).catch(() => { throw fail(404, "User not found."); });
    await admin.auth().revokeRefreshTokens(uid);
    await audit(by, "sign_out_user", uid, "", rec);
    return {};
  },
  async exportUsers(p, by) {
    const pro = Object.fromEntries((await db.collection("proUsers").get()).docs.map((d) => [d.id, d.data()]));
    const users = [];
    let token;
    do {
      const page = await admin.auth().listUsers(1000, token);
      for (const u of page.users) {
        const x = pro[u.uid], on = x?.isPro === true && x.expiresAt > Date.now();
        users.push({ id: userCode(u.uid, u.displayName || u.email), uid: u.uid, email: u.email || "", name: u.displayName || "", plan: on ? x.plan || x.planType : "free",
          joined: u.metadata.creationTime, lastLogin: u.metadata.lastSignInTime || "", disabled: u.disabled });
      }
      token = page.pageToken;
    } while (token && users.length < 20000);
    await audit(by, "export_users", null, `${users.length} users`);
    return { users };
  },
  async dbExport(p, by) {
    const s = parts(p.path);
    if (!(s.length % 2)) throw fail(400, "Open a collection first.");
    const docs = await list(db.collection(s.join("/")).limit(5000));
    await audit(by, "db_export", null, `${s.join("/")} (${docs.length})`);
    return { docs };
  },
  async aiReport(p, by) {
    if (!process.env.GROQ_API_KEY && !process.env.GEMINI_API_KEY) throw fail(400, "No AI key is set on Vercel.");
    const courses = {};
    (await db.collection("study_tracker").limit(2000).get()).docs.forEach((d) => {
      for (const [k, v] of Object.entries(d.data())) {
        const m = /^(studyLog|quizLog)_(.+)$/.exec(k);
        if (!m) continue;
        const c = (courses[m[2]] ||= { students: new Set(), tests: 0, got: 0, max: 0, hours: 0 });
        c.students.add(d.id);
        if (m[1] === "quizLog" && Array.isArray(v)) v.forEach((q) => { c.tests++; c.got += Number(q.score) || 0; c.max += Number(q.total) || 0; });
        else Object.values(v || {}).forEach((x) => { c.hours += Number(x?.hours) || 0; });
      }
    });
    Object.values(courses).forEach((c) => { c.students = c.students.size; });
    const stats = { retention: await this.retention(), courses }; // totals only, no names or emails
    const text = await askAI("You analyse a study app. Using only these figures, write plain text: current trends, weak spots, and 5 specific improvements. Say when the sample is too small.", JSON.stringify(stats));
    await audit(by, "ai_report", null, "");
    return { text };
  },
  async getCourses() {
    return { config: (await db.collection("app_config").doc("courses").get()).data()?.config || {} };
  },
  async saveCourses(p, by) {
    const config = clean(p.config && typeof p.config === "object" ? p.config : {});
    if (JSON.stringify(config).length > 300000) throw fail(400, "Course config is too large.");
    await db.collection("app_config").doc("courses").set({ config, updatedAt: Date.now(), updatedBy: by.email });
    await audit(by, "save_courses", null, String(p.note || "").slice(0, 100));
    return { config };
  },
});
module.exports.retentionOf = retentionOf;
module.exports.askAI = askAI;

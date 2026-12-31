// Super-admin data tools: full user export, Firestore explorer, course manager config.
const admin = require("./firebaseAdmin");
const db = admin.firestore();
const radar = require("./radar");
const { cleanOffer } = require("./offer");
const { questionId } = require("./questionId");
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

const qbRef = (p) => {
  const ok = (v) => /^[A-Za-z0-9_-]{1,60}$/.test(v || "");
  if (!ok(p.course) || !ok(p.subject)) throw fail(400, "Pick a course and subject.");
  return db.collection("app_config").doc(`qb_${p.course}_${p.subject}`);
};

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
    const only = Array.isArray(p.uids) ? new Set(p.uids) : null;
    const tokens = (await db.collection("fcm_tokens").limit(10000).get()).docs.filter((d) => !only || only.has(d.id)).map((d) => d.data().token).filter(Boolean);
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
    Object.values(courses).forEach((c) => {
      c.students = c.students.size;
      c.averagePercent = c.max ? Math.round((c.got / c.max) * 100) : null;
      delete c.got; delete c.max;
    });
    const now = Date.now(), users = { total: 0, newLast7Days: 0, newLast30Days: 0, activeLast7Days: 0 };
    let token;
    do {
      const page = await admin.auth().listUsers(1000, token);
      for (const u of page.users) {
        const age = (v) => (now - new Date(v).getTime()) / DAY;
        users.total++;
        if (age(u.metadata.creationTime) <= 7) users.newLast7Days++;
        if (age(u.metadata.creationTime) <= 30) users.newLast30Days++;
        if (age(u.metadata.lastRefreshTime || u.metadata.lastSignInTime) <= 7) users.activeLast7Days++;
      }
      token = page.pageToken;
    } while (token);
    const pro = (await db.collection("proUsers").get()).docs.map((d) => d.data());
    const count = async (c) => (await db.collection(c).count().get()).data().count;
    const money = {
      activePro: pro.filter((x) => x.isPro && x.expiresAt > now).length,
      paidEver: pro.filter((x) => x.amountPaid > 0).length,
      expiredPro: pro.filter((x) => x.expiresAt <= now).length,
    };
    const support = { feedback: await count("feedback"), questionReports: await count("question_reports"), mockAttempts: await count("mock_attempts") };
    const stats = { users, money, support, retention: await this.retention(), courses }; // totals only, no names or emails
    const question = String(p.question || "").trim().slice(0, 500);
    const text = await askAI("You advise the owner of a study app. Base every claim on the figures given and quote them. Write plain text without markdown. "
      + (question ? "Answer the question directly, then suggest what to do. If the figures cannot answer it, say what data is missing." : "Report current trends, weak spots and 5 specific improvements.")
      + " Say when the sample is too small.", JSON.stringify(stats) + (question ? "\nQuestion: " + question : ""));
    await audit(by, "ai_report", null, "");
    return { text };
  },
  async radar() {
    const { tokens, students, ...r } = await radar.scan();
    return { ...r, students: students.slice(0, 200).map(({ a, ...s }) => s) };
  },
  async radarSend(p, by) {
    const r = await radar.scan(), s = r.students.find((x) => x.uid === p.uid);
    if (!s || !(await radar.send(s, r.tokens.get(s.uid)))) throw fail(400, "Not sent: no device, or reminded in the last 3 days.");
    await audit(by, "rescue_send", s.uid, s.message);
    return {};
  },
  async radarAuto(p, by) {
    await db.collection("app_config").doc("radar").set({ auto: p.on === true });
    await audit(by, "rescue_auto", null, p.on === true ? "on" : "off");
    return {};
  },
  async health() {
    const keys = ["GROQ_API_KEY", "GEMINI_API_KEY", "CRON_SECRET", "RAZORPAY_KEY_ID", "RAZORPAY_KEY_SECRET", "ADMIN_EMAIL"];
    const run = (await db.collection("app_config").doc("cronStatus").get()).data();
    return { rows: [...keys.map((k) => [k, process.env[k] ? "Set" : "Missing"]),
      ["Server version", (process.env.VERCEL_GIT_COMMIT_SHA || "unknown").slice(0, 7)],
      ["Last daily reminder run", run ? `${new Date(run.at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}: ${run.sent} general, ${run.rescued} rescue` : "Not recorded yet"]] };
  },
  async qbGet(p) {
    return { items: (await qbRef(p).get()).data()?.items || [] };
  },
  async qbSave(p, by) {
    const safe = (v) => String(v ?? "").replace(/</g, "＜").replace(/>/g, "＞").replace(/"/g, "”").replace(/'/g, "’").replace(/`/g, "‘").slice(0, 1000);
    const items = (Array.isArray(p.items) ? p.items : []).slice(0, 1000).map((x) => ({ q: safe(x.q), options: (x.options || []).map(safe), answer: Number(x.answer), explanation: safe(x.explanation), unit: safe(x.unit), topic: safe(x.topic) }));
    if (items.some((x) => !x.q || x.options.length !== 4 || ![0, 1, 2, 3].includes(x.answer))) throw fail(400, "Each question needs text, 4 options and one correct answer.");
    await qbRef(p).set({ items });
    await audit(by, "qb_save", null, `${p.course}/${p.subject} (${items.length})`);
    return { items };
  },
  async replyNote(p, by) {
    const kind = p.kind === "question_reports" ? "question_reports" : "feedback", text = String(p.text || "").trim().slice(0, 300), id = String(p.id || "");
    if (!text || !id || id.includes("/")) throw fail(400, "Write a reply first.");
    const ref = db.collection(kind).doc(id), note = (await ref.get()).data();
    if (!note) throw fail(404, "Message not found.");
    const token = note.uid ? (await db.collection("fcm_tokens").doc(note.uid).get()).data()?.token : null;
    let delivered = false;
    if (token) try { await admin.messaging().send({ token, data: { title: "Reply from ArkSetu", body: text, url: "/" } }); delivered = true; } catch (_) { /* device gone */ }
    await ref.update({ replies: admin.firestore.FieldValue.arrayUnion({ text, at: Date.now(), delivered }) });
    await audit(by, "reply_note", note.uid || null, text);
    return { delivered };
  },
  async segment(p, by) {
    const study = new Map((await db.collection("study_tracker").limit(3000).get()).docs.map((d) => [d.id, d.data()]));
    const pro = new Map((await db.collection("proUsers").get()).docs.map((d) => [d.id, d.data()]));
    const courses = new Set(), users = [];
    let token;
    do {
      const page = await admin.auth().listUsers(1000, token);
      for (const u of page.users) {
        const data = study.get(u.uid) || {}, own = Object.keys(data).map((k) => /^(?:studyLog|quizLog)_(.+)$/.exec(k)?.[1]).filter(Boolean);
        own.forEach((c) => courses.add(c));
        if (p.course && !own.includes(p.course)) continue;
        const a = radar.analyse(data, Date.now()), x = pro.get(u.uid), isPro = !!x?.isPro && x.expiresAt > Date.now();
        const idle = a.idle ?? Math.floor((Date.now() - new Date(u.metadata.lastRefreshTime || u.metadata.creationTime).getTime()) / DAY);
        const match = { pro: isPro, free: !isPro, inactive: idle >= 7, weak: a.recent !== null && a.recent < 60, strong: a.recent >= 60 }[p.filter] ?? true;
        if (match) users.push({ uid: u.uid, name: u.displayName || u.email || u.uid, isPro, idle, average: a.recent });
      }
      token = page.pageToken;
    } while (token);
    await audit(by, "segment", null, `${p.filter || "all"} ${p.course || ""}`);
    return { users: users.slice(0, 500), total: users.length, courses: [...courses].sort() };
  },
  async weakAreas(p, by) {
    const uid = String(p.uid || "");
    if (!uid || uid.includes("/")) throw fail(400, "Valid uid required.");
    const { quizzes } = radar.analyse((await db.collection("study_tracker").doc(uid).get()).data(), Date.now());
    await audit(by, "weak_areas", uid, "");
    return { areas: require("./weakness").weakAreas(quizzes).slice(0, 30) };
  },
  // Search by question ID (12 digits), set ID, or a user's UID.
  async qSearch(p, by) {
    const term = String(p.term || "").replace(/\s/g, "");
    if (!term || term.includes("/")) throw fail(400, "Enter a question ID, set ID or UID.");
    const docs = (await db.collection("study_tracker").limit(3000).get()).docs;
    const hits = [];
    for (const d of docs) for (const [k, v] of Object.entries(d.data())) {
      if (!/^quizLog(_|$)/.test(k) || !Array.isArray(v)) continue;
      for (const set of v) (set.questions || []).forEach((q) => {
        const id = questionId(q);
        if (id === term || String(set.id) === term || d.id === term)
          hits.push({ uid: d.id, setId: String(set.id), date: set.date, subject: set.subjectName || "", id, q: q.q, options: q.options || [], answer: q.answer, selected: q.userAnswer ?? null });
      });
      if (hits.length >= 500) break;
    }
    const names = new Map(), uids = [...new Set(hits.map((h) => h.uid))];
    for (let i = 0; i < uids.length; i += 100)
      (await admin.auth().getUsers(uids.slice(i, i + 100).map((uid) => ({ uid })))).users.forEach((u) => names.set(u.uid, u.displayName || u.email));
    await audit(by, "question_search", null, term);
    return { hits: hits.slice(0, 500).map((h) => ({ ...h, name: names.get(h.uid) || h.uid })), users: uids.length };
  },
  async getOffer() {
    return { offer: (await db.collection("public").doc("offer").get()).data() || {} };
  },
  async saveOffer(p, by) {
    const offer = cleanOffer(p.offer || {});
    await db.collection("public").doc("offer").set(offer);
    await audit(by, "save_offer", null, `${offer.on ? "on" : "off"}: ${offer.title}`);
    return { offer };
  },
  async getCourses() {
    return { config: (await db.collection("app_config").doc("courses").get()).data()?.config || {} };
  },
  async saveCourses(p, by) {
    const config = clean(p.config && typeof p.config === "object" ? p.config : {});
    if (JSON.stringify(config).length > 300000) throw fail(400, "Course config is too large.");
    await db.collection("app_config").doc("courses").set({ config, updatedAt: Date.now() });
    await audit(by, "save_courses", null, String(p.note || "").slice(0, 100));
    return { config };
  },
});
module.exports.retentionOf = retentionOf;
module.exports.askAI = askAI;

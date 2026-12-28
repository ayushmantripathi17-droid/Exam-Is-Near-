// Student Rescue Radar: finds students who are slipping and sends each a reminder.
const admin = require("./firebaseAdmin");
const DAY = 86400000, COOLDOWN = 3 * DAY;
const mean = (a) => a.length ? Math.round(a.reduce((s, x) => s + x, 0) / a.length) : null;

// One study_tracker document -> risk reasons, weakest topic and per-topic mistakes.
function analyse(data, now) {
  const quizzes = [], times = [], topics = {}, chapters = {};
  for (const [k, v] of Object.entries(data || {})) {
    if (/^quizLog(_|$)/.test(k) && Array.isArray(v)) quizzes.push(...v);
    if (/^studyLog(_|$)/.test(k)) for (const [d, x] of Object.entries(v || {})) if (x?.hours > 0) times.push(Date.parse(d));
  }
  quizzes.sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
  for (const q of quizzes) {
    times.push(Date.parse(q.date));
    if (q.chapter && q.chapter !== "All Chapters") (chapters[`${q.subjectName}: ${q.chapter}`] ||= []).push(Number(q.pct) || 0);
    for (const x of q.questions || []) {
      if (!x.topic) continue;
      const t = (topics[x.topic] ||= { tries: 0, wrong: 0 });
      t.tries++;
      if (!x.correct) t.wrong++;
    }
  }
  const last = Math.max(0, ...times.filter(Number.isFinite)), idle = last ? Math.floor((now - last) / DAY) : null;
  const pct = quizzes.map((q) => Number(q.pct) || 0), recent = mean(pct.slice(-3)), before = mean(pct.slice(-6, -3));
  const reasons = [];
  if (idle >= 3) reasons.push(`No study for ${idle} days`);
  if (before !== null && before - recent >= 10) reasons.push(`Scores fell from ${before}% to ${recent}%`);
  else if (pct.length >= 3 && recent < 50) reasons.push(`Recent average ${recent}%`);
  const weakTopic = Object.entries(topics).filter(([, t]) => t.tries >= 2 && t.wrong).sort(([, a], [, b]) => b.wrong / b.tries - a.wrong / a.tries)[0];
  const weakChapter = Object.entries(chapters).map(([n, a]) => [n, mean(a)]).filter(([, m]) => m < 60).sort((a, b) => a[1] - b[1])[0];
  return { reasons, idle, last, recent, topic: weakTopic?.[0] || weakChapter?.[0] || null, topics, quizzes };
}

const message = (name, a) => {
  const first = String(name || "").split(" ")[0] || "Hi";
  return a.topic ? `${first}, revise ${a.topic} today. One short practice set is enough.`
    : a.idle >= 3 ? `${first}, it has been ${a.idle} days. 25 minutes today gets you back on track.`
      : `${first}, one practice set today will help you get your score back up.`;
};

async function scan() {
  const db = admin.firestore(), now = Date.now();
  const [st, tok, log, cfg] = await Promise.all([db.collection("study_tracker").limit(3000).get(), db.collection("fcm_tokens").limit(10000).get(),
    db.collection("rescue_log").limit(3000).get(), db.collection("app_config").doc("radar").get()]);
  const tokens = new Map(tok.docs.map((d) => [d.id, d.data().token]));
  const sentLog = new Map(log.docs.map((d) => [d.id, d.data()]));
  const heat = {}, students = [], outcome = { sent: sentLog.size, cameBack: 0, improved: 0 };
  for (const doc of st.docs) {
    const a = analyse(doc.data(), now), sent = sentLog.get(doc.id);
    for (const [name, t] of Object.entries(a.topics)) {
      const h = (heat[name] ||= { topic: name, tries: 0, wrong: 0, students: 0 });
      h.tries += t.tries; h.wrong += t.wrong; h.students++;
    }
    if (sent) {
      if (a.last > sent.sentAt) outcome.cameBack++;
      const after = mean(a.quizzes.filter((q) => Date.parse(q.date) > sent.sentAt).map((q) => Number(q.pct) || 0));
      if (after !== null && sent.average !== null && after > sent.average) outcome.improved++;
    }
    if (a.reasons.length) students.push({ uid: doc.id, a, reasons: a.reasons, canSend: !!tokens.get(doc.id), lastSent: sent?.sentAt || null });
  }
  const names = new Map();
  for (let i = 0; i < students.length; i += 100)
    (await admin.auth().getUsers(students.slice(i, i + 100).map((s) => ({ uid: s.uid })))).users.forEach((u) => names.set(u.uid, u.displayName || u.email));
  students.forEach((s) => { s.name = names.get(s.uid) || s.uid; s.message = message(names.get(s.uid), s.a); });
  return { auto: cfg.data()?.auto === true, students, tokens, outcome, heat: Object.values(heat).sort((a, b) => b.wrong - a.wrong).slice(0, 20) };
}

// Returns false when the student has no device or was reminded in the last three days.
async function send(s, token) {
  if (!token || (s.lastSent && Date.now() - s.lastSent < COOLDOWN)) return false;
  try { await admin.messaging().send({ token, data: { title: "ArkSetu", body: s.message, url: "/" } }); } catch (_) { return false; }
  await admin.firestore().collection("rescue_log").doc(s.uid).set({ sentAt: Date.now(), average: s.a.recent, message: s.message });
  return true;
}

async function runAuto() {
  const r = await scan(), done = new Set();
  if (r.auto) for (const s of r.students.slice(0, 500)) if (await send(s, r.tokens.get(s.uid))) done.add(s.uid);
  return done;
}
module.exports = { analyse, scan, send, runAuto };

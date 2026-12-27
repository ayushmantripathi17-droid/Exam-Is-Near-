// Super-admin data tools: full user export, Firestore explorer, course manager config.
const admin = require("./firebaseAdmin");
const db = admin.firestore();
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

module.exports = (audit) => ({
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

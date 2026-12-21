// api/_lib/quota.js — per-user daily AI counter in Firestore (usage/{uid}_{YYYY-MM-DD}, IST day).
// Only FREE users write a counter doc (each write counts against the Spark plan's 20K writes/day);
// Pro users are only checked for their plan (cached 60s) and use the abuse cap below.
"use strict";
const admin = require("./firebaseAdmin");
const { dayKey } = require("./quotaRules");
const db = admin.firestore();

const _planCache = new Map(); // uid -> { isPro, at }
const PLAN_TTL_MS = 60 * 1000;

async function isProUid(uid) {
  const hit = _planCache.get(uid);
  if (hit && Date.now() - hit.at < PLAN_TTL_MS) return hit.isPro;
  const snap = await db.collection("proUsers").doc(uid).get();
  const d = snap.exists ? snap.data() : null;
  const isPro = !!(d && d.isPro === true && typeof d.expiresAt === "number" && d.expiresAt > Date.now());
  _planCache.set(uid, { isPro, at: Date.now() });
  if (_planCache.size > 5000) _planCache.clear();
  return isPro;
}

// Atomically take one request from today's allowance. Returns { ok, used, limit }.
async function takeDaily(uid, limit) {
  const ref = db.collection("usage").doc(`${uid}_${dayKey()}`);
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const used = snap.exists ? snap.data().count || 0 : 0;
    if (used >= limit) return { ok: false, used, limit };
    tx.set(ref, { uid, day: dayKey(), count: used + 1, updatedAt: Date.now() }, { merge: true });
    return { ok: true, used: used + 1, limit };
  });
}

module.exports = { isProUid, takeDaily };

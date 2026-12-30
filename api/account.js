// api/account.js — "Export my data" and "Delete my account" (India's DPDP Act: access + erasure).
// One function with an `action` so the project stays under Vercel Hobby's 12-function limit.
//   POST { action: "export" }                          -> JSON of everything stored about the caller
//   POST { action: "delete", confirmEmail: "<email>" } -> removes the Auth account and the user's data
// Env: FIREBASE_SERVICE_ACCOUNT, ALLOWED_ORIGINS. Optional: SUPER_ADMIN_EMAIL.
//
// Kept on purpose when an account is deleted: payments / payment_logs (tax and accounting records
// must be retained) and coupon redemption markers (anti-abuse, no personal data beyond the uid).
// Say this in the privacy policy.

const { handleCORS } = require("./_lib/cors");
const { verifyToken } = require("./_lib/auth");
const admin = require("./_lib/firebaseAdmin");
const { logEvent } = require("./_lib/paylog");
const db = admin.firestore();

const SUPER = (process.env.SUPER_ADMIN_EMAIL || "ayushmantripathi17@gmail.com").toLowerCase();
const REAUTH_WINDOW_S = 10 * 60; // deletion needs a sign-in within the last 10 minutes

const fail = (status, message, code) => Object.assign(new Error(message), { status, code });

async function exportData(uid, email) {
  const one = async (col) => {
    const s = await db.collection(col).doc(uid).get();
    return s.exists ? s.data() : null;
  };
  const [profile, tracker, pro, campusBackup] = await Promise.all([one("users"), one("study_tracker"), one("proUsers"), one("campus_backup")]);
  const filesSnap = await db.collection("user-files").doc(uid).collection("files").get();
  const paySnap = await db.collection("payments").where("uid", "==", uid).get();
  const usageSnap = await db.collection("usage").where("uid", "==", uid).get();
  const byUid = async (col) => (await db.collection(col).where("uid", "==", uid).get()).docs.map((d) => ({ id: d.id, ...d.data() }));
  const [mockAttempts, feedback, questionReports] = await Promise.all([byUid("mock_attempts"), byUid("feedback"), byUid("question_reports")]);
  // Admin-only moderation fields are not the user's content; leave them out of the export.
  if (profile) for (const k of ["banned", "bannedAt", "bannedBy", "banReason"]) delete profile[k];
  return {
    exportedAt: new Date().toISOString(),
    account: { uid, email },
    profile,
    studyTracker: tracker,
    campusBackup,
    pushToken: (await db.collection("fcm_tokens").doc(uid).get()).exists ? "registered" : null,
    subscription: pro,
    files: filesSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
    payments: paySnap.docs.map((d) => d.data()),
    aiUsage: usageSnap.docs.map((d) => d.data()),
    mockAttempts,
    feedback,
    questionReports,
  };
}

async function deleteAccount(decoded, confirmEmail) {
  const { uid } = decoded;
  const email = (decoded.email || "").toLowerCase();
  if (email === SUPER) throw fail(400, "This account cannot be deleted from the app.");
  if (!email || String(confirmEmail || "").toLowerCase() !== email) throw fail(400, "confirmEmail must match your account email.", "CONFIRM_EMAIL");
  if (!decoded.auth_time || Date.now() / 1000 - decoded.auth_time > REAUTH_WINDOW_S)
    throw fail(403, "Please sign in again, then retry deleting your account.", "REAUTH_REQUIRED");

  // Data first, Auth account last: if anything fails midway the user can still sign in and retry.
  await Promise.all([
    db.recursiveDelete(db.collection("users").doc(uid)),
    db.recursiveDelete(db.collection("user-files").doc(uid)),
    db.collection("study_tracker").doc(uid).delete(),
    db.collection("campus_backup").doc(uid).delete(),
    db.collection("proUsers").doc(uid).delete(),
    db.collection("fcm_tokens").doc(uid).delete(),
  ]);
  for (const col of ["usage", "mock_attempts", "feedback", "question_reports"]) {
    const snap = await db.collection(col).where("uid", "==", uid).get();
    await Promise.all(snap.docs.map((d) => d.ref.delete()));
  }
  await admin.auth().deleteUser(uid);
  await logEvent("admin_audit", { action: "self_delete_account", uid, by: "user", note: "DPDP erasure request" });
}

module.exports = async (req, res) => {
  if (handleCORS(req, res)) return;
  if (req.method !== "POST") {
    res.status(405).json({ error: { message: "Method not allowed" } });
    return;
  }
  const decoded = await verifyToken(req, res);
  if (!decoded) return;

  const body = req.body && req.body.data ? req.body.data : req.body || {};
  try {
    if (body.action === "export") {
      res.status(200).json({ result: await exportData(decoded.uid, decoded.email || "") });
    } else if (body.action === "delete") {
      await deleteAccount(decoded, body.confirmEmail);
      res.status(200).json({ result: { deleted: true } });
    } else {
      res.status(400).json({ error: { message: "action must be 'export' or 'delete'." } });
    }
  } catch (e) {
    const status = e.status || 500;
    if (status === 500) console.error("[account]", e);
    res.status(status).json({ error: { message: status === 500 ? "Request failed. Please try again." : e.message, code: e.code } });
  }
};

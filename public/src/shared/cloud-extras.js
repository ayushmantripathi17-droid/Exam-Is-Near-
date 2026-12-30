// public/src/shared/cloud-extras.js — small Firestore helpers for features that need a cloud copy:
//   • mock test history (mock_attempts)        • AI chat history (study_tracker/{uid}.aiChatHistory_<course>)
//   • feedback + question reports              • export / delete my data (POST /api/account)
// Every function is best-effort: it returns quietly when the user is signed out or offline, and it
// never throws into the UI. Firestore rules for these collections are in firestore.rules.
import { stopBackup } from "../core/cloud-backup.js";
import { forgetUser } from "../core/user-vault.js";
import { AppStateShared } from "../core/app-state.js";
import { API_BASE } from "../config/app-config.js";

const APP_VERSION = "2026-12";
const HISTORY_MAX = 50; // messages kept in the cloud per course (keeps study_tracker well under 1 MiB)
const HISTORY_CHARS = 2000; // per message

const signedIn = () => !!(AppStateShared.db && AppStateShared.currentUser);
const fs = () => import("firebase/firestore");

// ── Mock test history ───────────────────────────────────────────────────────
export async function saveMockAttempt({ course, testId, score, maxScore, subjectMarks, durationSec }) {
  if (!signedIn()) return false;
  try {
    const { collection, addDoc } = await fs();
    const doc = {
      uid: AppStateShared.currentUser.uid,
      course: String(course || ""),
      testId: String(testId || ""),
      score: Number(score),
      maxScore: Number(maxScore),
      createdAt: Date.now(),
    };
    if (subjectMarks && typeof subjectMarks === "object") doc.subjectMarks = subjectMarks;
    if (Number.isFinite(durationSec)) doc.durationSec = Math.max(0, Math.round(durationSec));
    await addDoc(collection(AppStateShared.db, "mock_attempts"), doc);
    return true;
  } catch (e) {
    console.warn("[cloud] saveMockAttempt failed:", e.code || e.message);
    return false;
  }
}

// Two equality filters only, so no composite index is needed; sorted on the client.
export async function loadMockAttempts(testId, max = 8) {
  if (!signedIn()) return [];
  try {
    const { collection, query, where, getDocs, limit } = await fs();
    const q = query(
      collection(AppStateShared.db, "mock_attempts"),
      where("uid", "==", AppStateShared.currentUser.uid),
      where("testId", "==", String(testId)),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data()).sort((a, b) => b.createdAt - a.createdAt).slice(0, max);
  } catch (e) {
    console.warn("[cloud] loadMockAttempts failed:", e.code || e.message);
    return [];
  }
}

// ── AI chat history (Pro) ───────────────────────────────────────────────────
const _histTimers = {};
function _trim(messages) {
  return (messages || [])
    .filter((m) => m && typeof m.content === "string" && (m.role === "user" || m.role === "assistant" || m.role === "ai"))
    .slice(-HISTORY_MAX)
    .map((m) => ({ role: m.role, content: m.content.slice(0, HISTORY_CHARS) }));
}

export function saveAiHistoryCloud(course, messages) {
  if (!signedIn()) return;
  clearTimeout(_histTimers[course]);
  _histTimers[course] = setTimeout(async () => {
    try {
      const { doc, setDoc } = await fs();
      const field = "aiChatHistory_" + course;
      await setDoc(doc(AppStateShared.db, "study_tracker", AppStateShared.currentUser.uid), { [field]: _trim(messages) }, { mergeFields: [field] });
    } catch (e) {
      console.warn("[cloud] saveAiHistoryCloud failed:", e.code || e.message);
    }
  }, 4000); // debounce: protects the free-tier write quota
}

export async function loadAiHistoryCloud(course) {
  if (!signedIn()) return [];
  try {
    const { doc, getDoc } = await fs();
    const snap = await getDoc(doc(AppStateShared.db, "study_tracker", AppStateShared.currentUser.uid));
    const v = snap.exists() ? snap.data()["aiChatHistory_" + course] : null;
    return Array.isArray(v) ? v : [];
  } catch (e) {
    console.warn("[cloud] loadAiHistoryCloud failed:", e.code || e.message);
    return [];
  }
}

// ── Feedback and question reports ───────────────────────────────────────────
export async function submitNote(kind, { message, category, course, questionId, subjectId }) {
  const text = String(message || "").trim();
  if (text.length < 3) return { ok: false, error: "Please write a little more." };
  if (!signedIn()) return { ok: false, error: "Please sign in first." };
  try {
    const { collection, addDoc } = await fs();
    const doc = { uid: AppStateShared.currentUser.uid, message: text.slice(0, 2000), createdAt: Date.now(), appVersion: APP_VERSION };
    if (category) doc.category = String(category).slice(0, 40);
    if (course) doc.course = String(course).slice(0, 40);
    if (questionId) doc.questionId = String(questionId).slice(0, 80);
    if (subjectId) doc.subjectId = String(subjectId).slice(0, 80);
    await addDoc(collection(AppStateShared.db, kind === "question" ? "question_reports" : "feedback"), doc);
    return { ok: true };
  } catch (e) {
    console.warn("[cloud] submitNote failed:", e.code || e.message);
    return { ok: false, error: `Couldn't send (${e.code || e.message}). Please try again.` };
  }
}

// ── Export / delete my data ─────────────────────────────────────────────────
async function callAccount(body) {
  const token = await AppStateShared.currentUser.getIdToken(true);
  const res = await fetch(`${API_BASE}/account`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
    body: JSON.stringify({ data: body }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error((json.error && json.error.message) || "Request failed"), { code: json.error && json.error.code });
  return json.result;
}

export async function exportMyData() {
  if (!signedIn()) throw new Error("Please sign in first.");
  const data = await callAccount({ action: "export" });
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "exam-is-near-my-data.json";
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 1000);
}

export async function deleteMyAccount(confirmEmail) {
  if (!signedIn()) throw new Error("Please sign in first.");
  // The server only accepts a sign-in from the last 10 minutes, so ask Google again first.
  const { GoogleAuthProvider, reauthenticateWithPopup, signOut } = await import("firebase/auth");
  await reauthenticateWithPopup(AppStateShared.currentUser, new GoogleAuthProvider());
  stopBackup();
  await callAccount({ action: "delete", confirmEmail });
  try {
    stopBackup();
    await forgetUser(AppStateShared.currentUser.uid);
  } catch (_) {
    /* storage blocked: localStorage is still cleared below */
  }
  try {
    await signOut(AppStateShared.auth);
  } catch (_) {
    /* the account is already gone */
  }
  try {
    localStorage.clear();
  } catch (_) {}
}

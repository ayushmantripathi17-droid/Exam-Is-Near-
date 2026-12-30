// Cloud backup of the NFSU attendance, timetable and grades, which otherwise live only on this device.
// One document per user (campus_backup/{uid}); the study_tracker sync is not touched.
// The caller passes in the cloud read/write, so these rules can be tested without Firebase.
const KEYS = ["nfsu_campus_v1", "nfsu_profile_v1", "nfsu_group"];
const META = "nfsu_backup_meta"; // what this device last agreed with the cloud
const PREVIOUS = "nfsu_backup_previous"; // this device's copy from before a restore
const MAX = 900000; // a Firestore document holds 1 MiB

// The timetable photo is large and stays on the device.
const slim = (key, v) => {
  if (key !== "nfsu_campus_v1") return v;
  try { const o = JSON.parse(v); delete o.ttimg; return JSON.stringify(o); } catch (_) { return v; }
};
export function snapshot() {
  const out = {};
  KEYS.forEach((k) => { const v = localStorage.getItem(k); if (v !== null) out[k] = slim(k, v); });
  return Object.keys(out).length ? JSON.stringify(out) : "";
}
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return `${s.length}:${h >>> 0}`; };
const meta = () => { try { return JSON.parse(localStorage.getItem(META)); } catch (_) { return null; } };

// Has the student actually entered anything? A fresh install can hold empty defaults.
function hasEntries(local) {
  try {
    const c = JSON.parse(JSON.parse(local).nfsu_campus_v1);
    return ["tt", "att", "log", "marks", "grades", "hist", "tasks", "holidays"].some((k) => c[k] && Object.values(c[k]).some((v) => (Array.isArray(v) ? v.length : v)));
  } catch (_) { return false; }
}

// What to do, given this device's data, the cloud copy and what they last agreed on.
export function decide(local, remote, last) {
  if (!remote) return local ? "push" : "none";
  if (!remote.data && !last) return local ? "push" : "none"; // the cloud copy was cleared
  if (local === remote.data) return "agree";
  if (!last && !hasEntries(local)) return "pull"; // a new or cleared device
  const here = !last || hash(local) !== last.hash, there = !last || remote.updatedAt !== last.at;
  if (here && there) return "ask";
  return there ? "pull" : "push";
}

function restore(data) {
  const next = JSON.parse(data), current = snapshot();
  if (current) localStorage.setItem(PREVIOUS, current);
  let photo = "";
  try { photo = JSON.parse(localStorage.getItem("nfsu_campus_v1")).ttimg || ""; } catch (_) { /* none */ }
  KEYS.forEach((k) => {
    if (!(k in next)) return localStorage.removeItem(k);
    let v = next[k];
    if (photo && k === "nfsu_campus_v1") v = JSON.stringify({ ...JSON.parse(v), ttimg: photo });
    localStorage.setItem(k, v);
  });
}

let session = null;
export const backupStatus = () => (session ? session.status : "Sign in to back up your attendance and timetable.");
export function stopBackup() {
  if (!session) return;
  clearInterval(session.timer);
  session = null;
}

export async function syncNow() {
  const s = session;
  if (!s || s.busy) return;
  // Never move data unless what is on the device belongs to this account.
  if (localStorage.getItem("ein_owner") !== s.uid) return;
  s.busy = true;
  try {
    const local = snapshot(), last = meta();
    if (s.seen && last && hash(local) === last.hash) return; // nothing new here
    const remote = await s.read();
    if (session !== s || localStorage.getItem("ein_owner") !== s.uid) return;
    s.seen = true;
    let action = decide(local, remote, last);
    if (action === "ask") {
      action = s.ask(remote.updatedAt) ? "pull" : "push";
      if (action === "push") localStorage.setItem(PREVIOUS, remote.data); // the copy about to be replaced
    }
    if (action === "pull") {
      restore(remote.data);
      localStorage.setItem(META, JSON.stringify({ hash: hash(snapshot()), at: remote.updatedAt }));
      s.status = "Restored from your cloud backup.";
      s.restored();
      return;
    }
    if (action === "push") {
      if (local.length > MAX) { s.status = "Too large to back up. Remove some old entries."; return; }
      const at = Date.now();
      await s.write({ data: local, updatedAt: at });
      localStorage.setItem(META, JSON.stringify({ hash: hash(local), at }));
      s.status = `Backed up ${new Date(at).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}.`;
    }
    if (action === "agree") {
      localStorage.setItem(META, JSON.stringify({ hash: hash(local), at: remote.updatedAt }));
      s.status = "Backed up to your account.";
    }
  } catch (e) {
    console.warn("[backup]", e && e.message);
    s.status = "Cloud backup failed. It will try again.";
  } finally {
    s.busy = false;
  }
}

export function startBackup({ uid, read, write, ask, restored, every = 5000 }) {
  stopBackup();
  session = { uid, read, write, ask, restored, status: "Checking your cloud backup…", busy: false, seen: false };
  if (every) session.timer = setInterval(syncNow, every);
  return syncNow();
}
// Look at the cloud again after the app has been in the background (another device may have saved).
export function recheck() {
  if (session) session.seen = false;
  return syncNow();
}

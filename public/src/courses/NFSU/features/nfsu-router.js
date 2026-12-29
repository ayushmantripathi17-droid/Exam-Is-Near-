// Addresses for the NFSU site: every screen has its own link under /nfsu, so refresh, sharing and the back button all work.
import { ownPath, stripUser } from "../../../core/user-path.js";
const isNfsu = () => document.documentElement.classList.contains("site-nfsu");
const SLUG = { dashboard: "", subjects: "syllabus", files: "materials", ai: "ai", profile: "profile", sync: "account", attendance: "attendance", assignments: "assignments", sgpa: "sgpa", timetable: "timetable", goals: "goals", flashcards: "flashcards", quiz: "practice", pomodoro: "timer", more: "more" };
const VIEW = Object.fromEntries(Object.entries(SLUG).filter(([, s]) => s).map(([v, s]) => [s, v]));
const TITLE = { dashboard: "Home", subjects: "Syllabus", files: "Study materials", ai: "AI Help", profile: "Profile", sync: "Account and data", attendance: "Attendance", assignments: "Assignments", sgpa: "SGPA and CPI", timetable: "Timetable", goals: "Goals", flashcards: "Flashcards", quiz: "Practice", pomodoro: "Study timer", more: "All sections" };
function nfsuPath(v) {
  if (!isNfsu()) return null;
  let p = "/nfsu" + (SLUG[v] ? "/" + SLUG[v] : "");
  if (v === "attendance" && window.campusAttViewNow && window.campusAttViewNow() === "monthly") p += "/calendar";
  if (v === "subjects" && window.state && window.state.activeSubject) p += "/" + encodeURIComponent(window.state.activeSubject);
  return ownPath(p);
}
function nfsuRoute(path) {
  const m = stripUser(path).replace(/\/+$/, "").match(/^\/nfsu(?:\/([^/]+))?(?:\/([^/]+))?$/); if (!m) return null;
  const v = m[1] ? VIEW[m[1]] : "dashboard"; if (!v) return { view: "dashboard", sub: "", bad: true };
  return { view: v, sub: m[2] ? decodeURIComponent(m[2]) : "" };
}
function nfsuApply(r) {
  if (r.view === "attendance" && window.campusSetAttView) window.campusSetAttView(r.sub === "calendar" ? "monthly" : "overview");
  if (r.view === "subjects" && r.sub && window.state) window.state.activeSubject = r.sub;
}
function nfsuMeta(v) {
  if (!isNfsu()) return null; const t = TITLE[v] || "Home";
  return { title: `${t} — ArkSetu NFSU`, desc: `${t} in the ArkSetu study companion for NFSU B.Sc. LL.B. students.`, path: nfsuPath(v) };
}
// keep the address bar in step when something inside a screen changes (calendar view, chosen subject)
function nfsuSync() {
  if (!isNfsu() || !window.state) return; const p = nfsuPath(window.state.view);
  if (p && p !== location.pathname) history.pushState({ view: window.state.view }, "", p);
}
const wrapSubject = () => { const o = window.setActiveSubject; if (typeof o !== "function" || o.__wrapped) return; const w = function (...a) { const r = o.apply(this, a); setTimeout(nfsuSync, 0); return r; }; w.__wrapped = true; window.setActiveSubject = w; };
setTimeout(wrapSubject, 800); setTimeout(wrapSubject, 3000);
Object.assign(window, { nfsuPath, nfsuRoute, nfsuApply, nfsuMeta, nfsuSync });
export { nfsuPath, nfsuRoute, nfsuApply, nfsuMeta, nfsuSync };

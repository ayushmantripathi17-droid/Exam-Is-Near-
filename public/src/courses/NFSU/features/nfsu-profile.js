// College-style profile page for the NFSU site.
import { userIdCard } from "../../../shared/user-id.mjs";
import { AppStateShared } from "../../../core/app-state.js";
import { isProUser, _proCache } from "../../_common/features/payments-pro.js";
import { getStreak, getTotalHours } from "../../_common/features/exam-dates-actions.js";
const KEY = "nfsu_profile_v1";
const E = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ROMAN = { nfsu1: "I", nfsu: "II", nfsu3: "III", nfsu4: "IV", nfsu5: "V", nfsu6: "VI", nfsu7: "VII", nfsu8: "VIII", nfsu9: "IX", nfsu10: "X" };
const card = "background:var(--n-card);border:1px solid var(--n-line);border-radius:20px;padding:16px;margin-bottom:12px;box-shadow:0 1px 2px rgba(15,23,42,.04),0 8px 20px rgba(30,58,138,.06)";
const inp = "width:100%;padding:10px 12px;border-radius:12px;border:1px solid var(--n-line);background:transparent;color:inherit;font:inherit;margin-top:6px";
const get = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
async function renderNfsuProfile() {
  const u = AppStateShared.currentUser, me = get(), P = window.campusPlan ? window.campusPlan() : {};
  let pro = false; try { pro = await isProUser(); } catch (e) { /* offline */ }
  const sem = ROMAN[localStorage.getItem("activeCourse")] || "", name = (u && u.displayName) || "Student", initial = E(name.trim()[0] || "S").toUpperCase();
  const since = u && u.metadata && u.metadata.creationTime ? new Date(u.metadata.creationTime).toLocaleDateString("en-IN", { month: "long", year: "numeric" }) : "";
  const exp = _proCache && _proCache.expiresAt ? new Date(_proCache.expiresAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";
  let c = {}; try { c = JSON.parse(localStorage.getItem("nfsu_campus_v1")) || {}; } catch (e) { /* ignore */ }
  const open = (c.tasks || []).filter((t) => !t.done).length, hrs = Number(getTotalHours() || 0).toFixed(1), streak = getStreak() || 0;
  const tip = P.pct !== null && P.pct !== undefined && P.pct < (P.crit || 75) ? `Your attendance is ${P.pct}%. Attend your next ${P.need} classes to get back to ${P.crit || 75}%.`
    : open ? `You have ${open} pending assignment${open > 1 ? "s" : ""}. Add a document and share it from the Assignments tab.`
    : !P.total ? "Open the Syllabus and tick topics as you finish them." : `You are ${P.pctDone}% through the syllabus${P.perWeek ? `. About ${P.perWeek} topics a week keeps you on track.` : "."}`;
  const stat = (v, l, bg, go) => `<button onclick="${go}" style="border:0;border-radius:16px;padding:12px 6px;background:${bg};font:inherit;color:var(--n-text);cursor:pointer"><div style="font-size:19px;font-weight:800">${v}</div><div style="font-size:11px;opacity:.8">${l}</div></button>`;
  const VW = { attendance: 'attendance', tasks: 'assignments', grades: 'sgpa', timetable: 'timetable', goals: 'goals' };
  const go = (t) => `switchView('${VW[t] || t}')`;
  return `<div class="fade-in" style="max-width:640px;margin:0 auto">
    ${userIdCard(AppStateShared.currentUser)}
    <div style="border-radius:24px;padding:20px;margin-bottom:12px;color:#fff;background:linear-gradient(135deg,var(--n-ind-fg) 0%,#6366f1 55%,#8b5cf6 100%);box-shadow:0 10px 28px rgba(79,70,229,.28)">
      <div style="display:flex;align-items:center;gap:14px">
        ${u && u.photoURL ? `<img src="${E(u.photoURL)}" alt="" style="width:68px;height:68px;border-radius:50%;border:3px solid rgba(255,255,255,.6);object-fit:cover">` : `<div style="width:68px;height:68px;border-radius:50%;background:rgba(255,255,255,.2);display:grid;place-items:center;font-size:28px;font-weight:800">${initial}</div>`}
        <div style="min-width:0"><div style="font-size:21px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${E(name)}</div>
          <div style="font-size:12px;opacity:.85;overflow:hidden;text-overflow:ellipsis">${E((u && u.email) || "Not signed in")}</div></div></div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px">
        <span style="background:rgba(255,255,255,.18);border-radius:99px;padding:5px 12px;font-size:12px;font-weight:600">B.Sc. LL.B. (Hons.)</span>
        ${sem ? `<span style="background:rgba(255,255,255,.18);border-radius:99px;padding:5px 12px;font-size:12px;font-weight:600">Semester ${sem}</span>` : ""}
        <span style="background:${pro ? "var(--n-amb-bg2)" : "rgba(255,255,255,.18)"};color:${pro ? "#78350f" : "#fff"};border-radius:99px;padding:5px 12px;font-size:12px;font-weight:700">${pro ? "★ Pro" : "Free plan"}</span></div>
      ${since ? `<div style="font-size:11px;opacity:.8;margin-top:10px">Member since ${since}${pro && exp ? ` · Pro until ${exp}` : ""}</div>` : ""}</div>
    <div style="${card};background:var(--n-ind-bg);border-color:var(--n-ind-bg2)"><b style="font-size:13px;color:var(--n-ind-fg)">Today's focus</b><div style="font-size:14px;margin-top:6px">${E(tip)}</div></div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px">
      ${stat(P.pct === null || P.pct === undefined ? "—" : P.pct + "%", "Attendance", "var(--n-grn-bg)", go("attendance"))}${stat(P.sgpa || "—", "SGPA", "var(--n-amb-bg)", go("grades"))}${stat((P.pctDone || 0) + "%", "Syllabus", "var(--n-cya-bg)", "switchView('subjects')")}
      ${stat(open, "Pending", "var(--n-red-bg)", go("tasks"))}${stat(streak + "d", "Study streak", "var(--n-pnk-bg)", "switchView('dashboard')")}${stat(hrs + "h", "Study time", "var(--n-ind-bg2)", "switchView('dashboard')")}</div>
    <div style="${card}"><div style="display:flex;justify-content:space-between;align-items:center"><b>Student details</b><span style="font-size:11px;opacity:.74">Saved on this device</span></div>
      <label style="display:block;font-size:12px;margin-top:10px">Enrollment number</label><input id="np-enr" value="${E(me.enr || "")}" placeholder="e.g. 2025XXXXXX" style="${inp}">
      <label style="display:block;font-size:12px;margin-top:10px">Batch or division</label><input id="np-batch" value="${E(me.batch || "")}" placeholder="e.g. Batch A" style="${inp}">
      <label style="display:block;font-size:12px;margin-top:10px">Mentor or class representative</label><input id="np-mentor" value="${E(me.mentor || "")}" placeholder="Optional" style="${inp}">
      <button class="btn-gold" style="margin-top:14px;padding:10px 18px" onclick="nfsuSaveProfile()">Save details</button></div>
    <div style="${card}"><b>Quick links</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">
      ${[["Set goals", go("goals")], ["Timetable", go("timetable")], ["Assignments", go("tasks")], ["Account and data", "switchView('sync')"]].map(([t, a]) => `<button onclick="${a}" style="border:1px solid var(--n-ind-bg2);background:var(--n-ind-bg);color:var(--n-ind-fg);border-radius:14px;padding:12px;font:inherit;font-weight:600;cursor:pointer">${t}</button>`).join("")}</div></div></div>`;
}
Object.assign(window, { renderNfsuProfile, nfsuSaveProfile: () => { localStorage.setItem(KEY, JSON.stringify({ enr: document.getElementById("np-enr").value.trim(), batch: document.getElementById("np-batch").value.trim(), mentor: document.getElementById("np-mentor").value.trim() })); window.showToast && window.showToast("Details saved", "success"); } });
export { renderNfsuProfile };

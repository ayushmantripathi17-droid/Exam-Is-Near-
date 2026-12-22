// College-style home screen for the NFSU site.
const course = () => localStorage.getItem("activeCourse") || "";
const ROMAN = { nfsu1: "I", nfsu: "II", nfsu3: "III", nfsu4: "IV", nfsu5: "V", nfsu6: "VI", nfsu7: "VII", nfsu8: "VIII", nfsu9: "IX", nfsu10: "X" };
const E = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const box = "background:var(--card,#fff);border:1px solid var(--border,#e5e7eb);border-radius:16px;padding:16px;margin-bottom:12px";
function progress(s) {
  let total = 0, done = 0;
  (s.units || []).forEach((u) => (u.topics || []).forEach((_, i) => { total++; if ((window.state.progress||{})[`${s.id}-${u.id}-${i}`]) done++; }));
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
}
function renderNfsuHome() {
  setTimeout(relabel, 50);
  let c = {}; try { c = JSON.parse(localStorage.getItem("nfsu_campus_v1")) || {}; } catch (e) { /* ignore */ }
  const subs = getSubjects(), sem = ROMAN[course()] || "";
  const att = Object.values(c.att || {}).reduce((n, r) => ({ p: n.p + r.p, t: n.t + r.t }), { p: 0, t: 0 });
  const attPct = att.t ? Math.round((att.p / att.t) * 100) : null;
  const GP = { "O": 10, "A+": 9, "A": 8, "B+": 7, "B": 6, "C": 5, "P": 4, "F": 0 };
  let pts = 0, cr = 0; subs.forEach((s) => { const g = (c.grades || {})[s.id], k = Number(s.credits) || 4; if (g && GP[g] !== undefined) { pts += GP[g] * k; cr += k; } });
  const low = subs.filter((s) => { const r = (c.att || {})[s.id]; return r && r.t && r.p / r.t < 0.75; });
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date().getDay()];
  const today = ((c.tt || {})[day] || []).slice().sort((a, b) => a.time.localeCompare(b.time));
  const due = (c.tasks || []).filter((t) => !t.done).sort((a, b) => String(a.due || "9").localeCompare(String(b.due || "9"))).slice(0, 4);
  const go = (v) => `onclick="switchView('${v}')"`;
  const tile = (icon, label, v) => `<button ${go(v)} style="${box};margin:0;text-align:center;cursor:pointer;font:inherit;color:inherit"><div style="font-size:22px">${icon}</div><div style="font-size:12px;margin-top:4px">${label}</div></button>`;
  return `<div class="fade-in">
    <div style="${box};background:linear-gradient(135deg,#1e3a8a,#3b5bdb);color:#fff;border:none">
      <div style="font-size:12px;opacity:.8">B.Sc. LL.B. (Hons.) · NFSU</div>
      <div style="font-size:24px;font-weight:800;margin:2px 0 10px">Semester ${sem}</div>
      <div style="display:flex;gap:18px;font-size:13px"><span><b style="font-size:20px">${attPct === null ? "–" : attPct + "%"}</b><br>Attendance</span><span><b style="font-size:20px">${cr ? (pts / cr).toFixed(2) : "–"}</b><br>SGPA</span><span><b style="font-size:20px">${(c.tasks || []).filter((t) => !t.done).length}</b><br>Pending</span></div></div>
    ${low.length ? `<div style="${box};border-color:#f5b7b1;background:#fff5f4"><b style="color:#b42318">⚠️ ${low.length} subject${low.length > 1 ? "s" : ""} below 75% attendance</b><div style="font-size:13px;margin-top:6px"><a href="#" onclick="campusTab('attendance');switchView('campus');return false">See attendance</a></div></div>` : ""}
    <div style="${box}"><b>📅 Today · ${day}</b>${today.map((x) => `<div style="font-size:13px;margin-top:8px"><b>${E(x.time)}</b> · ${E(x.sub)}${x.room ? " · " + E(x.room) : ""}</div>`).join("") || `<div style="font-size:13px;opacity:.65;margin-top:6px">No classes added for today. <a href="#" onclick="campusTab('timetable');switchView('campus');return false">Add your timetable</a></div>`}</div>
    <div style="${box}"><b>📝 Deadlines</b>${due.map((t) => `<div style="font-size:13px;margin-top:8px"><b>${E(t.title)}</b> · ${E(t.sub)}${t.due ? " · due " + E(t.due) : ""}</div>`).join("") || `<div style="font-size:13px;opacity:.65;margin-top:6px">Nothing pending.</div>`}</div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px">${tile("📚", "Syllabus", "subjects")}${tile("🗂️", "Materials", "files")}${tile("🎓", "Campus", "campus")}${tile("🤖", "AI Help", "ai")}</div>
  </div>`;
}
const NAMES = { subjects: [/Study Subjects|Study\b/, "Syllabus"], dashboard: [/Overview/, "Home"] };
function relabel() {
  if (!document.documentElement.classList.contains("site-nfsu")) return;
  const fix = (el, re, to) => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (re.test(n.nodeValue)) { n.nodeValue = n.nodeValue.replace(re, to); return; } } };
  Object.entries(NAMES).forEach(([v, [re, to]]) => document.querySelectorAll(`[onclick*="switchView('${v}')"]`).forEach((el) => fix(el, re, to)));
  document.querySelectorAll("[onclick*='showCourseSelector']").forEach((el) => fix(el, /^\s*Course\b|\bCourse\s*$/, "Semester"));
}
setTimeout(relabel, 1500); setTimeout(relabel, 4000);
Object.assign(window, { renderNfsuHome });
export { renderNfsuHome };

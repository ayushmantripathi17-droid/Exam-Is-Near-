// College-style, campus-first home screen for the NFSU site.
const course = () => localStorage.getItem("activeCourse") || "";
const ROMAN = { nfsu1: "I", nfsu: "II", nfsu3: "III", nfsu4: "IV", nfsu5: "V", nfsu6: "VI", nfsu7: "VII", nfsu8: "VIII", nfsu9: "IX", nfsu10: "X" };
const GP = { "O": 10, "A+": 9, "A": 8, "B+": 7, "B": 6, "C": 5, "P": 4, "F": 0 };
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const E = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const box = "background:var(--card,#fff);border:1px solid var(--border,#e5e7eb);border-radius:18px;padding:16px;margin-bottom:12px;box-shadow:0 2px 10px rgba(30,58,138,.06)";
const ring = (pct) => { const r = 34, c = 2 * Math.PI * r, v = pct === null ? 0 : pct; const col = pct === null ? "#cbd5e1" : pct >= 75 ? "#34d399" : "#fb7185";
  return `<svg width="86" height="86" viewBox="0 0 86 86"><circle cx="43" cy="43" r="${r}" stroke="rgba(255,255,255,.25)" stroke-width="8" fill="none"/>
  <circle cx="43" cy="43" r="${r}" stroke="${col}" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="${(c * v / 100).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 43 43)"/>
  <text x="43" y="49" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">${pct === null ? "–" : pct + "%"}</text></svg>`; };
const when = (due) => { if (!due) return ""; const n = Math.round((new Date(due + "T00:00:00") - new Date(new Date().toDateString())) / 864e5);
  return n < 0 ? `<span style="color:#e11d48;font-weight:700">overdue</span>` : n === 0 ? `<span style="color:#d97706;font-weight:700">today</span>` : `<span style="opacity:.7">in ${n} day${n > 1 ? "s" : ""}</span>`; };
function renderNfsuHome() {
  setTimeout(relabel, 50);
  let c = {}; try { c = JSON.parse(localStorage.getItem("nfsu_campus_v1")) || {}; } catch (e) { /* ignore */ }
  const subs = getSubjects(), sem = ROMAN[course()] || "", now = new Date(), hr = now.getHours();
  const hello = hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening";
  const att = Object.values(c.att || {}).reduce((n, r) => ({ p: n.p + r.p, t: n.t + r.t }), { p: 0, t: 0 });
  const pct = att.t ? Math.round((att.p / att.t) * 100) : null;
  let pts = 0, cr = 0; subs.forEach((s) => { const g = (c.grades || {})[s.id], k = Number(s.credits) || 4; if (g && GP[g] !== undefined) { pts += GP[g] * k; cr += k; } });
  const low = subs.filter((s) => { const r = (c.att || {})[s.id]; return r && r.t && r.p / r.t < 0.75; });
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][now.getDay()], iso = now.toISOString().slice(0, 10);
  const today = ((c.tt || {})[day] || []).slice().sort((a, b) => a.time.localeCompare(b.time));
  const tasks = (c.tasks || []).filter((t) => !t.done).sort((a, b) => String(a.due || "9").localeCompare(String(b.due || "9")));
  const P = window.campusPlan ? window.campusPlan() : null;
  const bar = (label, val, txt, col, mark) => `<div style="margin-top:12px"><div style="display:flex;justify-content:space-between;font-size:13px"><b>${label}</b><span style="opacity:.75">${txt}</span></div><div style="position:relative;height:9px;background:#e2e8f0;border-radius:9px;margin-top:6px"><div style="height:9px;width:${Math.min(100, val)}%;background:${col};border-radius:9px"></div>${mark ? `<div style="position:absolute;top:-3px;left:${Math.min(100, mark)}%;width:3px;height:15px;background:#1e293b;border-radius:2px"></div>` : ""}</div></div>`;
  const classRow = (x) => { const m = (c.marks || {})[`${iso}|${x.time}|${x.sub}`]; const q = (v) => `campusMarkClass('${x.time}','${E(x.sub).replace(/'/g, "\\'")}',${v})`;
    return `<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--border,#eef0f3)"><div style="min-width:54px;font-weight:800;color:#1e3a8a">${E(x.time)}</div>
      <div style="flex:1;font-size:14px"><b>${E(x.sub)}</b>${x.room ? `<div style="font-size:12px;opacity:.65">Room ${E(x.room)}</div>` : ""}</div>
      ${m === undefined ? `<button onclick="${q(1)}" style="border:0;background:#dcfce7;color:#15803d;border-radius:10px;padding:7px 11px;font-weight:700">✓ Present</button><button onclick="${q(0)}" style="border:0;background:#ffe4e6;color:#be123c;border-radius:10px;padding:7px 11px;font-weight:700">✗ Absent</button>`
        : `<span style="font-size:12px;font-weight:700;color:${m ? "#15803d" : "#be123c"}">${m ? "Marked present" : "Marked absent"}</span>`}</div>`; };
  const week = DAYS.map((d) => { const n = ((c.tt || {})[d] || []).length, on = d === day;
    return `<div style="flex:1;text-align:center;padding:8px 0;border-radius:12px;${on ? "background:#1e3a8a;color:#fff" : "background:#f1f5f9"}"><div style="font-size:11px;opacity:.8">${d}</div><div style="font-weight:800">${n}</div></div>`; }).join("");
  const tile = (icon, label, act, bg) => `<button onclick="${act}" style="border:0;border-radius:16px;padding:14px 4px;background:${bg};cursor:pointer;font:inherit;color:#1e293b"><div style="font-size:24px">${icon}</div><div style="font-size:12px;font-weight:600;margin-top:4px">${label}</div></button>`;
  return `<div class="fade-in">
    <div style="border-radius:22px;padding:18px;margin-bottom:12px;color:#fff;background:linear-gradient(135deg,#1e3a8a 0%,#3b5bdb 60%,#6d83f2 100%);box-shadow:0 8px 24px rgba(30,58,138,.25)">
      <div style="font-size:13px;opacity:.85">${hello}</div><div style="font-size:12px;opacity:.7;margin-bottom:10px">${now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })} · Semester ${sem}</div>
      <div style="display:flex;align-items:center;gap:16px">${ring(pct)}<div style="flex:1"><div style="font-size:12px;opacity:.8">Overall attendance</div>
        <div style="display:flex;gap:18px;margin-top:6px;font-size:13px"><span><b style="font-size:20px">${cr ? (pts / cr).toFixed(2) : "–"}</b><br>SGPA</span><span><b style="font-size:20px">${tasks.length}</b><br>Pending</span><span><b style="font-size:20px">${today.length}</b><br>Classes today</span></div></div></div></div>
    ${low.length ? `<div style="${box};background:#fff1f2;border-color:#fecdd3"><b style="color:#be123c">⚠️ ${low.length} subject${low.length > 1 ? "s" : ""} below 75% attendance</b> <a href="#" style="font-size:13px;margin-left:6px" onclick="campusTab('attendance');switchView('campus');return false">Review</a></div>` : ""}
    ${P ? `<div style="${box}"><div style="display:flex;justify-content:space-between;align-items:center"><b>📊 Your progress</b><a href="#" style="font-size:12px" onclick="campusTab('goals');switchView('campus');return false">Set goals</a></div>
      ${bar("Syllabus covered", P.pctDone, `${P.pctDone}% · ${P.left} topics left`, "#3b5bdb")}
      ${bar("Attendance", P.pct || 0, P.pct === null ? "not added yet" : `${P.pct}% · goal 75%`, P.pct === null || P.pct >= 75 ? "#10b981" : "#f43f5e", 75)}
      ${bar("SGPA", (Number(P.sgpa) || 0) * 10, `${P.sgpa || "–"}${P.tg ? " · target " + P.tg : ""}`, "#f59e0b", P.tg ? P.tg * 10 : 0)}</div>
    <div style="${box}"><b>🎯 This week's targets</b>${window.campusPlanLines((i, t) => `<div style="display:flex;gap:10px;padding:10px 0;border-top:1px solid var(--border,#eef0f3);font-size:14px;margin-top:6px"><span>${i}</span><span>${t}</span></div>`)}</div>` : ""}
    <div style="${box}"><div style="display:flex;justify-content:space-between;align-items:center"><b>📅 Today's classes</b><a href="#" style="font-size:12px" onclick="campusTab('timetable');switchView('campus');return false">Timetable</a></div>
      ${today.map(classRow).join("") || `<div style="font-size:13px;opacity:.65;margin-top:8px">No classes for today. Add your timetable or upload its photo in Campus.</div>`}
      <div style="display:flex;gap:6px;margin-top:12px">${week}</div></div>
    <div style="${box}"><div style="display:flex;justify-content:space-between;align-items:center"><b>📝 Assignments and tests</b><a href="#" style="font-size:12px" onclick="campusTab('tasks');switchView('campus');return false">Add</a></div>
      ${tasks.slice(0, 4).map((t) => `<div style="display:flex;justify-content:space-between;gap:8px;padding:9px 0;border-top:1px solid var(--border,#eef0f3);font-size:14px"><span><b>${E(t.title)}</b><div style="font-size:12px;opacity:.65">${E(t.sub)}</div></span><span style="font-size:12px;white-space:nowrap">${when(t.due)}</span></div>`).join("") || `<div style="font-size:13px;opacity:.65;margin-top:8px">All clear. Nothing pending.</div>`}</div>
    ${c.ttimg ? `<div style="${box};padding:10px"><b style="margin-left:6px">🗓️ My timetable</b><img src="${c.ttimg}" onclick="campusTab('timetable');switchView('campus')" style="width:100%;border-radius:12px;margin-top:8px;cursor:pointer" alt="Timetable"></div>` : ""}
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px">
      ${tile("📚", "Syllabus", "switchView('subjects')", "#e0e7ff")}${tile("🗂️", "Materials", "switchView('files')", "#dcfce7")}${tile("🎓", "Campus", "switchView('campus')", "#fef3c7")}${tile("🤖", "AI Help", "switchView('ai')", "#fce7f3")}</div>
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

// Campus tools for the NFSU site: attendance, assignments, SGPA, timetable. Stored on this device only.
const KEY = "nfsu_campus_v1";
const GP = { "O": 10, "A+": 9, "A": 8, "B+": 7, "B": 6, "C": 5, "P": 4, "F": 0 };
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
let tab = "attendance";
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const save = (d) => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* storage full or blocked */ } };
const E = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const subs = () => (typeof getSubjects === "function" ? getSubjects() : []);
const redraw = () => window.render && window.render();
const card = "background:var(--card,#fff);border:1px solid var(--border,#e5e7eb);border-radius:14px;padding:14px;margin-bottom:10px";
const inp = "width:100%;padding:9px 10px;border-radius:10px;border:1px solid var(--border,#d1d5db);background:transparent;color:inherit;font:inherit;margin-top:6px";

function attendance(d) {
  const a = d.att || {};
  return subs().map((s) => {
    const r = a[s.id] || { p: 0, t: 0 };
    const pct = r.t ? Math.round((r.p / r.t) * 100) : null;
    const need = r.t && pct < 75 ? Math.ceil((0.75 * r.t - r.p) / 0.25) : 0;
    const spare = r.t && pct >= 75 ? Math.floor(r.p / 0.75 - r.t) : 0;
    const note = !r.t ? "No classes marked yet" : need ? `Attend the next ${need} classes to reach 75%` : `You can miss ${spare} more and stay at 75%`;
    return `<div style="${card}"><div style="display:flex;justify-content:space-between;gap:8px"><b>${s.icon || "📘"} ${E(s.name)}</b>
      <b style="color:${pct === null ? "inherit" : pct >= 75 ? "#0a8f5b" : "#d1342f"}">${pct === null ? "–" : pct + "%"}</b></div>
      <div style="font-size:12px;opacity:.7;margin:4px 0 8px">${r.p}/${r.t} classes · ${note}</div>
      <button class="btn-gold" style="padding:7px 14px" onclick="campusMark('${s.id}',1)">Present</button>
      <button class="btn-ghost" style="padding:7px 14px" onclick="campusMark('${s.id}',0)">Absent</button>
      <button class="btn-ghost" style="padding:7px 10px" onclick="campusMark('${s.id}',-1)">Undo</button></div>`;
  }).join("") || "<p>No subjects found.</p>";
}
function tasks(d) {
  const t = (d.tasks || []).slice().sort((x, y) => (x.done - y.done) || String(x.due).localeCompare(String(y.due)));
  const opts = subs().map((s) => `<option value="${E(s.name)}">${E(s.name)}</option>`).join("");
  const today = new Date().toISOString().slice(0, 10);
  return `<div style="${card}"><b>Add assignment or test</b>
    <input id="cp-title" placeholder="e.g. Moot memorial draft" style="${inp}"><select id="cp-sub" style="${inp}">${opts}</select>
    <input id="cp-due" type="date" style="${inp}"><button class="btn-gold" style="margin-top:10px;padding:9px 16px" onclick="campusAddTask()">Add</button></div>` +
    (t.map((x) => `<div style="${card};${x.done ? "opacity:.55" : ""}"><div style="display:flex;gap:10px;align-items:flex-start">
      <input type="checkbox" ${x.done ? "checked" : ""} onchange="campusToggleTask('${x.id}')" style="margin-top:4px">
      <div style="flex:1"><b style="${x.done ? "text-decoration:line-through" : ""}">${E(x.title)}</b>
      <div style="font-size:12px;opacity:.7">${E(x.sub)} · ${x.due ? (x.due < today && !x.done ? "<span style='color:#d1342f'>Overdue " : "<span>Due ") + E(x.due) + "</span>" : "No date"}</div></div>
      <button class="btn-ghost" style="padding:4px 9px" onclick="campusDelTask('${x.id}')">✕</button></div></div>`).join("") || "<p style='opacity:.7'>Nothing pending. Add your first assignment above.</p>");
}
function grades(d) {
  const g = d.grades || {};
  let pts = 0, cr = 0;
  const rows = subs().map((s) => {
    const c = Number(s.credits) || 4, v = g[s.id];
    if (v && GP[v] !== undefined) { pts += GP[v] * c; cr += c; }
    return `<div style="${card};display:flex;justify-content:space-between;align-items:center;gap:8px"><div><b>${E(s.name)}</b><div style="font-size:12px;opacity:.7">${c} credits</div></div>
      <select onchange="campusGrade('${s.id}',this.value)" style="padding:8px;border-radius:10px;border:1px solid var(--border,#d1d5db);background:transparent;color:inherit">
      <option value="">Grade</option>${Object.keys(GP).map((k) => `<option ${v === k ? "selected" : ""}>${k}</option>`).join("")}</select></div>`;
  }).join("");
  return `<div style="${card};text-align:center"><div style="font-size:12px;opacity:.7">SGPA for this semester</div>
    <div style="font-size:34px;font-weight:800">${cr ? (pts / cr).toFixed(2) : "–"}</div>
    <div style="font-size:11px;opacity:.6">Uses a 10-point scale (O=10, A+=9, A=8, B+=7, B=6, C=5, P=4, F=0). Check your university's grade table.</div></div>${rows}`;
}
function timetable(d) {
  const tt = d.tt || {};
  const opts = subs().map((s) => `<option value="${E(s.name)}">${E(s.name)}</option>`).join("");
  return `<div style="${card}"><b>Add a class</b><select id="cp-day" style="${inp}">${DAYS.map((x) => `<option>${x}</option>`).join("")}</select>
    <input id="cp-time" type="time" style="${inp}"><select id="cp-tsub" style="${inp}">${opts}</select><input id="cp-room" placeholder="Room (optional)" style="${inp}">
    <button class="btn-gold" style="margin-top:10px;padding:9px 16px" onclick="campusAddClass()">Add</button></div>` +
    DAYS.map((day) => {
      const l = (tt[day] || []).slice().sort((a, b) => a.time.localeCompare(b.time));
      return `<div style="${card}"><b>${day}</b>${l.map((c, i) => `<div style="display:flex;justify-content:space-between;gap:8px;margin-top:8px;font-size:13px">
        <span><b>${E(c.time)}</b> · ${E(c.sub)}${c.room ? " · " + E(c.room) : ""}</span><a href="#" onclick="campusDelClass('${day}',${i});return false" style="color:#d1342f">remove</a></div>`).join("") || "<div style='font-size:12px;opacity:.6;margin-top:6px'>No classes</div>"}</div>`;
    }).join("");
}
function renderCampus() {
  const d = load();
  const tabs = [["attendance", "Attendance"], ["tasks", "Assignments"], ["grades", "SGPA"], ["timetable", "Timetable"]];
  const body = { attendance, tasks, grades, timetable }[tab](d);
  return `<div class="fade-in"><h2 style="margin:0 0 4px">🎓 Campus</h2>
    <p style="margin:0 0 12px;font-size:13px;opacity:.7">Track attendance, deadlines, grades and your timetable. Saved on this device.</p>
    <div style="display:flex;gap:6px;overflow-x:auto;margin-bottom:12px">${tabs.map(([k, v]) => `<button class="pill-btn ${tab === k ? "on" : ""}" style="white-space:nowrap;${tab === k ? "background:#FFE66D;color:#111" : ""}" onclick="campusTab('${k}')">${v}</button>`).join("")}</div>${body}</div>`;
}
const set = (fn) => { const d = load(); fn(d); save(d); redraw(); };
Object.assign(window, {
  renderCampus,
  campusTab: (k) => { tab = k; redraw(); },
  campusMark: (id, v) => set((d) => { d.att = d.att || {}; const r = d.att[id] || { p: 0, t: 0 };
    if (v === 1) { r.p++; r.t++; } else if (v === 0) { r.t++; } else if (r.t) { r.t--; if (r.p > r.t) r.p = r.t; } d.att[id] = r; }),
  campusAddTask: () => { const title = document.getElementById("cp-title").value.trim(); if (!title) return;
    set((d) => { (d.tasks = d.tasks || []).push({ id: "t" + Date.now(), title, sub: document.getElementById("cp-sub").value, due: document.getElementById("cp-due").value, done: false }); }); },
  campusToggleTask: (id) => set((d) => { const t = (d.tasks || []).find((x) => x.id === id); if (t) t.done = !t.done; }),
  campusDelTask: (id) => set((d) => { d.tasks = (d.tasks || []).filter((x) => x.id !== id); }),
  campusGrade: (id, v) => set((d) => { (d.grades = d.grades || {})[id] = v; }),
  campusAddClass: () => { const time = document.getElementById("cp-time").value; if (!time) return;
    set((d) => { const day = document.getElementById("cp-day").value; ((d.tt = d.tt || {})[day] = d.tt[day] || []).push({ time, sub: document.getElementById("cp-tsub").value, room: document.getElementById("cp-room").value.trim() }); }); },
  campusDelClass: (day, i) => set((d) => { (d.tt[day] || []).splice(i, 1); }),
});
export { renderCampus };

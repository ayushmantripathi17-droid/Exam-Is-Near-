// Campus tools for the NFSU site: attendance, assignments, SGPA, timetable. Stored on this device only.
import "./ocr.js";
import { AppStateShared } from "../../../core/app-state.js";
const KEY = "nfsu_campus_v1";
const GP = { "O": 10, "A+": 9, "A": 8, "B+": 7, "B": 6, "C": 5, "P": 4, "F": 0 };
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
let tab = "attendance";
let scan = null;
const up = {};
const MB = (n) => (n / 1048576 >= 1 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB");
const toast = (m, t) => window.showToast && window.showToast(m, t || "info");
const GRADES = [["P", 4], ["C", 5], ["B", 6], ["B+", 7], ["A", 8], ["A+", 9], ["O", 10]];
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const save = (d) => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* storage full or blocked */ } };
const E = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const subs = () => (typeof getSubjects === "function" ? getSubjects() : []);
const redraw = () => window.render && window.render();
const card = "background:var(--card,#fff);border:1px solid var(--border,#e5e7eb);border-radius:14px;padding:14px;margin-bottom:10px";
const inp = "width:100%;padding:9px 10px;border-radius:10px;border:1px solid var(--border,#d1d5db);background:transparent;color:inherit;font:inherit;margin-top:6px";

function attendance(d) {
  const a = d.att || {}, p = plan(), n = subs().filter((s) => a[s.id] && a[s.id].t && a[s.id].p / a[s.id].t < 0.75).length;
  const hero = `<div style="${card};background:linear-gradient(135deg,#4338ca,#6366f1);color:#fff;border:0"><div style="font-size:12px;opacity:.8">Overall attendance</div>
    <div style="font-size:38px;font-weight:800">${p.pct === null ? "—" : p.pct + "%"}</div>
    <div style="font-size:13px;opacity:.9">${p.pct === null ? "Add your classes below, or import a sheet." : n ? `${n} subject${n > 1 ? "s are" : " is"} below 75%` : "All subjects are safe at 75% or above"}</div></div>`;
  const est = d.estimated ? `<div style="${card};background:#fffbeb;border-color:#fde68a;font-size:13px">Some totals were <b>estimated from your timetable</b> and assume you attended every class. Fix the attended count for each subject.</div>` : "";
  const estBtn = !d.estimated && Object.values(d.tt || {}).some((l) => l.length) ? `<div style="${card}"><b>Not sure how many classes were held?</b><div style="font-size:12px;opacity:.7;margin:4px 0 8px">Enter the date your semester began and the app counts classes from your timetable.</div>
    <input id="cp-start" type="date" value="${E(d.semStart || "")}" style="${inp}"><button class="btn-gold" style="margin-top:10px;padding:9px 16px" onclick="campusEstimate()">Estimate classes held</button></div>` : "";
  return hero + est + estBtn + subs().map((s) => {
    const r = a[s.id] || { p: 0, t: 0 };
    const pct = r.t ? Math.round((r.p / r.t) * 100) : null;
    const need = r.t && pct < 75 ? Math.ceil((0.75 * r.t - r.p) / 0.25) : 0;
    const spare = r.t && pct >= 75 ? Math.floor(r.p / 0.75 - r.t) : 0;
    const note = !r.t ? "No classes marked yet" : need ? `Attend the next ${need} classes to reach 75%` : `You can miss ${spare} more and stay at 75%`;
    return `<div style="${card}"><div style="display:flex;justify-content:space-between;gap:8px"><b>${s.icon || "📘"} ${E(s.name)}</b>
      <b style="color:${pct === null ? "inherit" : pct >= 75 ? "#0a8f5b" : "#d1342f"}">${pct === null ? "–" : pct + "%"}</b></div>
      <div style="position:relative;height:8px;background:#eef2f7;border-radius:9px;margin:10px 0 6px"><div style="height:8px;width:${pct || 0}%;background:${pct === null || pct >= 75 ? "#10b981" : "#f43f5e"};border-radius:9px"></div><div style="position:absolute;top:-3px;left:75%;width:2px;height:14px;background:#334155"></div></div>
      <div style="font-size:12px;opacity:.7;margin:0 0 8px">${r.p}/${r.t} classes · ${note}</div>
      <button class="btn-gold" style="padding:7px 14px" onclick="campusMark('${s.id}',1)">Present</button>
      <button class="btn-ghost" style="padding:7px 14px" onclick="campusMark('${s.id}',0)">Absent</button>
      <button class="btn-ghost" style="padding:7px 10px" onclick="campusMark('${s.id}',-1)">Undo</button>
      <div style="display:flex;gap:6px;align-items:center;margin-top:10px;font-size:12px"><span>Attended</span><input id="cp-ap-${s.id}" type="number" min="0" value="${r.p}" style="width:64px;padding:6px;border-radius:8px;border:1px solid var(--border,#d1d5db);background:transparent;color:inherit">
      <span>of</span><input id="cp-at-${s.id}" type="number" min="0" value="${r.t}" style="width:64px;padding:6px;border-radius:8px;border:1px solid var(--border,#d1d5db);background:transparent;color:inherit">
      <button class="btn-ghost" style="padding:6px 10px" onclick="campusSetAtt('${s.id}')">Save</button></div></div>`;
  }).join("") || "<p>No subjects found.</p>";
}
function fileArea(x) {
  const u = up[x.id];
  if (u) return `<div style="margin:10px 0 0 28px;font-size:12px"><b>Uploading ${E(u.name)}… ${u.pct}%</b><div style="height:6px;background:#e0e7ff;border-radius:9px;margin-top:6px"><div style="height:6px;width:${u.pct}%;background:#4f46e5;border-radius:9px"></div></div></div>`;
  if (x.file) return `<div style="margin:10px 0 0 28px;background:#f5f7ff;border:1px solid #e0e7ff;border-radius:14px;padding:10px"><div style="font-size:13px"><b>📎 ${E(x.file.name)}</b> <span style="opacity:.6">· ${MB(x.file.size)}</span></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><button class="btn-gold" style="padding:7px 12px;font-size:12px" onclick="campusShare('${x.id}')">Share link</button><button class="btn-ghost" style="padding:7px 12px;font-size:12px" onclick="campusCopy('${x.id}')">Copy link</button>
    <a class="btn-ghost" style="padding:7px 12px;font-size:12px;text-decoration:none" href="${E(x.file.url)}" target="_blank" rel="noopener">Open</a><button class="btn-ghost" style="padding:7px 12px;font-size:12px" onclick="campusRemoveFile('${x.id}')">Remove</button></div>
    <div style="font-size:11px;opacity:.6;margin-top:6px">Anyone with this link can view the file. Remove it when you no longer need to share it.</div></div>`;
  return `<label style="display:inline-block;margin:10px 0 0 28px;font-size:12px;font-weight:600;color:#4338ca;background:#eef2ff;border-radius:10px;padding:7px 12px;cursor:pointer">📎 Attach document<input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,image/*" style="display:none" onchange="campusUpload('${x.id}',this)"></label>`;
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
      <button class="btn-ghost" style="padding:4px 9px" onclick="campusDelTask('${x.id}')">✕</button></div>${fileArea(x)}</div>`).join("") || "<p style='opacity:.7'>Nothing pending. Add your first assignment above.</p>");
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
  const pl = plan(), sg = cr ? pts / cr : 0;
  return `<div style="${card};background:linear-gradient(135deg,#b45309,#f59e0b);color:#fff;border:0"><div style="font-size:12px;opacity:.85">SGPA this semester</div>
    <div style="font-size:42px;font-weight:800">${cr ? sg.toFixed(2) : "—"}</div>
    <div style="position:relative;height:9px;background:rgba(255,255,255,.3);border-radius:9px;margin:8px 0"><div style="height:9px;width:${sg * 10}%;background:#fff;border-radius:9px"></div>${pl.tg ? `<div style="position:absolute;top:-3px;left:${pl.tg * 10}%;width:3px;height:15px;background:#1e293b;border-radius:2px"></div>` : ""}</div>
    <div style="font-size:13px">${pl.tg ? `Target ${pl.tg}. ${E(pl.sg ? pl.sg.text : "")}` : "Set a target SGPA in Goals to see the grades you need."}</div>
    <div style="font-size:12px;opacity:.85;margin-top:6px">${cr} of ${subs().reduce((n, s) => n + (Number(s.credits) || 4), 0)} credits graded</div></div>
    <div style="font-size:11px;opacity:.6;margin:0 2px 10px">Uses a 10-point scale (O=10, A+=9, A=8, B+=7, B=6, C=5, P=4, F=0). Check your university's grade table.</div>${cpiSection(d)}<div style="font-weight:700;margin:6px 2px 8px">This semester's grades</div>${rows}`;
}
function ttGrid(d) {
  const tt = d.tt || {}, times = [...new Set(DAYS.flatMap((x) => (tt[x] || []).map((c) => c.time)))].sort(), total = DAYS.reduce((n, x) => n + (tt[x] || []).length, 0);
  if (!total) return `<div style="${card};text-align:center;padding:22px"><div style="font-size:34px">🗓️</div><b>No timetable yet</b><div style="font-size:13px;opacity:.7;margin-top:4px">Upload your timetable above, or add classes by hand below.</div></div>`;
  const colour = (name) => { const s = subs().find((x) => x.name === name); return (s && s.color) || "#6366f1"; };
  const days = DAYS.filter((x) => (tt[x] || []).length || ["Mon", "Tue", "Wed", "Thu", "Fri"].includes(x));
  const cell = (day, t) => (tt[day] || []).filter((c) => c.time === t).map((c) => `<div style="background:${colour(c.sub)}22;border-left:3px solid ${colour(c.sub)};border-radius:8px;padding:5px 6px;font-size:11px;line-height:1.25"><b>${E(c.sub)}</b>${c.room ? `<div style="opacity:.65">${E(c.room)}</div>` : ""}</div>`).join("");
  return `<div style="${card};padding:10px"><div style="display:flex;justify-content:space-between;align-items:center;padding:4px 6px 8px"><b>Your week</b><span style="font-size:12px;opacity:.7">${total} classes a week</span></div>
    <div style="overflow-x:auto"><table style="border-collapse:separate;border-spacing:4px;min-width:${70 + days.length * 92}px;width:100%;table-layout:fixed"><thead><tr><th style="width:52px"></th>${days.map((x) => `<th style="font-size:12px;padding:6px 0;border-radius:8px;${x === ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date().getDay()] ? "background:#4f46e5;color:#fff" : "background:#f1f5f9"}">${x}</th>`).join("")}</tr></thead>
    <tbody>${times.map((t) => `<tr><td style="font-size:11px;font-weight:700;color:#4f46e5;vertical-align:top;padding-top:6px">${E(t)}</td>${days.map((x) => `<td style="vertical-align:top">${cell(x, t)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`;
}
function timetable(d) {
  const tt = d.tt || {};
  const photo = `<div style="${card}"><b>📷 Timetable photo</b><div style="font-size:12px;opacity:.7;margin:4px 0 8px">Keep a picture of your official timetable handy. Saved on this device.</div>
    ${d.ttimg ? `<img src="${d.ttimg}" style="width:100%;border-radius:10px;margin-bottom:8px" alt="Timetable"><button class="btn-ghost" style="padding:6px 12px" onclick="campusDelPhoto()">Remove photo</button>` : `<input type="file" accept="image/*" onchange="campusPhoto(this)">`}</div>`;
  const opts = subs().map((s) => `<option value="${E(s.name)}">${E(s.name)}</option>`).join("");
  return ttGrid(d) + photo + `<div style="${card}"><b>Add a class</b><select id="cp-day" style="${inp}">${DAYS.map((x) => `<option>${x}</option>`).join("")}</select>
    <input id="cp-time" type="time" style="${inp}"><select id="cp-tsub" style="${inp}">${opts}</select><input id="cp-room" placeholder="Room (optional)" style="${inp}">
    <button class="btn-gold" style="margin-top:10px;padding:9px 16px" onclick="campusAddClass()">Add</button></div>` +
    `<div style="font-weight:700;margin:6px 2px 8px">Edit classes</div>` + DAYS.map((day) => {
      const l = (tt[day] || []).slice().sort((a, b) => a.time.localeCompare(b.time));
      return `<div style="${card}"><b>${day}</b>${l.map((c, i) => `<div style="display:flex;justify-content:space-between;gap:8px;margin-top:8px;font-size:13px">
        <span><b>${E(c.time)}</b> · ${E(c.sub)}${c.room ? " · " + E(c.room) : ""}</span><a href="#" onclick="campusDelClass('${day}',${i});return false" style="color:#d1342f">remove</a></div>`).join("") || "<div style='font-size:12px;opacity:.6;margin-top:6px'>No classes</div>"}</div>`;
    }).join("");
}
const TOTAL = 10, CUR = { nfsu1: 1, nfsu: 2, nfsu3: 3, nfsu4: 4, nfsu5: 5, nfsu6: 6, nfsu7: 7, nfsu8: 8, nfsu9: 9, nfsu10: 10 };
const RO = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
let whatIf = null;
function cpiModel(d) {
  const cur = CUR[localStorage.getItem("activeCourse")] || 0, S = subs(); let lp = 0, lc = 0;
  S.forEach((s) => { const k = Number(s.credits) || 4, g = (d.grades || {})[s.id]; if (g && GP[g] !== undefined) { lp += GP[g] * k; lc += k; } });
  const rows = []; for (let n = 1; n <= TOTAL; n++) { const h = (d.hist || {})[n];
    if (n === cur && lc) rows.push({ n, sgpa: lp / lc, cr: lc, live: true }); else if (h && Number(h.sgpa) > 0) rows.push({ n, sgpa: Number(h.sgpa), cr: Number(h.credits) || 24 }); }
  const pts = rows.reduce((a, r) => a + r.sgpa * r.cr, 0), C = rows.reduce((a, r) => a + r.cr, 0), cpi = C ? pts / C : null;
  const avgCr = rows.length ? C / rows.length : 24, last = rows.length ? Math.max(...rows.map((r) => r.n)) : 0, fut = TOTAL - last, Cf = fut * avgCr, goal = Number(d.goalCpi) || 0;
  const need = fut > 0 && goal ? (goal * (C + Cf) - pts) / Cf : null, best = fut > 0 && C ? (pts + 10 * Cf) / (C + Cf) : cpi;
  const latest = rows.length ? rows[rows.length - 1].sgpa : null, pace = fut > 0 && C && latest ? (pts + latest * Cf) / (C + Cf) : cpi;
  return { rows, cpi, C, avgCr, last, fut, Cf, pts, goal, need, best, pace, latest, cur };
}
function chart(M, w) {
  const W = 330, H = 190, L = 26, B = 24, T = 10, ph = H - B - T, y = (v) => T + ((10 - Math.max(5, v)) / 5) * ph, bw = (W - L - 6) / TOTAL, x = (n) => L + (n - 0.5) * bw;
  const by = Object.fromEntries(M.rows.map((r) => [r.n, r])); let run = 0, rc = 0; const line = [], proj = [], bars = [];
  for (let n = 1; n <= TOTAL; n++) { const r = by[n];
    if (r) { run += r.sgpa * r.cr; rc += r.cr; line.push([x(n), y(run / rc)]); bars.push(`<rect x="${x(n) - bw * 0.3}" y="${y(r.sgpa)}" width="${bw * 0.6}" height="${H - B - y(r.sgpa)}" rx="5" fill="${r.live ? "#6366f1" : "#a5b4fc"}"/>`); if (n === M.last) proj.push([x(n), y(run / rc)]); }
    else if (n > M.last && w !== null && rc) { run += w * M.avgCr; rc += M.avgCr; proj.push([x(n), y(run / rc)]); bars.push(`<rect x="${x(n) - bw * 0.3}" y="${y(w)}" width="${bw * 0.6}" height="${H - B - y(w)}" rx="5" fill="#e0e7ff" stroke="#a5b4fc" stroke-dasharray="3 3"/>`); } }
  const path = (a) => a.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto">${[6, 8, 10].map((v) => `<line x1="${L}" x2="${W - 4}" y1="${y(v)}" y2="${y(v)}" stroke="#e2e8f0"/><text x="2" y="${y(v) + 3}" font-size="9" fill="#94a3b8">${v}</text>`).join("")}
    ${M.goal ? `<line x1="${L}" x2="${W - 4}" y1="${y(M.goal)}" y2="${y(M.goal)}" stroke="#10b981" stroke-width="1.5" stroke-dasharray="5 4"/><text x="${W - 4}" y="${y(M.goal) - 4}" font-size="9" text-anchor="end" fill="#059669">Goal ${M.goal}</text>` : ""}
    ${bars.join("")}${line.length > 1 ? `<path d="${path(line)}" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>` : ""}${proj.length > 1 ? `<path d="${path(proj)}" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="5 5" stroke-linecap="round"/>` : ""}
    ${line.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#f59e0b"/>`).join("")}
    ${Array.from({ length: TOTAL }, (_, i) => `<text x="${x(i + 1)}" y="${H - 8}" font-size="9" text-anchor="middle" fill="#64748b">${RO[i + 1]}</text>`).join("")}</svg>`;
}
function cpiSection(d) {
  const M = cpiModel(d), w = whatIf !== null ? whatIf : (M.need !== null && M.need > 0 ? Math.min(10, Math.max(5, M.need)) : (M.latest || 8));
  const gap = M.goal && M.cpi !== null ? M.goal - M.cpi : null;
  const verdict = M.cpi === null ? "Add your past semesters below to see your CPI." : !M.goal ? "Set a goal CPI to see how far you are." : gap <= 0 ? "You have reached your goal CPI. Keep it up." :
    M.fut === 0 ? `You are ${gap.toFixed(2)} short of your goal, and no semesters are left.` : M.need > 10 ? `Even perfect 10s every semester would give a CPI of ${M.best.toFixed(2)}, below your goal.` : `You need an average SGPA of <b>${Math.max(M.need, 0).toFixed(2)}</b> in the next ${M.fut} semester${M.fut > 1 ? "s" : ""}.`;
  const outcome = (v) => M.rows.length && M.fut > 0 ? ((M.pts + v * M.Cf) / (M.C + M.Cf)).toFixed(2) : M.cpi !== null ? M.cpi.toFixed(2) : "—";
  const histRows = Array.from({ length: TOTAL }, (_, i) => { const n = i + 1, h = (d.hist || {})[n] || {}, live = M.rows.find((r) => r.n === n && r.live);
    return `<div style="display:grid;grid-template-columns:48px 1fr 1fr;gap:8px;align-items:center;margin-top:8px"><b style="font-size:13px">Sem ${RO[n]}</b>${live ? `<span style="grid-column:2 / 4;font-size:12px;opacity:.7">Calculated from your grades below (${live.sgpa.toFixed(2)})</span>`
      : `<input id="cp-h-s-${n}" type="number" step="0.01" min="0" max="10" value="${E(h.sgpa || "")}" placeholder="SGPA" style="${inp};margin:0"><input id="cp-h-c-${n}" type="number" min="0" value="${E(h.credits || "")}" placeholder="Credits (24)" style="${inp};margin:0">`}</div>`; }).join("");
  return `<div style="${card};background:linear-gradient(135deg,#312e81,#4f46e5 60%,#7c3aed);color:#fff;border:0">
      <div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div style="font-size:12px;opacity:.8">Cumulative CPI</div><div style="font-size:44px;font-weight:800;line-height:1.1">${M.cpi === null ? "—" : M.cpi.toFixed(2)}</div></div>
        <div style="text-align:right"><div style="font-size:12px;opacity:.8">Goal CPI</div><div style="font-size:26px;font-weight:800">${M.goal || "—"}</div>${gap !== null ? `<span style="font-size:11px;background:rgba(255,255,255,.2);border-radius:99px;padding:3px 10px">${gap <= 0 ? "Goal reached" : gap.toFixed(2) + " to go"}</span>` : ""}</div></div>
      <div style="position:relative;height:9px;background:rgba(255,255,255,.25);border-radius:9px;margin:14px 0 8px"><div style="height:9px;width:${(M.cpi || 0) * 10}%;background:#fff;border-radius:9px"></div>${M.goal ? `<div style="position:absolute;top:-4px;left:${M.goal * 10}%;width:3px;height:17px;background:#34d399;border-radius:2px"></div>` : ""}</div>
      <div style="font-size:13px">${verdict}</div>
      <div style="display:flex;gap:8px;margin-top:12px"><input id="cp-gcpi" type="number" step="0.1" min="0" max="10" value="${E(d.goalCpi || "")}" placeholder="Goal CPI e.g. 8.5" style="${inp};margin:0;background:rgba(255,255,255,.15);color:#fff;border-color:rgba(255,255,255,.35)"><button class="btn-gold" style="padding:0 16px;margin:0;background:#fff!important;color:#4338ca!important;box-shadow:none!important" onclick="campusSaveGoalCpi()">Save</button></div></div>
    <div style="${card}"><div style="display:flex;justify-content:space-between;align-items:center"><b>Your SGPA and CPI trend</b><span style="font-size:11px;opacity:.6">${M.rows.length} of ${TOTAL} semesters</span></div>
      <div id="cp-chart" style="margin-top:8px">${chart(M, M.fut > 0 && M.rows.length ? w : null)}</div>
      <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:11px;opacity:.75;margin-top:6px"><span>▇ SGPA</span><span style="color:#d97706">━ CPI</span><span style="color:#059669">┅ Goal</span><span>▢ Projected</span></div></div>
    ${M.rows.length && M.fut > 0 ? `<div style="${card}"><b>What if I score…</b><div style="font-size:12px;opacity:.7">Drag to see your CPI when you score this SGPA in each of the next ${M.fut} semesters.</div>
      <input id="cp-wi" type="range" min="5" max="10" step="0.1" value="${w.toFixed(1)}" oninput="campusWhatIf(this.value)" style="width:100%;margin:12px 0">
      <div id="cp-wi-out" style="font-size:14px">Every semester <b>${w.toFixed(1)}</b> → final CPI <b style="color:#4f46e5;font-size:20px">${outcome(w)}</b></div>
      <div style="font-size:12px;opacity:.7;margin-top:6px">At your latest SGPA (${M.latest.toFixed(2)}) you would finish on <b>${M.pace.toFixed(2)}</b>. Best possible: <b>${M.best.toFixed(2)}</b>.</div></div>` : ""}
    <details style="${card}" ${M.rows.length ? "" : "open"}><summary style="cursor:pointer;font-weight:700">Past semesters</summary><div style="font-size:12px;opacity:.7;margin-top:6px">Enter the SGPA from each marksheet. Credits default to 24.</div>${histRows}
      <button class="btn-gold" style="margin-top:12px;padding:9px 16px" onclick="campusSaveHist()">Save semesters</button></details>`;
}
function plan() {
  const d = load(), S = subs(), prog = (window.state && window.state.progress) || {};
  let total = 0, done = 0; S.forEach((s) => (s.units || []).forEach((u) => (u.topics || []).forEach((_, i) => { total++; if (prog[`${s.id}-${u.id}-${i}`]) done++; })));
  const left = total - done, end = d.semEnd ? new Date(d.semEnd + "T00:00:00") : null;
  const weeks = end ? Math.max(1, Math.ceil((end - new Date(new Date().toDateString())) / 6048e5)) : null;
  const att = Object.values(d.att || {}).reduce((n, r) => ({ p: n.p + r.p, t: n.t + r.t }), { p: 0, t: 0 });
  const cpw = Object.values(d.tt || {}).reduce((n, l) => n + l.length, 0), pct = att.t ? Math.round((att.p / att.t) * 100) : null;
  const need = att.t && att.p / att.t < 0.75 ? Math.ceil((0.75 * att.t - att.p) / 0.25) : 0, spare = att.t && !need ? Math.floor(att.p / 0.75 - att.t) : 0;
  let pts = 0, cr = 0, all = 0; S.forEach((s) => { const k = Number(s.credits) || 4; all += k; const g = (d.grades || {})[s.id]; if (g && GP[g] !== undefined) { pts += GP[g] * k; cr += k; } });
  const tg = Number(d.targetSgpa) || 0, rem = all - cr; let sg = null;
  if (tg && rem > 0) { const avg = (tg * all - pts) / rem; const gr = GRADES.find(([, v]) => v >= avg); sg = avg > 10 ? { text: `Target ${tg} is above the maximum for the remaining subjects` } : avg <= 4 ? { text: `You only need passing grades (P or better) to reach ${tg}` } : { text: `Aim for ${gr ? gr[0] : "O"} or better in the remaining subjects (average ${avg.toFixed(1)} points)` }; }
  else if (tg) sg = { text: `Your SGPA is ${(pts / cr).toFixed(2)} against a target of ${tg}` };
  const M = cpiModel(d);
  return { cpi: M.cpi === null ? null : M.cpi.toFixed(2), goalCpi: M.goal, needAvg: M.need, futSem: M.fut, bestCpi: M.best, total, done, left, pctDone: total ? Math.round((done / total) * 100) : 0, weeks, perWeek: weeks && left ? Math.ceil(left / weeks) : null, end: d.semEnd,
    pct, need, spare, cpw, weeksNeeded: need && cpw ? Math.ceil(need / cpw) : null, sg, tg, sgpa: cr ? (pts / cr).toFixed(2) : null };
}
const scanBox = (kind) => `<div style="${card};background:linear-gradient(135deg,#eef2ff,#fff)"><b>${kind === "timetable" ? "📥 Add your timetable" : "📥 Import attendance"}</b>
  <div style="font-size:12px;opacity:.7;margin:4px 0 10px">Upload a ${kind === "timetable" ? "photo, PDF or Excel sheet of your timetable" : "photo, PDF or Excel sheet of your attendance"}. It is read on this phone and not uploaded. Check the result before adding it.</div>
  <label class="btn-gold" style="display:inline-block;padding:10px 18px;cursor:pointer">Choose photo, PDF or Excel<input type="file" accept="image/*,.pdf,.xlsx,.xls,.csv" style="display:none" onchange="campusScan('${kind}',this)"></label></div>`;
function scanPanel() {
  if (!scan) return "";
  if (scan.busy) return `<div style="${card}"><b>Reading image…</b><div id="cp-scan-status" style="font-size:13px;margin-top:6px">${E(scan.msg)}</div></div>`;
  if (scan.err) return `<div style="${card};border-color:#fecdd3"><b style="color:#be123c">Could not read the image</b><div style="font-size:13px;margin-top:6px">${E(scan.err)}</div><button class="btn-ghost" style="margin-top:8px;padding:6px 12px" onclick="campusScanDiscard()">Close</button></div>`;
  const opts = (sel) => subs().map((s) => `<option value="${s.id}" ${s.id === sel ? "selected" : ""}>${E(s.name)}</option>`).join("");
  const rows = scan.rows.map((r, i) => scan.kind === "timetable"
    ? `<div style="display:grid;grid-template-columns:auto 1fr 1fr;gap:6px;margin-top:8px;align-items:center"><input type="checkbox" id="cp-sk-${i}" ${r.ok ? "checked" : ""}>
        <select id="cp-sd-${i}" style="${inp};margin:0"><option value="">Day</option>${DAYS.map((x) => `<option ${x === r.day ? "selected" : ""}>${x}</option>`).join("")}</select>
        <input id="cp-st-${i}" type="time" value="${E(r.time)}" style="${inp};margin:0"><span></span><select id="cp-ss-${i}" style="${inp};margin:0;grid-column:2 / 4">${opts(r.subId)}</select></div>`
    : `<div style="display:grid;grid-template-columns:auto 1fr 1fr;gap:6px;margin-top:8px;align-items:center"><input type="checkbox" id="cp-sk-${i}" checked>
        <select id="cp-ss-${i}" style="${inp};margin:0;grid-column:2 / 4">${opts(r.subId)}</select><span></span>
        <input id="cp-sp-${i}" type="number" min="0" value="${r.p}" style="${inp};margin:0" aria-label="Attended"><input id="cp-sq-${i}" type="number" min="0" value="${r.t}" style="${inp};margin:0" aria-label="Total"></div>`).join("");
  return `<div style="${card};border-color:#93c5fd"><b>${scan.rows.length ? `Found ${scan.rows.length} ${scan.kind === "timetable" ? (scan.rows.length > 1 ? "classes" : "class") : (scan.rows.length > 1 ? "subjects" : "subject")}. Check and fix before adding.` : "Nothing recognisable found."}</b>
    ${scan.kind === "attendance" && scan.rows.length ? `<div style="font-size:12px;opacity:.7">Left box: classes attended. Right box: classes held.</div>` : ""}${rows}
    <div style="margin-top:10px;display:flex;gap:8px">${scan.rows.length ? `<button class="btn-gold" style="padding:8px 16px" onclick="campusScanApply()">Add selected</button>` : ""}<button class="btn-ghost" style="padding:8px 14px" onclick="campusScanDiscard()">Discard</button></div>
    <details style="margin-top:10px"><summary style="font-size:12px;opacity:.7">What the scanner read</summary><pre style="white-space:pre-wrap;font-size:11px">${E(scan.raw)}</pre></details></div>`;
}
function goals(d) {
  const p = plan();
  const line = (icon, t) => `<div style="display:flex;gap:10px;padding:10px 0;border-top:1px solid var(--border,#eef0f3);font-size:14px"><span>${icon}</span><span>${t}</span></div>`;
  return `<div style="${card}"><b>Set your goals</b><label style="display:block;font-size:12px;margin-top:10px">Semester end or exam start date</label><input id="cp-end" type="date" value="${E(d.semEnd || "")}" style="${inp}">
    <label style="display:block;font-size:12px;margin-top:10px">Semester start date</label><input id="cp-ss" type="date" value="${E(d.semStart || "")}" style="${inp}">
    <label style="display:block;font-size:12px;margin-top:10px">Target SGPA (out of 10)</label><input id="cp-tg" type="number" step="0.1" min="0" max="10" value="${E(d.targetSgpa || "")}" style="${inp}">
    <button class="btn-gold" style="margin-top:12px;padding:9px 16px" onclick="campusSaveGoals()">Save goals</button></div>
    <div style="${card}"><b>Your weekly targets</b>${plan_lines(p, line)}</div>`;
}
function plan_lines(p, line) {
  return line("📖", p.total ? (p.perWeek ? `Cover about <b>${p.perWeek} topics a week</b> to finish the syllabus by ${E(p.end)}. ${p.pctDone}% done, ${p.left} topics left.` : `${p.pctDone}% of the syllabus is done (${p.left} topics left). Set your semester end date to get a weekly target.`) : "Open the Syllabus section and tick topics as you finish them.")
    + line("🙋", p.pct === null ? "Add your attendance to get a target." : p.need ? `Attendance is ${p.pct}%. <b>Attend your next ${p.need} classes</b>${p.weeksNeeded ? ` (about ${p.weeksNeeded} week${p.weeksNeeded > 1 ? "s" : ""} of classes)` : ""} to reach 75%.` : `Attendance is ${p.pct}%. You can miss up to <b>${p.spare}</b> more classes and stay at 75%.`)
    + line("🎯", p.sg ? p.sg.text : "Set a target SGPA to see the grades you need.")
    + (p.cpi ? line("📈", !p.goalCpi ? `Your CPI is ${p.cpi}. Set a goal CPI in the SGPA & CPI tab.` : Number(p.cpi) >= p.goalCpi ? `CPI ${p.cpi} meets your goal of ${p.goalCpi}.` : p.futSem === 0 ? `CPI ${p.cpi} is below your goal of ${p.goalCpi}.` : p.needAvg > 10 ? `Your goal CPI of ${p.goalCpi} is out of reach. The best possible is ${p.bestCpi.toFixed(2)}.` : `CPI ${p.cpi} → goal ${p.goalCpi}. Score an average SGPA of <b>${p.needAvg.toFixed(2)}</b> in the next ${p.futSem} semesters.`) : "");
}
function renderCampus() {
  const d = load();
  const tabs = [["attendance", "Attendance"], ["tasks", "Assignments"], ["grades", "SGPA & CPI"], ["timetable", "Timetable"], ["goals", "Goals"]];
  const body = ((tab === "attendance" || tab === "timetable") ? (scan && scan.kind === tab ? scanPanel() : scanBox(tab)) : "") + { attendance, tasks, grades, timetable, goals }[tab](d);
  return `<div class="fade-in"><h2 style="margin:0 0 4px">🎓 Campus</h2>
    <p style="margin:0 0 12px;font-size:13px;opacity:.7">Track attendance, deadlines, grades and your timetable. Saved on this device.</p>
    <div style="display:flex;gap:6px;overflow-x:auto;margin-bottom:12px">${tabs.map(([k, v]) => `<button class="pill-btn ${tab === k ? "on" : ""}" style="white-space:nowrap;${tab === k ? "background:#1e3a8a;color:#fff" : ""}" onclick="campusTab('${k}')">${v}</button>`).join("")}</div>${body}</div>`;
}
const set = (fn) => { const d = load(); fn(d); save(d); redraw(); };
Object.assign(window, {
  renderCampus, campusPlan: plan, campusPlanLines: (line) => plan_lines(plan(), line),
  campusSaveGoals: () => set((d) => { d.semEnd = document.getElementById("cp-end").value; d.semStart = document.getElementById("cp-ss").value; d.targetSgpa = document.getElementById("cp-tg").value; }),
  campusScanDiscard: () => { scan = null; redraw(); },
  campusScan: async (kind, inp) => { const file = inp.files && inp.files[0]; if (!file) return; scan = { kind, busy: true, msg: "Loading the scanner (first time takes a few seconds)…" }; redraw();
    try { const O = window.nfsuOcr, got = await O.readFile(file, (p) => { const el = document.getElementById("cp-scan-status"); if (el) el.textContent = `Reading text… ${p}%`; }), text = got.text;
      let rows = [];
      if (kind === "timetable") { rows = (got.grids || []).flatMap((g) => O.parseGrid(g, subs())); if (!rows.length) rows = O.parseTimetable(text, subs()); } else rows = O.parseAttendance(text, subs());
      scan = { kind, raw: text, rows }; }
    catch (e) { scan = { kind, err: String(e && e.message || e) }; } redraw(); },
  campusScanApply: () => { const sc = scan; if (!sc) return; set((d) => { sc.rows.forEach((r, i) => { if (!document.getElementById("cp-sk-" + i) || !document.getElementById("cp-sk-" + i).checked) return;
      const s = subs().find((x) => x.id === document.getElementById("cp-ss-" + i).value); if (!s) return;
      if (sc.kind === "timetable") { const day = document.getElementById("cp-sd-" + i).value, time = document.getElementById("cp-st-" + i).value; if (!day || !time) return; ((d.tt = d.tt || {})[day] = d.tt[day] || []).push({ time, sub: s.name, room: "" }); }
      else { const p = Math.max(0, parseInt(document.getElementById("cp-sp-" + i).value, 10) || 0), t = Math.max(p, parseInt(document.getElementById("cp-sq-" + i).value, 10) || 0); (d.att = d.att || {})[s.id] = { p, t }; } }); }); scan = null; },
  campusTab: (k) => { tab = k; redraw(); },
  campusMark: (id, v) => set((d) => { d.att = d.att || {}; const r = d.att[id] || { p: 0, t: 0 };
    if (v === 1) { r.p++; r.t++; } else if (v === 0) { r.t++; } else if (r.t) { r.t--; if (r.p > r.t) r.p = r.t; } d.att[id] = r; }),
  campusAddTask: () => { const title = document.getElementById("cp-title").value.trim(); if (!title) return;
    set((d) => { (d.tasks = d.tasks || []).push({ id: "t" + Date.now(), title, sub: document.getElementById("cp-sub").value, due: document.getElementById("cp-due").value, done: false }); }); },
  campusEstimate: () => { const v = document.getElementById("cp-start").value; if (!v) return; set((d) => { d.semStart = v; d.att = d.att || {}; const cnt = {}; const end = new Date(); end.setHours(0, 0, 0, 0);
    for (let t = new Date(v + "T00:00:00"); t <= end; t.setDate(t.getDate() + 1)) { const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][t.getDay()]; ((d.tt || {})[day] || []).forEach((c) => { cnt[c.sub] = (cnt[c.sub] || 0) + 1; }); }
    subs().forEach((s) => { if (cnt[s.name] && !(d.att[s.id] && d.att[s.id].t)) d.att[s.id] = { p: cnt[s.name], t: cnt[s.name] }; }); d.estimated = true; }); },
  campusSaveGoalCpi: () => set((d) => { d.goalCpi = document.getElementById("cp-gcpi").value; }),
  campusSaveHist: () => set((d) => { d.hist = d.hist || {}; for (let n = 1; n <= TOTAL; n++) { const s = document.getElementById("cp-h-s-" + n); if (!s) continue; const v = parseFloat(s.value), c = parseInt(document.getElementById("cp-h-c-" + n).value, 10);
      if (v > 0 && v <= 10) d.hist[n] = { sgpa: v, credits: c > 0 ? c : 24 }; else delete d.hist[n]; } }),
  campusWhatIf: (v) => { whatIf = parseFloat(v); const d = load(), M = cpiModel(d), o = document.getElementById("cp-wi-out"), c = document.getElementById("cp-chart"); if (!o || !c) return;
    const fin = M.rows.length && M.fut > 0 ? ((M.pts + whatIf * M.Cf) / (M.C + M.Cf)).toFixed(2) : "—"; o.innerHTML = `Every semester <b>${whatIf.toFixed(1)}</b> → final CPI <b style="color:#4f46e5;font-size:20px">${fin}</b>`; c.innerHTML = chart(M, whatIf); },
  campusSetAtt: (id) => set((d) => { const p = Math.max(0, parseInt(document.getElementById("cp-ap-" + id).value, 10) || 0), t = Math.max(p, parseInt(document.getElementById("cp-at-" + id).value, 10) || 0); (d.att = d.att || {})[id] = { p, t }; }),
  campusPhoto: (inp) => { const file = inp.files && inp.files[0]; if (!file) return; const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => { const w = Math.min(1000, img.width), h = Math.round(img.height * (w / img.width)); const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
      cv.getContext("2d").drawImage(img, 0, 0, w, h); URL.revokeObjectURL(url); const data = cv.toDataURL("image/jpeg", 0.7); set((d) => { d.ttimg = data; }); }; img.src = url; },
  campusDelPhoto: () => set((d) => { delete d.ttimg; }),
  campusMarkClass: (time, subName, v) => set((d) => { const s = subs().find((x) => x.name === subName); if (!s) return; const key = new Date().toISOString().slice(0, 10) + "|" + time + "|" + subName;
    d.marks = d.marks || {}; if (d.marks[key] !== undefined) return; d.marks[key] = v; d.att = d.att || {}; const r = d.att[s.id] || { p: 0, t: 0 }; r.t++; if (v) r.p++; d.att[s.id] = r; }),
  campusUpload: async (id, inp) => {
    const file = inp.files && inp.files[0]; if (!file) return;
    if (file.size > 10 * 1048576) { toast("That file is over 10 MB. Please choose a smaller one.", "error"); return; }
    const u = AppStateShared.currentUser; if (!u) { toast("Sign in with Google to upload and share documents.", "error"); return; }
    up[id] = { name: file.name, pct: 0 }; redraw();
    try {
      const { getApps } = await import("firebase/app"), { getStorage, ref, uploadBytesResumable, getDownloadURL } = await import("firebase/storage");
      const path = `assignments/${u.uid}/${Date.now()}-${file.name.replace(/[^\w.\-]+/g, "_")}`, r = ref(getStorage(getApps()[0]), path);
      await new Promise((ok, no) => { const t = uploadBytesResumable(r, file, { contentType: file.type || "application/octet-stream" });
        t.on("state_changed", (s) => { up[id].pct = Math.round((s.bytesTransferred / s.totalBytes) * 100); const el = document.querySelector("#main-content b"); }, no, ok); });
      const url = await getDownloadURL(r); delete up[id];
      set((d) => { const t = (d.tasks || []).find((x) => x.id === id); if (t) t.file = { name: file.name, size: file.size, url, path }; }); toast("Uploaded. Your share link is ready.", "success");
    } catch (e) { delete up[id]; redraw(); toast("Could not upload. Sharing online may not be switched on yet.", "error");
      if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: file.name }); } catch (x) { /* cancelled */ } } }
  },
  campusShare: async (id) => { const t = (load().tasks || []).find((x) => x.id === id); if (!t || !t.file) return;
    if (navigator.share) { try { await navigator.share({ title: t.title, text: t.title + " (" + t.file.name + ")", url: t.file.url }); } catch (e) { /* cancelled */ } } else window.campusCopy(id); },
  campusCopy: async (id) => { const t = (load().tasks || []).find((x) => x.id === id); if (!t || !t.file) return;
    try { await navigator.clipboard.writeText(t.file.url); toast("Link copied", "success"); } catch (e) { window.prompt("Copy this link", t.file.url); } },
  campusRemoveFile: async (id) => { const t = (load().tasks || []).find((x) => x.id === id); if (!t || !t.file) return;
    try { const { getApps } = await import("firebase/app"), { getStorage, ref, deleteObject } = await import("firebase/storage"); await deleteObject(ref(getStorage(getApps()[0]), t.file.path)); } catch (e) { /* already gone or offline */ }
    set((d) => { const x = (d.tasks || []).find((y) => y.id === id); if (x) delete x.file; }); toast("File removed and its link no longer works.", "success"); },
  campusToggleTask: (id) => set((d) => { const t = (d.tasks || []).find((x) => x.id === id); if (t) t.done = !t.done; }),
  campusDelTask: (id) => set((d) => { d.tasks = (d.tasks || []).filter((x) => x.id !== id); }),
  campusGrade: (id, v) => set((d) => { (d.grades = d.grades || {})[id] = v; }),
  campusAddClass: () => { const time = document.getElementById("cp-time").value; if (!time) return;
    set((d) => { const day = document.getElementById("cp-day").value; ((d.tt = d.tt || {})[day] = d.tt[day] || []).push({ time, sub: document.getElementById("cp-tsub").value, room: document.getElementById("cp-room").value.trim() }); }); },
  campusDelClass: (day, i) => set((d) => { (d.tt[day] || []).splice(i, 1); }),
});
export { renderCampus };

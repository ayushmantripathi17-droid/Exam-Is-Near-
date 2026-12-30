// Campus tools for the NFSU site: attendance, assignments, SGPA, timetable. Stored on this device only.
import { getSubjects } from "../../../core/course-selector.js";
import "./ocr.js";
import { backupStatus } from "../../../core/cloud-backup.js";
import { classesOn, countClasses, holidayRanges, isHoliday, recordChange } from "./tt-history.js";
import { API_BASE } from "../../../config/app-config.js";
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
const load = () => { let d = {}; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { d = {}; }
  if (typeof d !== "object" || Array.isArray(d)) d = {};
  ["att", "tt", "grades", "hist", "marks", "holidays"].forEach((k) => { if (!d[k] || typeof d[k] !== "object" || Array.isArray(d[k])) delete d[k]; });
  ["tasks", "log", "ttHist"].forEach((k) => { if (!Array.isArray(d[k])) delete d[k]; });
  return d; };
const save = (d) => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* storage full or blocked */ } };
const E = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const subs = () => (typeof getSubjects === "function" ? getSubjects() : []);
const redraw = () => window.render && window.render();
const card = "background:var(--n-card);border:1px solid var(--n-line);border-radius:14px;padding:14px;margin-bottom:10px";
const inp = "width:100%;padding:9px 10px;border-radius:10px;border:1px solid var(--n-line);background:transparent;color:inherit;font:inherit;margin-top:6px";

const NAVV = { attendance: "attendance", tasks: "assignments", grades: "sgpa", timetable: "timetable", goals: "goals" };
const PAGE = { attendance: ["✅", "Attendance", "Every class, every day, and what you need to stay above your minimum"], tasks: ["📝", "Assignments", "Deadlines, tests and documents you can share"], grades: ["📈", "SGPA & CPI", "Your results, trend and goal"], timetable: ["🗓️", "Timetable", "Your weekly classes"], goals: ["🎯", "Goals", "Targets for this semester"] };
const pick = {};
document.head.insertAdjacentHTML("beforeend", "<style>.cp-chips{display:flex;flex-wrap:wrap;gap:8px}.cp-chip{border:1px solid var(--n-line);border-radius:99px;padding:8px 14px;font:inherit;font-size:13px;font-weight:600;background:transparent;color:inherit;cursor:pointer}.cp-chip.on{background:#4f46e5;border-color:#4f46e5;color:#fff}</style>");
const chipsRow = (key, items) => { const cur = pick[key] !== undefined && items.some((i) => i.v === pick[key]) ? pick[key] : (items[0] && items[0].v); pick[key] = cur;
  return `<div class="cp-chips" data-k="${key}">${items.map((i) => `<button type="button" class="cp-chip${i.v === cur ? " on" : ""}" onclick="campusPick('${key}','${E(i.v).replace(/'/g, "&#39;")}',this)">${E(i.l)}</button>`).join("")}</div>`; };
const subChips = (key, byName) => chipsRow(key, subs().map((x) => ({ v: byName ? x.name : x.id, l: x.name })));
let attView = "overview", attMonth = { y: new Date().getFullYear(), m: new Date().getMonth() }, attDay = null;
const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const isoOf = (t) => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
const crit = (d) => { const v = Number(d.attCrit); return v >= 50 && v <= 100 ? v : 75; };
const subName = (id) => { const s = subs().find((x) => x.id === id); return s ? s.name : ""; };
function unlog(d, date, time, subId) {
  const k = (d.log || []).findIndex((x) => x.d === date && x.t === time && x.s === subId); if (k < 0) return;
  const e = d.log.splice(k, 1)[0], r = (d.att || {})[subId];
  if (r) { r.t = Math.max(0, r.t - 1); if (e.p) r.p = Math.max(0, r.p - 1); }
  if (d.marks) delete d.marks[`${date}|${time}|${subName(subId)}`];
}
function logMark(d, date, time, subId, v) {
  if (date > isoOf(new Date()) || isHoliday(d, date)) return;
  d.log = d.log || []; d.att = d.att || {}; d.marks = d.marks || {}; const r = d.att[subId] || { p: 0, t: 0 }, e = d.log.find((x) => x.d === date && x.t === time && x.s === subId);
  if (e) { if (e.p === v) return; if (v) r.p++; else r.p = Math.max(0, r.p - 1); e.p = v; delete e.est; } else { d.log.push({ d: date, t: time, s: subId, p: v }); r.t++; if (v) r.p++; }
  d.att[subId] = r; d.marks[`${date}|${time}|${subName(subId)}`] = v;
}
const shift = (iso, n) => { const x = new Date(iso + "T00:00:00"); x.setDate(x.getDate() + n); return isoOf(x); };
function remaining(d) {
  return d.semEnd ? countClasses(d, shift(isoOf(new Date()), 1), d.semEnd) : null;
}
const planFor = (d, date) => classesOn(d, date).map((c) => ({ t: c.time, s: (subs().find((x) => x.name === c.sub) || {}).id })).filter((c) => c.s);
const holidayButton = (d, date) => isHoliday(d, date)
  ? `<div style="background:var(--n-ind-bg);border-radius:12px;padding:10px 12px;margin-top:10px;font-size:13px"><b>Holiday.</b> No classes are counted for this day.</div><button class="btn-ghost" style="padding:8px 14px;margin-top:8px" onclick="campusHoliday('${date}',0)">Remove holiday</button>`
  : `<button class="btn-ghost" style="padding:8px 14px;margin-top:10px" onclick="campusHoliday('${date}',1)">🏖️ Mark as holiday</button>`;
function holidayCard(d) {
  const ranges = holidayRanges(d);
  return `<details style="${card}"><summary style="cursor:pointer;font-weight:700">Holidays and vacations${ranges.length ? ` (${Object.keys(d.holidays).length} days)` : ""}</summary>
    <div style="font-size:12px;color:var(--n-sub);margin:8px 0">Add past or coming holidays. They are left out of attendance and class estimates.</div>
    <label style="font-size:12px">From<input id="cp-hol-a" type="date" style="${inp}"></label><label style="font-size:12px">To (same day if only one)<input id="cp-hol-b" type="date" style="${inp}"></label>
    <button class="btn-gold" style="padding:10px 16px;margin-top:10px" onclick="campusAddHolidays()">Add holidays</button>
    ${ranges.map(([x, y]) => `<div style="display:flex;justify-content:space-between;gap:8px;font-size:13px;margin-top:10px"><span>${fmtD(x)}${y !== x ? " to " + fmtD(y) : ""}</span><a href="#" onclick="campusDelHolidays('${x}','${y}');return false" style="color:var(--n-red-fg)">remove</a></div>`).join("")}</details>`;
}
// Per subject: classes in the whole semester, held so far, and absences still allowed. null until both dates are set.
function semesterStats(d, C) {
  if (!d.semStart || !d.semEnd || d.semEnd < d.semStart || !Object.values(d.tt || {}).some((l) => l.length)) return null;
  const today = isoOf(new Date()), log = d.log || [], out = {};
  const held = countClasses(d, d.semStart, today < d.semEnd ? today : d.semEnd), left = countClasses(d, today >= d.semStart ? shift(today, 1) : d.semStart, d.semEnd);
  subs().forEach((s) => {
    const extra = log.filter((e) => e.s === s.id && !/^\d/.test(e.t) && e.d >= d.semStart && e.d <= d.semEnd).length;
    const done = (held[s.name] || 0) + extra, total = done + (left[s.name] || 0);
    if (total) out[s.id] = { total, done, spare: Math.floor(total * (1 - C)) - Math.max(0, (((d.att || {})[s.id] || {}).t || 0) - (((d.att || {})[s.id] || {}).p || 0)) };
  });
  return out;
}
function estimateCard(d, C, CP) {
  const chips = [65, 70, 75, 80, 85].map((v) => `<button onclick="campusCrit(${v})" style="flex:1;border:0;border-radius:10px;padding:8px 0;font:inherit;font-size:13px;font-weight:700;cursor:pointer;${v === CP ? "background:var(--n-card);color:var(--n-ind-fg);box-shadow:var(--n-shadow)" : "background:transparent;color:var(--n-sub)"}">${v}%</button>`).join("");
  const criteria = `<div style="font-size:12px;color:var(--n-sub);margin:10px 0 6px">Minimum attendance your college requires</div><div style="display:flex;gap:4px;background:var(--n-soft);padding:4px;border-radius:14px">${chips}</div>`;
  const dates = `<label style="font-size:12px">Semester starts<input id="cp-es" type="date" value="${E(d.semStart || "")}" style="${inp}"></label><label style="font-size:12px">Semester ends<input id="cp-ee" type="date" value="${E(d.semEnd || "")}" style="${inp}"></label><button class="btn-gold" style="padding:10px 16px;margin-top:10px" onclick="campusSaveSem()">Save dates</button>`;
  const stats = semesterStats(d, CP / 100);
  if (!stats) return `<div style="${card}"><b>Your semester</b><div style="font-size:12px;color:var(--n-sub);margin:6px 0">Add your timetable and both semester dates to count all classes.</div>${dates}${criteria}</div>`;
  const all = Object.values(stats).reduce((n, x) => n + x.total, 0), done = Object.values(stats).reduce((n, x) => n + x.done, 0);
  return `<div style="${card}"><b>Your semester</b><div style="font-size:28px;font-weight:800;margin-top:6px">${all} classes</div><div style="font-size:12px;color:var(--n-sub)">${done} held up to today · ${all - done} to come, without holidays. Each subject is shown below.</div>${criteria}
    <details style="margin-top:10px"><summary style="cursor:pointer;font-weight:700;font-size:13px">Change semester dates</summary><div style="margin-top:8px">${dates}</div></details></div>`;
}
// The date a timetable edit starts to apply ("" = today), and whether it only corrects a mistake.
let ttFrom = "", ttFix = false, ttReplace = true;
function ttChangeCard(d) {
  const hist = d.ttHist || [];
  if (!Object.values(d.tt || {}).some((l) => l.length) && !hist.length) return "";
  return `<details style="${card}" ${ttFrom || ttFix ? "open" : ""}><summary style="cursor:pointer;font-weight:700">When your timetable changes</summary>
    <div style="font-size:12px;color:var(--n-sub);margin:8px 0">Edits and new uploads apply from the date below. Earlier dates keep the old timetable.</div>
    <label style="font-size:12px">New timetable starts on<input type="date" value="${E(ttFrom || isoOf(new Date()))}" style="${inp}" onchange="campusTtFrom(this.value)"></label>
    <label style="display:flex;gap:8px;align-items:center;font-size:13px;margin-top:10px"><input type="checkbox" ${ttFix ? "checked" : ""} onchange="campusTtFix(this.checked)"> I am only fixing a mistake</label>
    ${hist.slice(0, -1).map((v, i) => `<div style="font-size:12px;margin-top:8px">Earlier timetable: ${v.from ? "from " + fmtD(v.from) + " " : ""}until ${fmtD(shift(hist[i + 1].from, -1))} · ${Object.values(v.tt || {}).reduce((n, l) => n + l.length, 0)} classes a week</div>`).join("")}
    ${hist.length ? `<div style="font-size:12px;margin-top:8px"><b>Current timetable from ${fmtD(hist[hist.length - 1].from)}</b></div>` : ""}</details>`;
}
function absentCard(log, byDay) {
  const days = Object.keys(byDay).filter((k) => byDay[k].some((e) => !e.p)).sort();
  if (!days.length) return `<div style="${card};background:var(--n-grn-bg);border-color:var(--n-grn-bg2)"><b style="color:var(--n-grn-fg)">No absences this month 🎉</b></div>`;
  return `<div style="${card}"><b>Days you were absent</b><div style="font-size:12px;color:var(--n-sub);margin:2px 0 4px">Tap a day to open it in the calendar.</div>${days.map((k) => `<button onclick="campusPickDate('${k}')" style="display:flex;justify-content:space-between;gap:10px;width:100%;text-align:left;padding:10px 0;border:0;border-top:1px solid var(--n-line);background:none;color:inherit;font:inherit;cursor:pointer"><b style="font-size:14px;white-space:nowrap">${fmtD(k)}</b><span style="font-size:12px;color:var(--n-red-fg);text-align:right">${byDay[k].filter((e) => !e.p).map((e) => E(subName(e.s))).join(", ")}</span></button>`).join("")}</div>`;
}
function monthly(d) {
  const { y, m } = attMonth, key = `${y}-${String(m + 1).padStart(2, "0")}`, log = (d.log || []).filter((e) => e.d.startsWith(key)), byDay = {};
  log.forEach((e) => { (byDay[e.d] = byDay[e.d] || []).push(e); });
  const held = log.length, got = log.filter((e) => e.p).length, today = isoOf(new Date()), sel = attDay || today, first = (d.log || []).map((e) => e.d).sort()[0], lead = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
  const cells = Array.from({ length: lead }, () => "<div></div>").concat(Array.from({ length: days }, (_, i) => { const dt = `${key}-${String(i + 1).padStart(2, "0")}`, es = byDay[dt] || [], ok = es.filter((e) => e.p).length;
    const off = isHoliday(d, dt), bg = off ? "var(--n-ind-bg2)" : !es.length ? "var(--n-soft)" : ok === es.length ? "var(--n-grn-bg2)" : ok === 0 ? "var(--n-red-bg2)" : "var(--n-amb-bg2)", fg = !es.length ? "var(--n-sub)" : ok === es.length ? "var(--n-grn-fg)" : ok === 0 ? "var(--n-red-fg)" : "var(--n-amb-fg)";
    const future = dt > today, missed = !es.length && !future && dt < today && first && dt > first && classesOn(d, dt).length;
    return `<button ${future ? "disabled" : ""} onclick="campusPickDate('${dt}')" aria-label="${fmtD(dt)}" style="aspect-ratio:1;border:${dt === sel ? "2px solid #4f46e5" : dt === today ? "2px solid #a5b4fc" : missed ? "2px dashed var(--n-sub)" : "0"};border-radius:12px;background:${bg};color:${fg};opacity:${future ? ".35" : "1"};font:inherit;font-weight:700;font-size:13px;cursor:${future ? "default" : "pointer"}">${i + 1}</button>`; }));
  const bySub = {}; log.forEach((e) => { const r = bySub[e.s] || { p: 0, t: 0 }; r.t++; if (e.p) r.p++; bySub[e.s] = r; });
  const months = {}; (d.log || []).forEach((e) => { const k = e.d.slice(0, 7), r = months[k] || { p: 0, t: 0 }; r.t++; if (e.p) r.p++; months[k] = r; });
  const trend = Object.keys(months).sort().slice(-6).map((k) => { const r = months[k], pc = Math.round((r.p / r.t) * 100); return `<div style="display:grid;grid-template-columns:70px 1fr 74px;gap:8px;align-items:center;font-size:12px;margin-top:8px"><span>${MON[+k.slice(5) - 1].slice(0, 3)} ${k.slice(0, 4)}</span><div style="height:8px;background:var(--n-line);border-radius:9px"><div style="height:8px;width:${pc}%;background:${pc >= crit(d) ? "#10b981" : "#f43f5e"};border-radius:9px"></div></div><span style="text-align:right"><b>${pc}%</b> ${r.p}/${r.t}</span></div>`; }).join("");
  const planned = planFor(d, sel);
  (d.log || []).filter((e) => e.d === sel && !planned.some((c) => c.t === e.t && c.s === e.s)).forEach((e) => planned.push({ t: e.t, s: e.s }));
  const stat = (e) => (d.log || []).find((x) => x.d === sel && x.t === e.t && x.s === e.s);
  const dayRows = planned.map((c) => { const e = stat(c); return `<div style="display:flex;align-items:center;gap:8px;padding:9px 0;border-top:1px solid var(--n-line)"><div style="flex:1;font-size:14px"><b>${E(subName(c.s))}</b><div style="font-size:11px;opacity:.74">${/^\d/.test(c.t) ? E(c.t) : "Extra class"}</div></div>
    <button aria-pressed="${!!(e && e.p)}" onclick="${e && e.p ? `campusUnlog('${sel}','${c.t}','${c.s}')` : `campusLogMark('${sel}','${c.t}','${c.s}',1)`}" style="border:0;border-radius:10px;padding:7px 11px;font-weight:700;background:${e && e.p ? "#16a34a" : "var(--n-grn-bg)"};color:${e && e.p ? "#fff" : "var(--n-grn-fg)"}">Present</button>
    <button aria-pressed="${!!(e && !e.p)}" onclick="${e && !e.p ? `campusUnlog('${sel}','${c.t}','${c.s}')` : `campusLogMark('${sel}','${c.t}','${c.s}',0)`}" style="border:0;border-radius:10px;padding:7px 11px;font-weight:700;background:${e && !e.p ? "#be123c" : "var(--n-red-bg)"};color:${e && !e.p ? "#fff" : "var(--n-red-fg)"}">Absent</button></div>`; }).join("");
  const opts = subs().map((s) => `<option value="${s.id}">${E(s.name)}</option>`).join("");
  const nowMonth = y === new Date().getFullYear() && m === new Date().getMonth(), unmarked = planned.filter((c) => !stat(c)).length, ahead = (d.log || []).filter((e) => e.d > today).length;
  const nav = (label, step, off) => `<button class="btn-ghost" style="padding:6px 14px;opacity:${off ? ".35" : "1"}" ${off ? "disabled" : ""} aria-label="${step < 0 ? "Previous" : "Next"} day" onclick="campusDay(${step})">${label}</button>`;
  const quick = (label, v) => `<button class="btn-ghost" style="padding:8px 12px;font-size:13px" onclick="campusDayAll('${sel}',${v})">${label}</button>`;
  const dayCard = `<div style="${card}"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px">${nav("‹", -1, false)}<div style="text-align:center"><b>${new Date(sel + "T00:00:00").toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short" })}</b><div style="font-size:12px;color:var(--n-sub)">${sel === today ? "Today" : "Past day"}${planned.length ? ` · ${unmarked ? unmarked + " not marked" : "all marked"}` : ""}</div></div>${nav("›", 1, sel >= today)}</div>
      <input type="date" value="${sel}" max="${today}" aria-label="Choose a date" onchange="campusPickDate(this.value)" style="${inp}">
      ${dayRows || (isHoliday(d, sel) ? "" : `<div style="font-size:13px;opacity:.74;margin-top:8px">No classes in your timetable for this day.</div>`)}
      ${holidayButton(d, sel)}
      ${planned.length ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">${quick("All present", 1)}${quick("All absent", 0)}${quick("Clear day", -1)}</div><div style="font-size:11px;opacity:.74;margin-top:8px">Tap a selected button again to clear it. If a class was not held, leave it unmarked.</div>` : ""}
      <details style="margin-top:12px;${isHoliday(d, sel) ? "display:none" : ""}"><summary style="cursor:pointer;font-weight:700;font-size:13px">Add an extra class</summary><div style="margin-top:8px">${subChips("xs2")}<button class="btn-gold" style="padding:10px 16px;margin-top:10px" onclick="campusLogExtra('${sel}','xs2')">Add as present</button></div></details></div>`;
  const warn = ahead ? `<div style="${card};border-color:var(--n-red-bg2)"><b style="color:var(--n-red-fg)">${ahead} record${ahead > 1 ? "s are" : " is"} dated after today</b><div style="font-size:12px;margin:4px 0 8px">These classes have not happened yet but are counted in your totals.</div><button class="btn-ghost" style="padding:8px 14px" onclick="campusDropFuture()">Remove them</button></div>` : "";
  return warn + `<div style="${card}"><div style="display:flex;justify-content:space-between;align-items:center"><button class="btn-ghost" style="padding:6px 12px" aria-label="Previous month" onclick="campusMonth(-1)">‹</button><b>${MON[m]} ${y}</b><button class="btn-ghost" style="padding:6px 12px;opacity:${nowMonth ? ".35" : "1"}" ${nowMonth ? "disabled" : ""} aria-label="Next month" onclick="campusMonth(1)">›</button></div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:12px;text-align:center;font-size:10px;opacity:.74">${["M", "T", "W", "T", "F", "S", "S"].map((x) => `<span>${x}</span>`).join("")}</div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:6px">${cells.join("")}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;font-size:11px;opacity:.8;margin-top:10px"><span>🟩 All present</span><span>🟨 Mixed</span><span>🟥 Absent</span><span>⬜ No record</span><span>⬚ Not marked</span><span>🟦 Holiday</span></div><div style="font-size:12px;color:var(--n-sub);margin-top:6px">Tap any date up to today to mark it.</div></div>
    ${dayCard}
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px">${[[held, "Classes held", "var(--n-ind-bg2)"], [got, "Attended", "var(--n-grn-bg)"], [held ? Math.round((got / held) * 100) + "%" : "—", MON[m].slice(0, 3) + " attendance", "var(--n-amb-bg)"]].map(([v, l, bg]) => `<div style="background:${bg};border-radius:16px;padding:12px;text-align:center;color:var(--n-text)"><div style="font-size:20px;font-weight:800">${v}</div><div style="font-size:11px;opacity:.8">${l}</div></div>`).join("")}</div>
    ${held ? absentCard(log, byDay) : ""}
    ${Object.keys(bySub).length ? `<div style="${card}"><b>${MON[m]} by subject</b>${Object.entries(bySub).map(([id, r]) => { const pc = Math.round((r.p / r.t) * 100); return `<div style="display:flex;justify-content:space-between;font-size:13px;margin-top:8px"><span>${E(subName(id))}</span><span><b>${pc}%</b> <span style="opacity:.74">${r.p}/${r.t}</span></span></div>`; }).join("")}</div>` : ""}
    ${trend ? `<div style="${card}"><b>Month by month</b>${trend}</div>` : ""}
    <div style="font-size:11px;opacity:.74;margin:0 2px 10px">The calendar shows classes you marked or estimated. Totals typed directly into a subject have no dates.</div>`;
}
const fmtD = (iso) => new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
let recAll = false, recAbsent = false;
const chip = (p) => `<span style="font-size:11px;font-weight:700;border-radius:99px;padding:3px 10px;white-space:nowrap;background:${p ? "var(--n-grn-bg)" : "var(--n-red-bg)"};color:${p ? "var(--n-grn-fg)" : "var(--n-red-fg)"}">${p ? "✓ Present" : "✕ Absent"}</span>`;
const recRow = (e) => `<div style="display:flex;align-items:center;gap:6px;border-top:1px solid var(--n-line)"><button onclick="campusFlip('${e.d}','${e.t}','${e.s}')" style="display:flex;align-items:center;gap:10px;flex:1;min-width:0;text-align:left;padding:10px 0;border:0;background:none;color:inherit;font:inherit;cursor:pointer">
  <span style="flex:1;min-width:0"><b style="font-size:14px">${fmtD(e.d)}</b><span style="display:block;font-size:12px;color:var(--n-sub)">${E(subName(e.s))}${/^\d/.test(e.t) ? " · " + E(e.t) : ""}${e.est ? " · estimated" : ""}</span></span>${chip(e.p)}</button>
  <button aria-label="Delete this record" onclick="campusDelLog('${e.d}','${e.t}','${e.s}')" style="border:0;background:var(--n-soft);color:var(--n-red-fg);border-radius:10px;width:34px;height:34px;font-size:15px;cursor:pointer;flex:none">🗑</button></div>`;
const sortLog = (l) => l.slice().sort((x, y) => (y.d + y.t).localeCompare(x.d + x.t));
function attendance(d) {
  const CP = crit(d), C = CP / 100, a = d.att || {}, S = subs(), log = d.log || [];
  const has = S.filter((s) => a[s.id] && a[s.id].t > 0), low = has.filter((s) => a[s.id].p / a[s.id].t < C), held = has.reduce((n, s) => n + a[s.id].t, 0), got = has.reduce((n, s) => n + a[s.id].p, 0), pct = held ? Math.round((got / held) * 100) : null;
  const toggle = `<div style="display:flex;gap:6px;margin-bottom:12px;background:var(--n-soft);padding:4px;border-radius:14px">${[["overview", "Overview"], ["monthly", "Calendar"]].map(([k, v]) => `<button onclick="campusAttView('${k}')" style="flex:1;border:0;border-radius:11px;padding:9px;font:inherit;font-weight:700;cursor:pointer;${attView === k ? "background:var(--n-card);color:var(--n-ind-fg);box-shadow:var(--n-shadow)" : "background:transparent;color:var(--n-sub)"}">${v}</button>`).join("")}</div>`;
  if (attView === "monthly") return toggle + monthly(d) + holidayCard(d) + backupLine();
  const R = 34, circ = 2 * Math.PI * R, col = pct === null ? "#94a3b8" : pct >= CP ? "#34d399" : "#fb7185";
  const hero = `<div style="border-radius:22px;padding:18px;margin-bottom:12px;color:#fff;background:linear-gradient(135deg,#312e81,#4f46e5 60%,#7c3aed);box-shadow:0 10px 26px rgba(79,70,229,.28)">
    <div style="display:flex;align-items:center;gap:16px"><svg width="92" height="92" viewBox="0 0 92 92" style="flex:none"><circle cx="46" cy="46" r="${R}" stroke="rgba(255,255,255,.25)" stroke-width="9" fill="none"/><circle cx="46" cy="46" r="${R}" stroke="${col}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="${((circ * (pct || 0)) / 100).toFixed(1)} ${circ.toFixed(1)}" transform="rotate(-90 46 46)"/>
      <text x="46" y="52" text-anchor="middle" font-size="19" font-weight="800" fill="#fff">${pct === null ? "—" : pct + "%"}</text></svg>
      <div style="min-width:0"><div style="font-size:13px;opacity:.9">Overall attendance</div><div style="font-size:12px;opacity:.85;margin-top:2px">${held ? `${got} of ${held} classes attended` : "No classes recorded yet"}</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px"><span style="background:rgba(255,255,255,.18);border-radius:99px;padding:4px 10px;font-size:11px;font-weight:700">Criteria ${CP}%</span><span style="background:rgba(255,255,255,.18);border-radius:99px;padding:4px 10px;font-size:11px;font-weight:700">${has.length} of ${S.length} subjects</span>${low.length ? `<span style="background:#fb7185;color:#4c0519;border-radius:99px;padding:4px 10px;font-size:11px;font-weight:800">${low.length} below</span>` : ""}</div></div></div>
    ${held && has.length < S.length ? `<div style="font-size:12px;margin-top:12px;background:rgba(255,255,255,.14);border-radius:12px;padding:9px 11px">This figure uses only ${has.length} of your ${S.length} subjects, so it is not your full attendance yet. Add the other subjects for an accurate overall number.</div>` : ""}</div>`;
  const today = isoOf(new Date()), plannedToday = planFor(d, today);
  log.filter((e) => e.d === today && !plannedToday.some((c) => c.t === e.t && c.s === e.s)).forEach((e) => plannedToday.push({ t: e.t, s: e.s }));
  const todayCard = `<div style="${card}"><div style="display:flex;justify-content:space-between;align-items:center"><b>Mark today</b><span style="font-size:12px;color:var(--n-sub)">${fmtD(today)}</span></div>
    ${plannedToday.map((c) => { const e = log.find((x) => x.d === today && x.t === c.t && x.s === c.s); return `<div style="display:flex;align-items:center;gap:8px;padding:10px 0;border-top:1px solid var(--n-line)"><div style="flex:1;min-width:0;font-size:14px"><b>${E(subName(c.s))}</b><div style="font-size:11px;color:var(--n-sub)">${/^\d/.test(c.t) ? E(c.t) : "Extra class"}</div></div>
      <button onclick="campusLogMark('${today}','${c.t}','${c.s}',1)" style="border:0;border-radius:10px;padding:8px 12px;font-weight:700;background:${e && e.p ? "#16a34a" : "var(--n-grn-bg)"};color:${e && e.p ? "#fff" : "var(--n-grn-fg)"}">Present</button>
      <button onclick="campusLogMark('${today}','${c.t}','${c.s}',0)" style="border:0;border-radius:10px;padding:8px 12px;font-weight:700;background:${e && !e.p ? "#be123c" : "var(--n-red-bg)"};color:${e && !e.p ? "#fff" : "var(--n-red-fg)"}">Absent</button></div>`; }).join("") || (isHoliday(d, today) ? "" : `<div style="font-size:13px;color:var(--n-sub);margin-top:8px">No classes in your timetable for today.</div>`)}
    ${holidayButton(d, today)}
    <div style="margin-top:12px;${isHoliday(d, today) ? "display:none" : ""}"><div style="font-size:12px;color:var(--n-sub);margin-bottom:6px">Add an extra class</div>${subChips("xs")}<button class="btn-gold" style="padding:10px 16px;margin-top:10px" onclick="campusLogExtra('${today}','xs')">Add as class</button></div></div>`;
  const dated = sortLog(log.filter((e) => !recAbsent || !e.p)), shown = recAll ? dated : dated.slice(0, 8), undated = has.reduce((n, s) => n + Math.max(0, a[s.id].t - log.filter((e) => e.s === s.id).length), 0);
  const filt = (on, l, f) => `<button onclick="campusRec('${f}')" style="border:0;border-radius:99px;padding:5px 12px;font:inherit;font-size:12px;font-weight:700;cursor:pointer;${on ? "background:var(--n-ind-fg);color:var(--n-card)" : "background:var(--n-ind-bg);color:var(--n-ind-fg)"}">${l}</button>`;
  const records = `<div style="${card}"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>Attendance record</b><div style="display:flex;gap:6px">${filt(!recAbsent, "All", "all")}${filt(recAbsent, "Absent only", "absent")}</div></div>
    <div style="font-size:12px;color:var(--n-sub);margin:4px 0 6px">Every day you were present or absent. Tap a row to switch it.</div>
    ${shown.map(recRow).join("") || `<div style="font-size:13px;color:var(--n-sub);padding:10px 0">${recAbsent ? "No absences recorded." : "No dated records yet. Mark today's classes above to start your record."}</div>`}
    ${dated.length > 8 ? `<button onclick="campusRec('${recAll ? "less" : "more"}')" style="width:100%;border:0;background:none;color:var(--n-ind-fg);font:inherit;font-weight:700;padding:10px 0 0;cursor:pointer">${recAll ? "Show fewer" : `Show all ${dated.length}`}</button>` : ""}
    ${undated ? `<div style="font-size:11px;color:var(--n-sub);margin-top:8px">${undated} class${undated > 1 ? "es" : ""} came from totals typed in by hand, so their dates are unknown.</div>` : ""}</div>`;
  const est = log.some((e) => e.est) ? `<div style="${card};background:var(--n-amb-bg);border-color:var(--n-amb-bg2);font-size:13px">Some totals were <b>estimated from your timetable</b> and assume you attended every class. Switch any day in the record below.</div>` : "";
  const estBtn = !d.estimated && Object.values(d.tt || {}).some((l) => l.length) ? `<details style="${card}"><summary style="cursor:pointer;font-weight:700">Estimate classes held so far</summary><div style="font-size:12px;color:var(--n-sub);margin:8px 0">Enter the date your semester began and the app counts classes from your timetable.</div>
    <input id="cp-start" type="date" value="${E(d.semStart || "")}" style="${inp}"><button class="btn-gold" style="margin-top:10px;padding:9px 16px" onclick="campusEstimate()">Estimate classes held</button></details>` : "";
  const sem = semesterStats(d, C);
  const cards = S.map((s) => { const r = a[s.id] || { p: 0, t: 0 }, pc = r.t ? Math.round((r.p / r.t) * 100) : null, need = r.t && pc < CP ? Math.ceil((C * r.t - r.p) / (1 - C)) : 0, spare = r.t && pc >= CP ? Math.floor(r.p / C - r.t) : 0;
    const sl = sortLog(log.filter((e) => e.s === s.id)), dots = sl.slice(0, 12).reverse().map((e) => `<span title="${fmtD(e.d)}" style="width:10px;height:10px;border-radius:50%;background:${e.p ? "#10b981" : "#f43f5e"};display:inline-block"></span>`).join("");
    const x = sem && sem[s.id];
    const note = need ? `Attend the next ${need} classes to reach ${CP}%` : x ? "" : !r.t ? "No classes marked yet" : `You can miss ${spare} more and stay at ${CP}%`;
    const plan = x ? `<div style="font-size:12px;color:var(--n-sub);margin-top:4px">Semester: ${x.total} classes, ${x.done} held · <b style="color:${x.spare < 0 ? "var(--n-red-fg)" : "var(--n-grn-fg)"}">${x.spare < 0 ? `${-x.spare} more absences than allowed` : `can miss ${x.spare} more`}</b></div>` : "";
    return `<div style="${card}"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b>${s.icon || "📘"} ${E(s.name)}</b><b style="font-size:17px;color:${pc === null ? "var(--n-sub)" : pc >= CP ? "var(--n-grn-fg)" : "var(--n-red-fg)"}">${pc === null ? "–" : pc + "%"}</b></div>
      <div style="position:relative;height:8px;background:var(--n-line);border-radius:9px;margin:10px 0 6px"><div style="height:8px;width:${pc || 0}%;background:${pc === null || pc >= CP ? "#10b981" : "#f43f5e"};border-radius:9px"></div><div style="position:absolute;top:-3px;left:${CP}%;width:2px;height:14px;background:var(--n-text)"></div></div>
      <div style="font-size:12px;color:var(--n-sub)">${r.p}/${r.t} classes marked${note ? " · " + note : ""}</div>${plan}
      ${dots ? `<div style="display:flex;gap:4px;align-items:center;margin-top:8px"><span style="font-size:11px;color:var(--n-sub);margin-right:4px">Last ${Math.min(12, sl.length)}</span>${dots}</div>` : ""}
      <details style="margin-top:10px"><summary style="cursor:pointer;font-size:12px;font-weight:700;color:var(--n-ind-fg)">Class records (${sl.length}) and edit totals</summary>
        ${sl.slice(0, 20).map(recRow).join("") || `<div style="font-size:12px;color:var(--n-sub);padding:8px 0">No dated records yet.</div>`}
        <button onclick="campusResetSub('${s.id}')" style="margin-top:10px;border:0;background:var(--n-red-bg);color:var(--n-red-fg);border-radius:10px;padding:8px 12px;font:inherit;font-size:12px;font-weight:700;cursor:pointer">Delete this subject's attendance</button>
        <div style="display:flex;gap:6px;align-items:center;margin-top:10px;font-size:12px"><span>Attended</span><input id="cp-ap-${s.id}" type="number" min="0" value="${r.p}" style="width:64px;padding:6px;border-radius:8px;border:1px solid var(--n-line);background:transparent;color:inherit"><span>of</span><input id="cp-at-${s.id}" type="number" min="0" value="${r.t}" style="width:64px;padding:6px;border-radius:8px;border:1px solid var(--n-line);background:transparent;color:inherit"><button class="btn-ghost" style="padding:6px 10px" onclick="campusSetAtt('${s.id}')">Save</button></div></details></div>`; }).join("");
  const heading = (h) => `<div style="font-weight:700;margin:14px 2px 8px">${h}</div>`;
  // Today first, then where each subject stands, then planning, then the past.
  return toggle + hero + todayCard
    + heading("By subject") + (cards || "<p>No subjects found.</p>")
    + heading("Plan your semester") + estimateCard(d, C, CP) + holidayCard(d)
    + heading("History") + estBtn + est + records
    + backupLine() + `<div style="${card};border-color:var(--n-red-bg2)"><b style="color:var(--n-red-fg)">Delete attendance data</b><div style="font-size:12px;color:var(--n-sub);margin:4px 0 10px">Removes every total, dated record and calendar entry, here and in your cloud backup. You can also delete a single day with the bin icon, or one subject inside its card.</div>
    <button onclick="campusResetAtt()" style="border:0;background:#be123c;color:#fff;border-radius:12px;padding:10px 16px;font:inherit;font-weight:700;cursor:pointer">Delete all attendance data</button></div>`;
}

function fileArea(x) {
  const u = up[x.id];
  if (u) return `<div style="margin:10px 0 0 28px;font-size:12px"><b>Uploading ${E(u.name)}… ${u.pct}%</b><div style="height:6px;background:var(--n-ind-bg2);border-radius:9px;margin-top:6px"><div style="height:6px;width:${u.pct}%;background:#4f46e5;border-radius:9px"></div></div></div>`;
  if (x.file) return `<div style="margin:10px 0 0 28px;background:var(--n-ind-bg);border:1px solid var(--n-ind-bg2);border-radius:14px;padding:10px"><div style="font-size:13px"><b>📎 ${E(x.file.name)}</b> <span style="opacity:.74">· ${MB(x.file.size)}</span></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><button class="btn-gold" style="padding:7px 12px;font-size:12px" onclick="campusShare('${x.id}')">Share link</button><button class="btn-ghost" style="padding:7px 12px;font-size:12px" onclick="campusCopy('${x.id}')">Copy link</button>
    <a class="btn-ghost" style="padding:7px 12px;font-size:12px;text-decoration:none" href="${E(x.file.url)}" target="_blank" rel="noopener">Open</a><button class="btn-ghost" style="padding:7px 12px;font-size:12px" onclick="campusRemoveFile('${x.id}')">Remove</button></div>
    <div style="font-size:11px;opacity:.74;margin-top:6px">Anyone with this link can view the file. Remove it when you no longer need to share it.</div></div>`;
  return `<label style="display:inline-block;margin:10px 0 0 28px;font-size:12px;font-weight:600;color:var(--n-ind-fg);background:var(--n-ind-bg);border-radius:10px;padding:7px 12px;cursor:pointer">📎 Attach document<input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,image/*" style="display:none" onchange="campusUpload('${x.id}',this)"></label>`;
}
function tasks(d) {
  const t = (d.tasks || []).slice().sort((x, y) => (x.done - y.done) || String(x.due).localeCompare(String(y.due)));
  const opts = subs().map((s) => `<option value="${E(s.name)}">${E(s.name)}</option>`).join("");
  const today = isoOf(new Date());
  return `<div style="${card}"><b>Add assignment or test</b>
    <input id="cp-title" placeholder="e.g. Moot memorial draft" style="${inp}"><div style="font-size:12px;color:var(--n-sub);margin:10px 0 6px">Subject</div>${subChips("ts", true)}
    <input id="cp-due" type="date" style="${inp}"><button class="btn-gold" style="margin-top:10px;padding:9px 16px" onclick="campusAddTask()">Add</button></div>` +
    (t.map((x) => `<div style="${card};${x.done ? "opacity:.74" : ""}"><div style="display:flex;gap:10px;align-items:flex-start">
      <input type="checkbox" ${x.done ? "checked" : ""} onchange="campusToggleTask('${x.id}')" style="margin-top:4px">
      <div style="flex:1"><b style="${x.done ? "text-decoration:line-through" : ""}">${E(x.title)}</b>
      <div style="font-size:12px;opacity:.78">${E(x.sub)} · ${x.due ? (x.due < today && !x.done ? "<span style='color:var(--n-red-fg)'>Overdue " : "<span>Due ") + E(x.due) + "</span>" : "No date"}</div></div>
      <button class="btn-ghost" style="padding:4px 9px" onclick="campusDelTask('${x.id}')">✕</button></div>${fileArea(x)}</div>`).join("") || "<p style='opacity:.7'>Nothing pending. Add your first assignment above.</p>");
}
function grades(d) {
  const g = d.grades || {};
  let pts = 0, cr = 0;
  const rows = subs().map((s) => {
    const c = Number(s.credits) || 4, v = g[s.id];
    if (v && GP[v] !== undefined) { pts += GP[v] * c; cr += c; }
    return `<div style="${card};display:flex;justify-content:space-between;align-items:center;gap:8px"><div><b>${E(s.name)}</b><div style="font-size:12px;opacity:.78">${c} credits</div></div>
      <select onchange="campusGrade('${s.id}',this.value)" style="padding:8px;border-radius:10px;border:1px solid var(--n-line);background:transparent;color:inherit">
      <option value="">Grade</option>${Object.keys(GP).map((k) => `<option ${v === k ? "selected" : ""}>${k}</option>`).join("")}</select></div>`;
  }).join("");
  const pl = plan(), sg = cr ? pts / cr : 0;
  return `<div style="${card};background:linear-gradient(135deg,var(--n-amb-fg),#f59e0b);color:#fff;border:0"><div style="font-size:12px;opacity:.85">SGPA this semester</div>
    <div style="font-size:42px;font-weight:800">${cr ? sg.toFixed(2) : "—"}</div>
    <div style="position:relative;height:9px;background:rgba(255,255,255,.3);border-radius:9px;margin:8px 0"><div style="height:9px;width:${sg * 10}%;background:#fff;border-radius:9px"></div>${pl.tg ? `<div style="position:absolute;top:-3px;left:${pl.tg * 10}%;width:3px;height:15px;background:var(--n-text);border-radius:2px"></div>` : ""}</div>
    <div style="font-size:13px">${pl.tg ? `Target ${pl.tg}. ${E(pl.sg ? pl.sg.text : "")}` : "Set a target SGPA in Goals to see the grades you need."}</div>
    <div style="font-size:12px;opacity:.85;margin-top:6px">${cr} of ${subs().reduce((n, s) => n + (Number(s.credits) || 4), 0)} credits graded</div></div>
    <div style="font-size:11px;opacity:.74;margin:0 2px 10px">Uses a 10-point scale (O=10, A+=9, A=8, B+=7, B=6, C=5, P=4, F=0). Check your university's grade table.</div>${cpiSection(d)}<div style="font-weight:700;margin:6px 2px 8px">This semester's grades</div>${rows}`;
}
function ttGrid(d) {
  const tt = d.tt || {}, times = [...new Set(DAYS.flatMap((x) => (tt[x] || []).map((c) => c.time)))].sort(), total = DAYS.reduce((n, x) => n + (tt[x] || []).length, 0);
  if (!total) return `<div style="${card};text-align:center;padding:22px"><div style="font-size:34px">🗓️</div><b>No timetable yet</b><div style="font-size:13px;opacity:.78;margin-top:4px">Upload your timetable above, or add classes by hand below.</div></div>`;
  const colour = (name) => { const s = subs().find((x) => x.name === name); return (s && s.color) || "#6366f1"; };
  const days = DAYS.filter((x) => (tt[x] || []).length || ["Mon", "Tue", "Wed", "Thu", "Fri"].includes(x));
  const cell = (day, t) => (tt[day] || []).filter((c) => c.time === t).map((c) => `<div style="background:${colour(c.sub)}22;border-left:3px solid ${colour(c.sub)};border-radius:8px;padding:5px 6px;font-size:11px;line-height:1.25"><b>${E(c.sub)}</b>${c.room ? `<div style="opacity:.74">${E(c.room)}</div>` : ""}</div>`).join("");
  return `<div style="${card};padding:10px"><div style="display:flex;justify-content:space-between;align-items:center;padding:4px 6px 8px"><b>Your week</b><span style="font-size:12px;opacity:.78">${total} classes a week</span></div>
    <div style="overflow-x:auto"><table style="border-collapse:separate;border-spacing:4px;min-width:${70 + days.length * 92}px;width:100%;table-layout:fixed"><thead><tr><th style="width:52px"></th>${days.map((x) => `<th style="font-size:12px;padding:6px 0;border-radius:8px;${x === ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date().getDay()] ? "background:#4f46e5;color:#fff" : "background:var(--n-soft)"}">${x}</th>`).join("")}</tr></thead>
    <tbody>${times.map((t) => `<tr><td style="font-size:11px;font-weight:700;color:var(--n-ind-fg);vertical-align:top;padding-top:6px">${E(t)}</td>${days.map((x) => `<td style="vertical-align:top">${cell(x, t)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`;
}
function timetable(d) {
  const tt = d.tt || {};
  const photo = d.ttimg ? `<div style="${card}"><b>📷 Your timetable photo</b><img src="${d.ttimg}" style="width:100%;border-radius:10px;margin:8px 0" alt="Timetable"><button class="btn-ghost" style="padding:6px 12px" onclick="campusDelPhoto()">Remove photo</button></div>` : "";
  const opts = subs().map((s) => `<option value="${E(s.name)}">${E(s.name)}</option>`).join("");
  return ttGrid(d) + ttChangeCard(d) + photo + `<div style="${card}"><b>Add a class</b><div style="font-size:12px;color:var(--n-sub);margin:10px 0 6px">Day</div>${chipsRow("td", DAYS.map((x) => ({ v: x, l: x })))}
    <input id="cp-time" type="time" style="${inp}"><div style="font-size:12px;color:var(--n-sub);margin:10px 0 6px">Subject</div>${subChips("tt", true)}<input id="cp-room" placeholder="Room (optional)" style="${inp}">
    <button class="btn-gold" style="margin-top:10px;padding:9px 16px" onclick="campusAddClass()">Add</button></div>` +
    `<div style="font-weight:700;margin:6px 2px 8px">Edit classes</div>` + DAYS.map((day) => {
      const l = (tt[day] || []).slice().sort((a, b) => a.time.localeCompare(b.time));
      return `<div style="${card}"><b>${day}</b>${l.map((c, i) => `<div style="display:flex;justify-content:space-between;gap:8px;margin-top:8px;font-size:13px">
        <span><b>${E(c.time)}</b> · ${E(c.sub)}${c.room ? " · " + E(c.room) : ""}</span><a href="#" onclick="campusDelClass('${day}',${i});return false" style="color:var(--n-red-fg)">remove</a></div>`).join("") || "<div style='font-size:12px;opacity:.74;margin-top:6px'>No classes</div>"}</div>`;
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
    else if (n > M.last && w !== null && rc) { run += w * M.avgCr; rc += M.avgCr; proj.push([x(n), y(run / rc)]); bars.push(`<rect x="${x(n) - bw * 0.3}" y="${y(w)}" width="${bw * 0.6}" height="${H - B - y(w)}" rx="5" style="fill:var(--n-ind-bg2)" stroke="#a5b4fc" stroke-dasharray="3 3"/>`); } }
  const path = (a) => a.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto">${[6, 8, 10].map((v) => `<line x1="${L}" x2="${W - 4}" y1="${y(v)}" y2="${y(v)}" style="stroke:var(--n-line)"/><text x="2" y="${y(v) + 3}" font-size="9" fill="#94a3b8">${v}</text>`).join("")}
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
    return `<div style="display:grid;grid-template-columns:48px 1fr 1fr;gap:8px;align-items:center;margin-top:8px"><b style="font-size:13px">Sem ${RO[n]}</b>${live ? `<span style="grid-column:2 / 4;font-size:12px;opacity:.78">Calculated from your grades below (${live.sgpa.toFixed(2)})</span>`
      : `<input id="cp-h-s-${n}" type="number" step="0.01" min="0" max="10" value="${E(h.sgpa || "")}" placeholder="SGPA" style="${inp};margin:0"><input id="cp-h-c-${n}" type="number" min="0" value="${E(h.credits || "")}" placeholder="Credits (24)" style="${inp};margin:0">`}</div>`; }).join("");
  return `<div style="${card};background:linear-gradient(135deg,#312e81,#4f46e5 60%,#7c3aed);color:#fff;border:0">
      <div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div style="font-size:12px;opacity:.8">Cumulative CPI</div><div style="font-size:44px;font-weight:800;line-height:1.1">${M.cpi === null ? "—" : M.cpi.toFixed(2)}</div></div>
        <div style="text-align:right"><div style="font-size:12px;opacity:.8">Goal CPI</div><div style="font-size:26px;font-weight:800">${M.goal || "—"}</div>${gap !== null ? `<span style="font-size:11px;background:rgba(255,255,255,.2);border-radius:99px;padding:3px 10px">${gap <= 0 ? "Goal reached" : gap.toFixed(2) + " to go"}</span>` : ""}</div></div>
      <div style="position:relative;height:9px;background:rgba(255,255,255,.25);border-radius:9px;margin:14px 0 8px"><div style="height:9px;width:${(M.cpi || 0) * 10}%;background:#fff;border-radius:9px"></div>${M.goal ? `<div style="position:absolute;top:-4px;left:${M.goal * 10}%;width:3px;height:17px;background:#34d399;border-radius:2px"></div>` : ""}</div>
      <div style="font-size:13px">${verdict}</div>
      <div style="display:flex;gap:8px;margin-top:12px"><input id="cp-gcpi" type="number" step="0.1" min="0" max="10" value="${E(d.goalCpi || "")}" placeholder="Goal CPI e.g. 8.5" style="${inp};margin:0;background:rgba(255,255,255,.15);color:#fff;border-color:rgba(255,255,255,.35)"><button class="btn-gold" style="padding:0 16px;margin:0;background:#fff!important;color:#312e81!important;box-shadow:none!important" onclick="campusSaveGoalCpi()">Save</button></div></div>
    <div style="${card}"><div style="display:flex;justify-content:space-between;align-items:center"><b>Your SGPA and CPI trend</b><span style="font-size:11px;opacity:.74">${M.rows.length} of ${TOTAL} semesters</span></div>
      <div id="cp-chart" style="margin-top:8px">${chart(M, M.fut > 0 && M.rows.length ? w : null)}</div>
      <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:11px;opacity:.92;margin-top:6px"><span>▇ SGPA</span><span style="color:var(--n-amb-fg)">━ CPI</span><span style="color:var(--n-grn-fg)">┅ Goal</span><span>▢ Projected</span></div></div>
    ${M.rows.length && M.fut > 0 ? `<div style="${card}"><b>What if I score…</b><div style="font-size:12px;opacity:.78">Drag to see your CPI when you score this SGPA in each of the next ${M.fut} semesters.</div>
      <input id="cp-wi" type="range" min="5" max="10" step="0.1" value="${w.toFixed(1)}" oninput="campusWhatIf(this.value)" style="width:100%;margin:12px 0">
      <div id="cp-wi-out" style="font-size:14px">Every semester <b>${w.toFixed(1)}</b> → final CPI <b style="color:var(--n-ind-fg);font-size:20px">${outcome(w)}</b></div>
      <div style="font-size:12px;opacity:.78;margin-top:6px">At your latest SGPA (${M.latest.toFixed(2)}) you would finish on <b>${M.pace.toFixed(2)}</b>. Best possible: <b>${M.best.toFixed(2)}</b>.</div></div>` : ""}
    <details style="${card}" ${M.rows.length ? "" : "open"}><summary style="cursor:pointer;font-weight:700">Past semesters</summary><div style="font-size:12px;opacity:.78;margin-top:6px">Enter the SGPA from each marksheet. Credits default to 24.</div>${histRows}
      <button class="btn-gold" style="margin-top:12px;padding:9px 16px" onclick="campusSaveHist()">Save semesters</button></details>`;
}
function plan() {
  const d = load(), S = subs(), prog = (window.state && window.state.progress) || {};
  let total = 0, done = 0; S.forEach((s) => (s.units || []).forEach((u) => (u.topics || []).forEach((_, i) => { total++; if (prog[`${s.id}-${u.id}-${i}`]) done++; })));
  const left = total - done, end = d.semEnd ? new Date(d.semEnd + "T00:00:00") : null;
  const weeks = end ? Math.max(1, Math.ceil((end - new Date(new Date().toDateString())) / 6048e5)) : null;
  const att = Object.values(d.att || {}).reduce((n, r) => ({ p: n.p + r.p, t: n.t + r.t }), { p: 0, t: 0 });
  const cpw = Object.values(d.tt || {}).reduce((n, l) => n + l.length, 0), pct = att.t ? Math.round((att.p / att.t) * 100) : null;
  const CP = crit(d), C = CP / 100, need = att.t && att.p / att.t < C ? Math.ceil((C * att.t - att.p) / (1 - C)) : 0, spare = att.t && !need ? Math.floor(att.p / C - att.t) : 0;
  let pts = 0, cr = 0, all = 0; S.forEach((s) => { const k = Number(s.credits) || 4; all += k; const g = (d.grades || {})[s.id]; if (g && GP[g] !== undefined) { pts += GP[g] * k; cr += k; } });
  const tg = Number(d.targetSgpa) || 0, rem = all - cr; let sg = null;
  if (tg && rem > 0) { const avg = (tg * all - pts) / rem; const gr = GRADES.find(([, v]) => v >= avg); sg = avg > 10 ? { text: `Target ${tg} is above the maximum for the remaining subjects` } : avg <= 4 ? { text: `You only need passing grades (P or better) to reach ${tg}` } : { text: `Aim for ${gr ? gr[0] : "O"} or better in the remaining subjects (average ${avg.toFixed(1)} points)` }; }
  else if (tg) sg = { text: `Your SGPA is ${(pts / cr).toFixed(2)} against a target of ${tg}` };
  const M = cpiModel(d);
  return { attSubs: S.filter((x) => (d.att || {})[x.id] && d.att[x.id].t > 0).length, subsTotal: S.length, crit: CP, cpi: M.cpi === null ? null : M.cpi.toFixed(2), goalCpi: M.goal, needAvg: M.need, futSem: M.fut, bestCpi: M.best, total, done, left, pctDone: total ? Math.round((done / total) * 100) : 0, weeks, perWeek: weeks && left ? Math.ceil(left / weeks) : null, end: d.semEnd,
    pct, need, spare, cpw, weeksNeeded: need && cpw ? Math.ceil(need / cpw) : null, sg, tg, sgpa: cr ? (pts / cr).toFixed(2) : null };
}
// Timetables are grids with codes and several classes side by side, which on-device OCR can't follow,
// so photos and PDFs are read by AI on the server.
async function aiTimetable(file) {
  const user = AppStateShared.currentUser;
  if (!user) throw new Error("Sign in first to read your timetable with AI. You can still add classes by hand.");
  let blob = file;
  if (/^image\//.test(file.type)) {
    const bmp = await createImageBitmap(file), k = Math.min(1, 2200 / Math.max(bmp.width, bmp.height)), cv = document.createElement("canvas");
    cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k); cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height);
    blob = await new Promise((r) => cv.toBlob(r, "image/jpeg", 0.85));
  }
  if (blob.size > 3 * 1024 * 1024) throw new Error("That file is too large. Use one under 3 MB.");
  const data = await new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(String(f.result).split(",")[1]); f.onerror = () => no(f.error); f.readAsDataURL(blob); });
  const res = await fetch(`${API_BASE}/groq-proxy`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${await user.getIdToken()}` },
    body: JSON.stringify({ timetable: { mime: blob.type || "application/pdf", data, subjects: subs().map((s) => s.name) } }) });
  const out = await res.json().catch(() => ({}));
  if (!res.ok || !out.groups) throw new Error(typeof out.error === "string" ? out.error : "Could not read the timetable. Try again.");
  if (!out.groups.length) throw new Error("No classes were found in that file.");
  return out.groups;
}
// Rows of the chosen class: those in this semester's subjects can be added, the rest are named.
function pickGroup(g) {
  const rows = [], other = new Set();
  g.rows.forEach((r) => { const s = subs().find((x) => x.name === r.app); if (s) rows.push({ day: r.day, time: r.time, subId: s.id, room: r.room, ok: true }); else other.add(r.subject); });
  return { kind: "timetable", rows, other: [...other], group: g.name };
}
const scanBox = (kind) => `<div style="${card};background:linear-gradient(135deg,var(--n-ind-bg),#fff)"><b>${kind === "timetable" ? "📥 Add your timetable" : "📥 Import attendance"}</b>
  <div style="font-size:12px;opacity:.78;margin:4px 0 10px">Upload a ${kind === "timetable" ? "photo, PDF or Excel sheet of your timetable" : "photo, PDF or Excel sheet of your attendance"}. ${kind === "timetable" ? "Photos and PDFs are sent to Google's Gemini AI to be read, so you need to be signed in. A photo is also kept here for reference." : "It is read on this phone and not uploaded."} Check the result before adding it.</div>
  <label class="btn-gold" style="display:inline-block;padding:10px 18px;cursor:pointer">Choose photo, PDF or Excel<input type="file" accept="image/*,.pdf,.xlsx,.xls,.csv" style="display:none" onchange="campusScan('${kind}',this)"></label></div>`;
function scanPanel() {
  if (!scan) return "";
  if (scan.busy) return `<div style="${card}"><b>Reading your file…</b><div id="cp-scan-status" style="font-size:13px;margin-top:6px">${E(scan.msg)}</div></div>`;
  if (scan.err) return `<div style="${card};border-color:var(--n-red-bg2)"><b style="color:var(--n-red-fg)">Could not read the file</b><div style="font-size:13px;margin-top:6px">${E(scan.err)}</div><button class="btn-ghost" style="margin-top:8px;padding:6px 12px" onclick="campusScanDiscard()">Close</button></div>`;
  if (scan.groups) return `<div style="${card}"><b>Which class is yours?</b><div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">${scan.groups.map((g, i) => `<button class="btn-ghost" style="padding:10px 12px;text-align:left" onclick="campusScanPick(${i})">${E(g.name)}</button>`).join("")}<button class="btn-ghost" style="padding:8px 12px" onclick="campusScanDiscard()">Cancel</button></div></div>`;
  const opts = (sel) => subs().map((s) => `<option value="${s.id}" ${s.id === sel ? "selected" : ""}>${E(s.name)}</option>`).join("");
  const rows = scan.rows.map((r, i) => scan.kind === "timetable"
    ? `<div style="display:grid;grid-template-columns:auto 1fr 1fr;gap:6px;margin-top:8px;align-items:center"><input type="checkbox" id="cp-sk-${i}" ${r.ok ? "checked" : ""}>
        <select id="cp-sd-${i}" style="${inp};margin:0"><option value="">Day</option>${DAYS.map((x) => `<option ${x === r.day ? "selected" : ""}>${x}</option>`).join("")}</select>
        <input id="cp-st-${i}" type="time" value="${E(r.time)}" style="${inp};margin:0"><span></span><select id="cp-ss-${i}" style="${inp};margin:0;grid-column:2 / 4">${opts(r.subId)}</select></div>`
    : `<div style="display:grid;grid-template-columns:auto 1fr 1fr;gap:6px;margin-top:8px;align-items:center"><input type="checkbox" id="cp-sk-${i}" checked>
        <select id="cp-ss-${i}" style="${inp};margin:0;grid-column:2 / 4">${opts(r.subId)}</select><span></span>
        <input id="cp-sp-${i}" type="number" min="0" value="${r.p}" style="${inp};margin:0" aria-label="Attended"><input id="cp-sq-${i}" type="number" min="0" value="${r.t}" style="${inp};margin:0" aria-label="Total"></div>`).join("");
  return `<div style="${card};border-color:#93c5fd"><b>${scan.rows.length ? `Found ${scan.rows.length} ${scan.kind === "timetable" ? (scan.rows.length > 1 ? "classes" : "class") : (scan.rows.length > 1 ? "subjects" : "subject")}. Check and fix before adding.` : "Nothing recognisable found."}</b>
    ${scan.other && scan.other.length ? `<div style="font-size:12px;margin-top:6px">From ${E(scan.group)}, not in your current semester's subjects: ${E(scan.other.join(", "))}. If this is your class, switch semester and upload again.</div>` : ""}
    ${scan.kind === "attendance" && scan.rows.length ? `<div style="font-size:12px;opacity:.78">Left box: classes attended. Right box: classes held.</div>` : ""}${rows}
    ${scan.kind === "timetable" && scan.rows.length && Object.values(load().tt || {}).some((l) => l.length) ? `<label style="display:flex;gap:8px;align-items:center;font-size:13px;margin-top:10px"><input type="checkbox" ${ttReplace ? "checked" : ""} onchange="campusTtReplace(this.checked)"> Replace my current timetable</label>` : ""}
    <div style="margin-top:10px;display:flex;gap:8px">${scan.rows.length ? `<button class="btn-gold" style="padding:8px 16px" onclick="campusScanApply()">Add selected</button>` : ""}<button class="btn-ghost" style="padding:8px 14px" onclick="campusScanDiscard()">Discard</button></div>
    <details style="margin-top:10px"><summary style="font-size:12px;opacity:.78">What the scanner read</summary><pre style="white-space:pre-wrap;font-size:11px">${E(scan.raw)}</pre></details></div>`;
}
function goals(d) {
  const p = plan();
  const line = (icon, t) => `<div style="display:flex;gap:10px;padding:10px 0;border-top:1px solid var(--n-line);font-size:14px"><span>${icon}</span><span>${t}</span></div>`;
  return `<div style="${card}"><b>Set your goals</b><label style="display:block;font-size:12px;margin-top:10px">Semester end or exam start date</label><input id="cp-end" type="date" value="${E(d.semEnd || "")}" style="${inp}">
    <label style="display:block;font-size:12px;margin-top:10px">Semester start date</label><input id="cp-ss" type="date" value="${E(d.semStart || "")}" style="${inp}">
    <label style="display:block;font-size:12px;margin-top:10px">Target SGPA (out of 10)</label><input id="cp-tg" type="number" step="0.1" min="0" max="10" value="${E(d.targetSgpa || "")}" style="${inp}">
    <button class="btn-gold" style="margin-top:12px;padding:9px 16px" onclick="campusSaveGoals()">Save goals</button></div>
    <div style="${card}"><b>Your weekly targets</b>${plan_lines(p, line)}</div>`;
}
function plan_lines(p, line) {
  return line("📖", p.total ? (p.perWeek ? `Cover about <b>${p.perWeek} topics a week</b> to finish the syllabus by ${E(p.end)}. ${p.pctDone}% done, ${p.left} topics left.` : `${p.pctDone}% of the syllabus is done (${p.left} topics left). Set your semester end date to get a weekly target.`) : "Open the Syllabus section and tick topics as you finish them.")
    + line("🙋", p.pct === null ? "Add your attendance to get a target." : p.need ? `Attendance is ${p.pct}%. <b>Attend your next ${p.need} classes</b>${p.weeksNeeded ? ` (about ${p.weeksNeeded} week${p.weeksNeeded > 1 ? "s" : ""} of classes)` : ""} to reach ${p.crit}%.` : `Attendance is ${p.pct}%. You can miss up to <b>${p.spare}</b> more classes and stay at ${p.crit}%.`)
    + line("🎯", p.sg ? p.sg.text : "Set a target SGPA to see the grades you need.")
    + (p.cpi ? line("📈", !p.goalCpi ? `Your CPI is ${p.cpi}. Set a goal CPI in the SGPA & CPI tab.` : Number(p.cpi) >= p.goalCpi ? `CPI ${p.cpi} meets your goal of ${p.goalCpi}.` : p.futSem === 0 ? `CPI ${p.cpi} is below your goal of ${p.goalCpi}.` : p.needAvg > 10 ? `Your goal CPI of ${p.goalCpi} is out of reach. The best possible is ${p.bestCpi.toFixed(2)}.` : `CPI ${p.cpi} → goal ${p.goalCpi}. Score an average SGPA of <b>${p.needAvg.toFixed(2)}</b> in the next ${p.futSem} semesters.`) : "");
}
function renderCampus() {
  try { return renderCampusInner(); } catch (e) {
    return `<div style="${card}"><b>This section hit a problem</b><div style="font-size:13px;color:var(--n-sub);margin:6px 0 10px">Your saved data may be damaged. You can try again, or clear it and start fresh.</div>
      <button class="btn-gold" style="padding:9px 16px" onclick="campusReset()">Clear saved data</button></div>`; }
}
// Asked once: after Save or Not now it never appears again. Dates stay editable on the Attendance page.
function askSemester() {
  const wanted = () => { const d = load(); return !d.semStart && !d.semAsked && ["attendance", "timetable"].includes(window.state?.view) && !document.getElementById("cp-sem-pop"); };
  if (!wanted()) return;
  setTimeout(() => {
    if (!wanted()) return;
    document.body.insertAdjacentHTML("beforeend", `<div id="cp-sem-pop" role="dialog" aria-modal="true" aria-label="Semester dates" style="position:fixed;inset:0;z-index:10000;background:rgba(15,23,42,.55);display:grid;place-items:center;padding:20px">
      <div style="background:var(--n-card);color:var(--n-text);border-radius:22px;padding:20px;width:min(360px,100%)"><b style="font-size:18px">When did your semester start?</b>
        <div style="font-size:13px;color:var(--n-sub);margin:6px 0 12px">Used to count your classes and attendance. You are asked only once.</div>
        <label style="font-size:12px">Semester starts<input id="cp-pop-s" type="date" style="${inp}"></label>
        <label style="font-size:12px">Semester ends (optional)<input id="cp-pop-e" type="date" style="${inp}"></label>
        <div id="cp-pop-err" style="font-size:12px;color:var(--n-red-fg);margin-top:8px"></div>
        <div style="display:flex;gap:8px;margin-top:12px"><button class="btn-gold" style="padding:10px 18px" onclick="campusSemPop(true)">Save</button><button class="btn-ghost" style="padding:10px 18px" onclick="campusSemPop(false)">Not now</button></div></div></div>`);
  }, 400);
}
function renderCampusInner() {
  askSemester();
  const d = load(), CURN = { nfsu1: "I", nfsu: "II", nfsu3: "III", nfsu4: "IV", nfsu5: "V", nfsu6: "VI", nfsu7: "VII", nfsu8: "VIII", nfsu9: "IX", nfsu10: "X" }[localStorage.getItem("activeCourse")] || "";
  const tabs = [["attendance", "✅", "Attendance"], ["tasks", "📝", "Assignments"], ["grades", "📈", "SGPA & CPI"], ["timetable", "🗓️", "Timetable"], ["goals", "🎯", "Goals"]];
  const body = ((tab === "attendance" || tab === "timetable") ? (scan && scan.kind === tab ? scanPanel() : (tab === "attendance" ? "" : scanBox(tab))) : "") + { attendance, tasks, grades, timetable, goals }[tab](d)
    + (tab === "attendance" && attView === "overview" ? (scan && scan.kind === "attendance" ? "" : `<details style="${card}"><summary style="cursor:pointer;font-weight:700">Import attendance from a photo, PDF or Excel</summary><div style="margin-top:10px">${scanBox("attendance")}</div></details>`) : "");
  setTimeout(() => { const h = document.querySelector(".header"); if (h) document.documentElement.style.setProperty("--hdr-h", h.offsetHeight + "px"); }, 0);
  const pg = PAGE[tab] || PAGE.attendance;
  return `<div class="fade-in"><div style="margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px"><span style="width:42px;height:42px;border-radius:14px;display:grid;place-items:center;font-size:21px;background:var(--n-ind-bg2)">${pg[0]}</span><div style="min-width:0"><div style="font-size:23px;font-weight:800;line-height:1.1">${pg[1]}</div><div style="font-size:12px;color:var(--n-sub);margin-top:3px">${CURN ? "Semester " + CURN + " · " : ""}${pg[2]}</div></div></div></div>${body}</div>`;
}
const backupLine = () => `<div style="font-size:12px;color:var(--n-sub);margin:0 4px 10px">☁️ ${E(backupStatus())}</div>`;
const set = (fn) => {
  const d = load(), before = JSON.parse(JSON.stringify(d.tt || {}));
  fn(d); recordChange(d, before, { today: isoOf(new Date()), from: ttFrom, fix: ttFix }); save(d); redraw();
};
Object.assign(window, {
  renderCampus, campusPlan: plan, campusPlanLines: (line) => plan_lines(plan(), line),
  campusSaveGoals: () => set((d) => { d.semEnd = document.getElementById("cp-end").value; d.semStart = document.getElementById("cp-ss").value; d.targetSgpa = document.getElementById("cp-tg").value; }),
  campusScanDiscard: () => { scan = null; redraw(); },
  campusScanPick: (i) => { if (scan && scan.groups) scan = pickGroup(scan.groups[i]); redraw(); },
  campusScan: async (kind, inp) => { const file = inp.files && inp.files[0]; if (!file) return; if (kind === "timetable" && /^image\//.test(file.type)) window.campusPhoto(inp); scan = { kind, busy: true, msg: "Please wait…" }; redraw();
    if (kind === "timetable" && !/\.(xlsx|xls|csv)$/i.test(file.name || "")) {
      try { const groups = await aiTimetable(file); scan = groups.length > 1 ? { kind, groups } : pickGroup(groups[0]); }
      catch (e) { scan = { kind, err: String(e && e.message || e) }; }
      return redraw();
    }
    try { const O = window.nfsuOcr, got = await O.readFile(file, (p) => { const el = document.getElementById("cp-scan-status"); if (el) el.textContent = `Reading text… ${p}%`; }), text = got.text;
      let rows = [];
      if (kind === "timetable") { rows = (got.grids || []).flatMap((g) => O.parseGrid(g, subs())); if (!rows.length) rows = O.parseTimetable(text, subs()); } else rows = O.parseAttendance(text, subs());
      scan = { kind, raw: text, rows }; }
    catch (e) { scan = { kind, err: String(e && e.message || e) }; } redraw(); },
  campusScanApply: () => { const sc = scan; if (!sc) return; set((d) => { const val = (id) => (document.getElementById(id) || {}).value;
      const usable = sc.rows.some((r, i) => (document.getElementById("cp-sk-" + i) || {}).checked && val("cp-sd-" + i) && val("cp-st-" + i) && subs().some((x) => x.id === val("cp-ss-" + i)));
      if (sc.kind === "timetable" && ttReplace && usable) d.tt = {}; sc.rows.forEach((r, i) => { if (!document.getElementById("cp-sk-" + i) || !document.getElementById("cp-sk-" + i).checked) return;
      const s = subs().find((x) => x.id === document.getElementById("cp-ss-" + i).value); if (!s) return;
      if (sc.kind === "timetable") { const day = document.getElementById("cp-sd-" + i).value, time = document.getElementById("cp-st-" + i).value; if (!day || !time) return; ((d.tt = d.tt || {})[day] = d.tt[day] || []).push({ time, sub: s.name, room: (sc.rows[i] && sc.rows[i].room) || "" }); }
      else { const p = Math.max(0, parseInt(document.getElementById("cp-sp-" + i).value, 10) || 0), t = Math.max(p, parseInt(document.getElementById("cp-sq-" + i).value, 10) || 0); (d.att = d.att || {})[s.id] = { p, t }; } }); }); scan = null; },
  campusTab: (k) => { if (window.switchView) window.switchView(NAVV[k] || "attendance"); },
  renderCampusPage: (k) => { tab = k; return renderCampus(); },
  campusSetAttView: (v) => { attView = v; },
  campusAttViewNow: () => attView,
  campusAddTask: () => { const title = document.getElementById("cp-title").value.trim(); if (!title) return;
    set((d) => { (d.tasks = d.tasks || []).push({ id: "t" + Date.now(), title, sub: pick.ts, due: document.getElementById("cp-due").value, done: false }); }); },
  campusEstimate: () => { const v = document.getElementById("cp-start").value; if (!v) return; set((d) => { d.semStart = v; d.att = d.att || {}; const cnt = {}, ents = {}; const end = new Date(); end.setHours(0, 0, 0, 0); end.setDate(end.getDate() - 1);
    for (let t = new Date(v + "T00:00:00"); t <= end; t.setDate(t.getDate() + 1)) { classesOn(d, isoOf(t)).forEach((c) => { cnt[c.sub] = (cnt[c.sub] || 0) + 1; (ents[c.sub] = ents[c.sub] || []).push({ d: isoOf(t), t: c.time, p: 1, est: 1 }); }); }
    subs().forEach((s) => { if (cnt[s.name] && !(d.att[s.id] && d.att[s.id].t)) { d.att[s.id] = { p: cnt[s.name], t: cnt[s.name] }; d.log = d.log || []; ents[s.name].forEach((e) => d.log.push({ ...e, s: s.id })); } }); d.estimated = true; }); },
  campusSaveGoalCpi: () => set((d) => { d.goalCpi = document.getElementById("cp-gcpi").value; }),
  campusSaveHist: () => set((d) => { d.hist = d.hist || {}; for (let n = 1; n <= TOTAL; n++) { const s = document.getElementById("cp-h-s-" + n); if (!s) continue; const v = parseFloat(s.value), c = parseInt(document.getElementById("cp-h-c-" + n).value, 10);
      if (v > 0 && v <= 10) d.hist[n] = { sgpa: v, credits: c > 0 ? c : 24 }; else delete d.hist[n]; } }),
  campusWhatIf: (v) => { whatIf = parseFloat(v); const d = load(), M = cpiModel(d), o = document.getElementById("cp-wi-out"), c = document.getElementById("cp-chart"); if (!o || !c) return;
    const fin = M.rows.length && M.fut > 0 ? ((M.pts + whatIf * M.Cf) / (M.C + M.Cf)).toFixed(2) : "—"; o.innerHTML = `Every semester <b>${whatIf.toFixed(1)}</b> → final CPI <b style="color:var(--n-ind-fg);font-size:20px">${fin}</b>`; c.innerHTML = chart(M, whatIf); },
  campusReset: () => { if (window.confirm("Clear attendance, assignments, grades and timetable from this device and your cloud backup?")) { localStorage.removeItem(KEY); redraw(); } },
  campusPick: (key, v, el) => { pick[key] = v; const row = el.parentNode; row.querySelectorAll(".cp-chip").forEach((c) => c.classList.toggle("on", c === el)); },
  campusDelLog: (date, time, subId) => { if (!window.confirm("Delete this attendance record?")) return; set((d) => { const k = (d.log || []).findIndex((x) => x.d === date && x.t === time && x.s === subId); if (k < 0) return; const e = d.log.splice(k, 1)[0], r = (d.att || {})[subId];
      if (r) { r.t = Math.max(0, r.t - 1); if (e.p) r.p = Math.max(0, r.p - 1); } if (d.marks) delete d.marks[`${date}|${time}|${subName(subId)}`]; }); },
  campusResetSub: (id) => { if (!window.confirm("Delete all attendance for " + subName(id) + "?")) return; set((d) => { d.log = (d.log || []).filter((e) => e.s !== id); if (d.att) delete d.att[id]; Object.keys(d.marks || {}).forEach((k) => { if (k.endsWith("|" + subName(id))) delete d.marks[k]; }); }); },
  campusResetAtt: () => { if (!window.confirm("Delete ALL attendance data (totals, records and the calendar)? This cannot be undone.")) return; set((d) => { delete d.att; delete d.log; delete d.marks; delete d.estimated; }); },
  campusFlip: (date, time, subId) => set((d) => { const e = (d.log || []).find((x) => x.d === date && x.t === time && x.s === subId); if (e) logMark(d, date, time, subId, e.p ? 0 : 1); }),
  campusRec: (k) => { if (k === "all") recAbsent = false; else if (k === "absent") recAbsent = true; else recAll = k === "more"; redraw(); },
  campusAttView: (v) => { attView = v; if (window.nfsuSync) window.nfsuSync(); redraw(); },
  campusMonth: (k) => { let { y, m } = attMonth; m += k; if (m < 0) { m = 11; y--; } else if (m > 11) { m = 0; y++; } attMonth = { y, m }; redraw(); },
  campusHoliday: (date, on) => {
    const n = (load().log || []).filter((e) => e.d === date).length;
    if (on && n && !window.confirm(`Remove the ${n} attendance record${n > 1 ? "s" : ""} for this day and mark it as a holiday?`)) return;
    set((d) => { d.holidays = d.holidays || {}; if (!on) { delete d.holidays[date]; return; }
      (d.log || []).filter((e) => e.d === date).forEach((e) => unlog(d, e.d, e.t, e.s)); d.holidays[date] = 1; });
  },
  campusAddHolidays: () => {
    const a = document.getElementById("cp-hol-a").value, b = document.getElementById("cp-hol-b").value || a; if (!a || b < a) return;
    const hit = (load().log || []).filter((e) => e.d >= a && e.d <= b).length;
    if (hit && !window.confirm(`${hit} attendance records fall in these dates. Remove them and mark the holidays?`)) return;
    set((d) => { d.holidays = d.holidays || {}; (d.log || []).filter((e) => e.d >= a && e.d <= b).forEach((e) => unlog(d, e.d, e.t, e.s));
      for (let x = a, k = 0; x <= b && k < 200; x = shift(x, 1), k++) d.holidays[x] = 1; });
  },
  campusDelHolidays: (a, b) => set((d) => { for (let x = a, k = 0; x <= b && k < 400; x = shift(x, 1), k++) delete (d.holidays || {})[x]; }),
  campusSemPop: (keep) => {
    const s = document.getElementById("cp-pop-s").value, e = document.getElementById("cp-pop-e").value;
    if (keep && (!s || (e && e < s))) { document.getElementById("cp-pop-err").textContent = s ? "The end date is before the start date." : "Choose the start date."; return; }
    document.getElementById("cp-sem-pop").remove();
    set((d) => { d.semAsked = 1; if (keep) { d.semStart = s; if (e) d.semEnd = e; } });
  },
  campusSaveSem: () => set((d) => { d.semStart = document.getElementById("cp-es").value; d.semEnd = document.getElementById("cp-ee").value; }),
  campusTtFrom: (v) => { ttFrom = v === isoOf(new Date()) ? "" : v; },
  campusTtFix: (v) => { ttFix = !!v; },
  campusTtReplace: (v) => { ttReplace = !!v; },
  campusPickDate: (iso) => { if (!iso || iso > isoOf(new Date())) return; attDay = iso; attMonth = { y: +iso.slice(0, 4), m: +iso.slice(5, 7) - 1 }; redraw(); },
  campusDay: (step) => { const t = new Date((attDay || isoOf(new Date())) + "T00:00:00"); t.setDate(t.getDate() + step); window.campusPickDate(isoOf(t)); },
  campusUnlog: (date, time, subId) => set((d) => { unlog(d, date, time, subId); }),
  campusDayAll: (date, v) => set((d) => {
    const list = planFor(d, date);
    (d.log || []).filter((e) => e.d === date && !list.some((c) => c.t === e.t && c.s === e.s)).forEach((e) => list.push({ t: e.t, s: e.s }));
    list.forEach((c) => { if (v === -1) unlog(d, date, c.t, c.s); else logMark(d, date, c.t, c.s, v); });
  }),
  campusDropFuture: () => set((d) => { (d.log || []).filter((e) => e.d > isoOf(new Date())).forEach((e) => unlog(d, e.d, e.t, e.s)); }),
  campusCrit: (v) => set((d) => { d.attCrit = v; }),
  campusLogMark: (date, time, subId, v) => set((d) => { logMark(d, date, time, subId, v); }),
  campusLogExtra: (date, key) => { const id = pick[key]; if (!id) return; set((d) => { logMark(d, date, "x" + Date.now(), id, 1); }); },
  campusSetAtt: (id) => set((d) => { const p = Math.max(0, parseInt(document.getElementById("cp-ap-" + id).value, 10) || 0), t = Math.max(p, parseInt(document.getElementById("cp-at-" + id).value, 10) || 0); (d.att = d.att || {})[id] = { p, t }; }),
  campusPhoto: (inp) => { const file = inp.files && inp.files[0]; if (!file) return; const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => { const w = Math.min(1000, img.width), h = Math.round(img.height * (w / img.width)); const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
      cv.getContext("2d").drawImage(img, 0, 0, w, h); URL.revokeObjectURL(url); const data = cv.toDataURL("image/jpeg", 0.7); set((d) => { d.ttimg = data; }); }; img.src = url; },
  campusDelPhoto: () => set((d) => { delete d.ttimg; }),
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
    set((d) => { const day = pick.td; ((d.tt = d.tt || {})[day] = d.tt[day] || []).push({ time, sub: pick.tt, room: document.getElementById("cp-room").value.trim() }); }); },
  campusDelClass: (day, i) => set((d) => { (d.tt[day] || []).splice(i, 1); }),
});
export { renderCampus };

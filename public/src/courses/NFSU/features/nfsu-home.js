import { getSubjects } from "../../../core/course-selector.js";
// College-style, campus-first home screen for the NFSU site.
const course = () => localStorage.getItem("activeCourse") || "";
const ROMAN = { nfsu1: "I", nfsu: "II", nfsu3: "III", nfsu4: "IV", nfsu5: "V", nfsu6: "VI", nfsu7: "VII", nfsu8: "VIII", nfsu9: "IX", nfsu10: "X" };
const GP = { "O": 10, "A+": 9, "A": 8, "B+": 7, "B": 6, "C": 5, "P": 4, "F": 0 };
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const E = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ICON = {
  cloud: "M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z", cal: "M8 2v4M16 2v4M3 9h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", chart: "M4 20V10M10 20V4M16 20v-7M22 20H2", target: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", list: "M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01", book: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5", folder: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z", cap: "M22 10 12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5", bot: "M12 8V4M8 4h8M5 8h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM9 13h.01M15 13h.01", check: "M20 6 9 17l-5-5" };
const ic = (n, c = "#1e3a8a", z = 20) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON[n]}"/></svg>`;
const box = "background:var(--n-card);border:1px solid var(--n-line);border-radius:22px;padding:18px;margin-bottom:14px;box-shadow:0 1px 2px rgba(15,23,42,.04),0 8px 24px rgba(30,58,138,.07)";
const head = (icon, title, link) => `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><div style="display:flex;align-items:center;gap:10px"><span style="width:34px;height:34px;border-radius:11px;background:var(--n-ind-bg);display:grid;place-items:center">${ic(icon)}</span><b style="font-size:16px">${title}</b></div>${link || ""}</div>`;
const VW = { attendance: 'attendance', tasks: 'assignments', grades: 'sgpa', timetable: 'timetable', goals: 'goals' };
const GO = (t) => `switchView('${VW[t] || t}')`;
const lnk = (txt, tab) => `<a href="#" style="font-size:13px;font-weight:600;color:var(--n-ind-fg);text-decoration:none" onclick="switchView('${VW[tab] || tab}');return false">${txt}</a>`;
const ring = (pct, crit = 75) => { const r = 40, c = 2 * Math.PI * r, v = pct === null ? 0 : pct;
  return `<svg width="104" height="104" viewBox="0 0 104 104"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${pct !== null && pct < crit ? "#fda4af" : "#6ee7b7"}"/><stop offset="1" stop-color="${pct !== null && pct < crit ? "#fb7185" : "#34d399"}"/></linearGradient></defs>
  <circle cx="52" cy="52" r="${r}" stroke="rgba(255,255,255,.18)" stroke-width="10" fill="none"/><circle cx="52" cy="52" r="${r}" stroke="url(#rg)" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="${(c * v / 100).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 52 52)"/>
  <text x="52" y="${pct === null ? 58 : 56}" text-anchor="middle" font-size="${pct === null ? 22 : 24}" font-weight="800" fill="#fff">${pct === null ? "Add" : pct + "%"}</text><text x="52" y="70" text-anchor="middle" font-size="9" fill="rgba(255,255,255,.75)">attendance</text></svg>`; };
const when = (due) => { if (!due) return ""; const n = Math.round((new Date(due + "T00:00:00") - new Date(new Date().toDateString())) / 864e5);
  const chip = (t, bg, fg) => `<span style="background:${bg};color:${fg};padding:4px 10px;border-radius:99px;font-size:12px;font-weight:700;white-space:nowrap">${t}</span>`;
  return n < 0 ? chip("Overdue", "var(--n-red-bg)", "var(--n-red-fg)") : n === 0 ? chip("Today", "var(--n-amb-bg)", "var(--n-amb-fg)") : chip(`${n} day${n > 1 ? "s" : ""}`, "var(--n-ind-bg2)", "var(--n-ind-fg)"); };
function renderNfsuHome() {
  setTimeout(relabel, 50);
  const CRIT = (window.campusPlan && window.campusPlan().crit) || 75;
  let c = {}; try { c = JSON.parse(localStorage.getItem("nfsu_campus_v1")) || {}; } catch (e) { /* ignore */ }
  const subs = getSubjects(), sem = ROMAN[course()] || "", now = new Date(), hr = now.getHours();
  const hello = hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening";
  const att = Object.values(c.att || {}).reduce((n, r) => ({ p: n.p + r.p, t: n.t + r.t }), { p: 0, t: 0 });
  const pct = att.t ? Math.round((att.p / att.t) * 100) : null;
  const low = subs.filter((s) => { const r = (c.att || {})[s.id]; return r && r.t && r.p / r.t < CRIT / 100; });
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][now.getDay()], iso = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
  const today = ((c.tt || {})[day] || []).slice().sort((a, b) => a.time.localeCompare(b.time));
  const tasks = (c.tasks || []).filter((t) => !t.done).sort((a, b) => String(a.due || "9").localeCompare(String(b.due || "9")));
  const hm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
  const nextIdx = today.findIndex((x) => x.time >= hm && (c.marks || {})[`${iso}|${x.time}|${x.sub}`] === undefined);
  const P = window.campusPlan ? window.campusPlan() : null;
  const hasTT = Object.values(c.tt || {}).some((l) => l.length) || !!c.ttimg;
  const steps = [["Add your timetable", "timetable", hasTT], ["Add attendance so far", "attendance", att.t > 0], ["Set your semester goals", "goals", !!(c.semEnd || c.targetSgpa)], ["Tick your first topic", "", !!(P && P.done)]];
  const doneN = steps.filter((x) => x[2]).length;
  const bar = (label, val, txt, col, mark, go) => `<div ${go ? `onclick="${go}"` : ""} style="margin-top:14px;${go ? "cursor:pointer" : ""}"><div style="display:flex;justify-content:space-between;font-size:13px"><b>${label}</b><span style="opacity:.78">${txt}</span></div><div style="position:relative;height:10px;background:var(--n-line);border-radius:9px;margin-top:7px"><div style="height:10px;width:${Math.min(100, val)}%;background:${col};border-radius:9px"></div>${mark ? `<div style="position:absolute;top:-3px;left:${Math.min(100, mark)}%;width:3px;height:16px;background:var(--n-text);border-radius:2px"></div>` : ""}</div></div>`;
  const chipStat = (v, l, go) => `<div onclick="${go}" style="cursor:pointer;flex:1;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:10px 6px;text-align:center"><div style="font-size:20px;font-weight:800">${v}</div><div style="font-size:11px;opacity:.8">${l}</div></div>`;
  const classRow = (x, i) => { const m = (c.marks || {})[`${iso}|${x.time}|${x.sub}`]; const q = (v) => `campusMarkClass('${x.time}','${E(x.sub).replace(/'/g, "\\'")}',${v})`;
    return `<div style="display:flex;gap:12px;padding:12px 0;${i ? "border-top:1px dashed var(--n-line)" : ""}"><div style="min-width:52px;font-weight:800;color:var(--n-ind-fg);font-size:15px">${E(x.time)}${i === nextIdx ? `<div style="font-size:10px;font-weight:700;color:#fff;background:#4f46e5;border-radius:99px;padding:2px 8px;margin-top:4px;text-align:center">NEXT</div>` : ""}</div>
      <div style="flex:1"><div style="font-weight:700;font-size:14px">${E(x.sub)}</div>${x.room ? `<div style="font-size:12px;opacity:.74">Room ${E(x.room)}</div>` : ""}
      <div style="margin-top:8px">${m === undefined ? `<button onclick="${q(1)}" style="border:0;background:var(--n-grn-bg);color:var(--n-grn-fg);border-radius:10px;padding:7px 14px;font-weight:700;margin-right:6px">Present</button><button onclick="${q(0)}" style="border:0;background:var(--n-red-bg);color:var(--n-red-fg);border-radius:10px;padding:7px 14px;font-weight:700">Absent</button>`
        : `<span style="font-size:12px;font-weight:700;padding:4px 10px;border-radius:99px;background:${m ? "var(--n-grn-bg)" : "var(--n-red-bg)"};color:${m ? "var(--n-grn-fg)" : "var(--n-red-fg)"}">${m ? "Marked present" : "Marked absent"}</span>`}</div></div></div>`; };
  const mon = new Date(now); mon.setHours(0, 0, 0, 0); mon.setDate(mon.getDate() - ((now.getDay() + 6) % 7));
  const week = DAYS.map((d, k) => { const n = ((c.tt || {})[d] || []).length, on = d === day, dt = new Date(mon); dt.setDate(mon.getDate() + k);
    return `<div style="flex:1;text-align:center;padding:9px 0;border-radius:14px;${on ? "background:linear-gradient(135deg,#1e3a8a,#3b5bdb);color:#fff;box-shadow:0 6px 14px rgba(30,58,138,.3)" : "background:var(--n-soft)"}"><div style="font-size:11px;opacity:.8">${d}</div><div style="font-weight:800;font-size:18px;line-height:1.2">${dt.getDate()}</div><div style="font-size:10px;opacity:.78">${n ? n + (n > 1 ? " classes" : " class") : "free"}</div></div>`; }).join("");
  const tile = (icon, label, act, bg, fg) => `<button onclick="${act}" style="border:0;border-radius:18px;padding:14px 4px;background:var(--n-card);box-shadow:0 1px 2px rgba(15,23,42,.05),0 6px 16px rgba(30,58,138,.07);cursor:pointer;font:inherit;color:inherit"><span style="width:42px;height:42px;border-radius:14px;background:${bg};display:grid;place-items:center;margin:0 auto">${ic(icon, fg, 22)}</span><div style="font-size:12px;font-weight:600;margin-top:8px">${label}</div></button>`;
  setTimeout(() => showSetup(steps, doneN), 700);
  return `<div class="fade-in">
    <div style="position:relative;overflow:hidden;border-radius:26px;padding:20px;margin-bottom:14px;color:#fff;background:radial-gradient(circle at 85% 0%,#7c8df5 0,transparent 45%),radial-gradient(circle at 0% 100%,#2b4acb 0,transparent 50%),linear-gradient(135deg,#142a6b,#1e3a8a 55%,#3b5bdb);box-shadow:0 14px 30px rgba(30,58,138,.35)">
      <div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div style="font-size:22px;font-weight:800">${hello}</div><div style="font-size:13px;opacity:.8;margin-top:2px">${now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}</div></div>
        ${sem ? `<span style="background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.25);padding:5px 12px;border-radius:99px;font-size:12px;font-weight:700">Semester ${sem}</span>` : ""}</div>
      <div style="display:flex;align-items:center;gap:14px;margin-top:14px"><div onclick="${GO('attendance')}" style="cursor:pointer">${ring(pct, CRIT)}</div><div style="flex:1;display:flex;gap:8px">${chipStat(P && P.sgpa ? P.sgpa : "—", "SGPA", GO("grades"))}${chipStat(tasks.length, "Pending", GO("tasks"))}${chipStat(today.length, "Today", GO("timetable"))}</div></div></div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px">
      ${[["check", P && P.attSubs && P.attSubs < P.subsTotal ? `Attendance · ${P.attSubs}/${P.subsTotal}` : "Attendance", pct === null ? "—" : pct + "%", GO("attendance"), "var(--n-grn-bg)", "var(--n-grn-fg)"], ["chart", "SGPA", P && P.sgpa ? P.sgpa : "—", GO("grades"), "var(--n-amb-bg)", "var(--n-amb-fg)"], ["list", "Assignments", tasks.length, GO("tasks"), "var(--n-red-bg)", "var(--n-red-fg)"],
         ["cal", "Timetable", today.length + " today", GO("timetable"), "var(--n-ind-bg2)", "var(--n-ind-fg)"], ["target", "Goals", P && P.tg ? "Aim " + P.tg : "Set", GO("goals"), "var(--n-pnk-bg)", "var(--n-pnk-fg)"], ["book", "Syllabus", P ? P.pctDone + "%" : "—", "switchView('subjects')", "var(--n-cya-bg)", "var(--n-cya-fg)"], ["folder", "Materials", "Notes", "switchView('files')", "var(--n-grn-bg)", "var(--n-grn-fg)"], ["bot", "AI Help", "Ask", "switchView('ai')", "var(--n-pnk-bg)", "var(--n-pnk-fg)"]]
        .map(([i, l, v, go, bg, fg]) => `<button onclick="${go}" style="text-align:left;border:0;border-radius:20px;padding:11px 8px;background:var(--n-card);box-shadow:0 1px 2px rgba(15,23,42,.05),0 6px 16px rgba(30,58,138,.08);cursor:pointer;font:inherit;color:inherit"><span style="width:32px;height:32px;border-radius:10px;background:${bg};display:grid;place-items:center">${ic(i, fg, 17)}</span><div style="font-size:15px;font-weight:800;margin-top:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${v}</div><div style="font-size:11px;opacity:.74">${l}</div></button>`).join("")}</div>
    ${low.length ? `<div style="${box};background:var(--n-red-bg);border-color:var(--n-red-bg2)"><b style="color:var(--n-red-fg)">${low.length} subject${low.length > 1 ? "s" : ""} below ${CRIT}% attendance</b> ${lnk("Review", "attendance")}</div>` : ""}
    <div style="${box}">${head("cal", "Today · " + now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short" }), lnk("Timetable", "timetable"))}
      ${today.map(classRow).join("") || `<div style="font-size:14px;opacity:.74;padding:6px 0 10px">No classes today. Enjoy the free time, or add your timetable.</div>`}
      <div style="display:flex;gap:6px;margin-top:10px">${week}</div></div>
    ${P ? `<div style="${box}">${head("chart", "Your progress", lnk("Goals", "goals"))}
      ${bar("Syllabus covered", P.pctDone, `${P.pctDone}% · ${P.left} topics left`, "linear-gradient(90deg,#3b5bdb,#6d83f2)", 0, "switchView('subjects')")}
      ${bar("Attendance", P.pct || 0, P.pct === null ? "not added yet" : `${P.pct}% · goal ${CRIT}%`, P.pct === null || P.pct >= CRIT ? "linear-gradient(90deg,#10b981,#34d399)" : "linear-gradient(90deg,#f43f5e,#fb7185)", CRIT, GO("attendance"))}
      ${P.cpi ? bar("CPI", Number(P.cpi) * 10, `${P.cpi}${P.goalCpi ? " · goal " + P.goalCpi : ""}`, "linear-gradient(90deg,#4f46e5,#8b5cf6)", P.goalCpi ? P.goalCpi * 10 : 0, GO("grades")) : ""}${P.sgpa || P.tg ? bar("SGPA", (Number(P.sgpa) || 0) * 10, `${P.sgpa || "—"}${P.tg ? " · target " + P.tg : ""}`, "linear-gradient(90deg,#f59e0b,#fbbf24)", P.tg ? P.tg * 10 : 0, GO("grades")) : ""}</div>
    <div style="${box}">${head("target", "This week's targets")}${window.campusPlanLines((i, t) => `<div style="display:flex;gap:12px;padding:12px 0;border-top:1px solid var(--n-line);font-size:14px;line-height:1.45"><span style="font-size:18px">${i}</span><span>${t}</span></div>`)}</div>` : ""}
    <div style="${box}">${head("list", "Assignments and tests", lnk("Add", "tasks"))}
      ${tasks.slice(0, 4).map((t) => `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:11px 0;border-top:1px solid var(--n-line)"><span style="font-size:14px"><b>${E(t.title)}</b><div style="font-size:12px;opacity:.74">${E(t.sub)}</div></span>${when(t.due)}</div>`).join("") || `<div style="font-size:14px;opacity:.74;padding:6px 0">Nothing pending. Add assignments and test dates to stay ahead.</div>`}</div>
    ${c.ttimg ? `<div style="${box};padding:12px">${head("cal", "My timetable")}<img src="${c.ttimg}" onclick="switchView('timetable')" style="width:100%;border-radius:14px;cursor:pointer" alt="Timetable"></div>` : ""}
  </div>`;
}
function renderNfsuMore() {
  const group = (title, items) => `<div style="margin-bottom:14px"><div style="font-size:12px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--n-sub);margin:0 2px 8px">${title}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${items.map(([i, t, d, v, bg, fg]) => `<button onclick="switchView('${v}')" style="text-align:left;border:0;border-radius:18px;padding:14px;background:var(--n-card);box-shadow:var(--n-shadow);cursor:pointer;font:inherit;color:inherit"><span style="width:36px;height:36px;border-radius:12px;background:${bg};display:grid;place-items:center">${ic(i, fg, 19)}</span><div style="font-weight:700;margin-top:10px;font-size:14px">${t}</div><div style="font-size:12px;color:var(--n-sub);margin-top:2px">${d}</div></button>`).join("")}</div></div>`;
  return `<div class="fade-in"><div style="margin-bottom:14px"><div style="font-size:23px;font-weight:800">All sections</div><div style="font-size:12px;color:var(--n-sub);margin-top:3px">Everything in one place</div></div>
    ${group("Track", [["check", "Attendance", "Daily record and calendar", "attendance", "var(--n-grn-bg)", "var(--n-grn-fg)"], ["list", "Assignments", "Deadlines and shared files", "assignments", "var(--n-red-bg)", "var(--n-red-fg)"], ["chart", "SGPA & CPI", "Results and goal CPI", "sgpa", "var(--n-amb-bg)", "var(--n-amb-fg)"], ["cal", "Timetable", "Your weekly classes", "timetable", "var(--n-ind-bg2)", "var(--n-ind-fg)"], ["target", "Goals", "Weekly targets", "goals", "var(--n-pnk-bg)", "var(--n-pnk-fg)"]])}
    ${group("Study", [["book", "Syllabus", "Units and topics", "subjects", "var(--n-cya-bg)", "var(--n-cya-fg)"], ["folder", "Materials", "Notes and files", "files", "var(--n-grn-bg)", "var(--n-grn-fg)"], ["bot", "AI Help", "Ask anything", "ai", "var(--n-pnk-bg)", "var(--n-pnk-fg)"], ["check", "Flashcards", "Quick revision", "flashcards", "var(--n-ind-bg2)", "var(--n-ind-fg)"], ["list", "Practice", "Test yourself", "quiz", "var(--n-amb-bg)", "var(--n-amb-fg)"]])}
    ${group("You", [["cap", "Profile", "Your details", "profile", "var(--n-ind-bg2)", "var(--n-ind-fg)"], ["cloud", "Account and data", "Sign in and sync", "sync", "var(--n-soft)", "var(--n-text)"]])}</div>`;
}
function showSetup(steps, done) {
  if (done >= steps.length || sessionStorage.getItem("nfsu_setup_seen") || localStorage.getItem("nfsu_setup_never") || window.state.view !== "dashboard" || document.getElementById("nfsu-setup")) return;
  sessionStorage.setItem("nfsu_setup_seen", "1");
  const row = ([t, tab, ok]) => `<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--n-line)"><span style="width:22px;height:22px;border-radius:50%;flex:none;display:grid;place-items:center;${ok ? "background:#4f46e5" : "border:2px solid var(--n-ind-bg2)"}">${ok ? ic("check", "#fff", 13) : ""}</span>
    <span style="flex:1;font-size:14px;${ok ? "opacity:.74;text-decoration:line-through" : "font-weight:600"}">${t}</span>${ok ? "" : `<button onclick="nfsuSetupGo('${tab}')" style="border:0;background:var(--n-ind-bg);color:var(--n-ind-fg);font-weight:700;border-radius:10px;padding:7px 12px">Open</button>`}</div>`;
  const el = document.createElement("div"); el.id = "nfsu-setup";
  el.style.cssText = "position:fixed;inset:0;z-index:2000;background:rgba(15,23,42,.45);display:flex;align-items:flex-end;justify-content:center;padding:12px";
  el.innerHTML = `<div style="width:100%;max-width:440px;background:var(--n-card);border-radius:24px;padding:20px;box-shadow:0 20px 50px rgba(15,23,42,.3)">
    <div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:18px">Set up your campus</b><span style="font-weight:700;color:var(--n-ind-fg)">${done}/${steps.length}</span></div>
    <div style="height:6px;background:var(--n-ind-bg2);border-radius:9px;margin:10px 0 6px"><div style="height:6px;width:${(done / steps.length) * 100}%;background:#4f46e5;border-radius:9px"></div></div>
    ${steps.map(row).join("")}
    <div style="display:flex;gap:8px;margin-top:14px"><button onclick="nfsuSetupLater()" class="btn-gold" style="flex:1;padding:11px">Later</button><button onclick="nfsuSetupNever()" style="flex:1;border:1px solid var(--n-line);background:transparent;color:inherit;border-radius:12px;padding:11px">Don't show again</button></div></div>`;
  document.body.appendChild(el);
}
const closeSetup = () => { const e = document.getElementById("nfsu-setup"); if (e) e.remove(); };
const NAMES = { subjects: [/Study Subjects|Study\b/, "Syllabus"], dashboard: [/Overview/, "Home"] };
function relabel() {
  if (!document.documentElement.classList.contains("site-nfsu")) return;
  const fix = (el, re, to) => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (re.test(n.nodeValue)) { n.nodeValue = n.nodeValue.replace(re, to); return; } } };
  Object.entries(NAMES).forEach(([v, [re, to]]) => document.querySelectorAll(`[onclick*="switchView('${v}')"]`).forEach((el) => fix(el, re, to)));
  document.querySelectorAll("[onclick*='showCourseSelector']").forEach((el) => fix(el, /^\s*Course\b|\bCourse\s*$/, "Semester"));
}
setTimeout(relabel, 1500); setTimeout(relabel, 4000);
function tabbar() {
  if (!document.documentElement.classList.contains("site-nfsu") || document.getElementById("nfsu-tabbar")) return;
  const bar = document.createElement("nav"); bar.id = "nfsu-tabbar"; bar.setAttribute("aria-label", "Main");
  bar.innerHTML = [["dashboard", "🏠", "Home"], ["subjects", "📚", "Syllabus"], ["attendance", "✅", "Attendance"], ["assignments", "📝", "Assignments"], ["more", "☰", "More"]]
    .map(([v, i, t]) => `<button data-v="${v}" onclick="switchView('${v}')"><span class="ic">${i}</span>${t}</button>`).join("");
  const handle = document.createElement("button"); handle.id = "nfsu-handle"; handle.setAttribute("aria-label", "Show menu bar"); handle.textContent = "⌃";
  let idle = 0;
  const arm = () => { clearTimeout(idle); idle = setTimeout(() => hide(), 5000); };
  const show = () => { bar.classList.remove("hide"); handle.classList.remove("on"); arm(); }, hide = () => { clearTimeout(idle); bar.classList.add("hide"); handle.classList.add("on"); };
  handle.onclick = show; document.body.append(bar, handle); arm();
  ["touchstart", "click", "keydown"].forEach((ev) => document.addEventListener(ev, () => { if (!bar.classList.contains("hide")) arm(); }, { passive: true }));
  let last = window.scrollY;
  window.addEventListener("scroll", () => {
    const y = window.scrollY, d = y - last; last = y;
    const atEnd = window.innerHeight + y >= document.documentElement.scrollHeight - 4;
    if (d < -6 || atEnd) show(); else if (d > 8) hide(); else if (!bar.classList.contains("hide")) arm();
  }, { passive: true });
  setInterval(() => bar.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.v === (window.state && window.state.view))), 400);
}
function themeBtn() {
  if (!document.documentElement.classList.contains("site-nfsu") || document.getElementById("nfsu-theme")) return;
  const host = document.querySelector(".nav-hamburger"); if (!host || !host.parentNode) return;
  const b = document.createElement("button"); b.id = "nfsu-theme"; b.setAttribute("aria-label", "Switch light or dark mode"); b.textContent = "🌓"; b.onclick = () => window.__toggleTheme && window.__toggleTheme();
  host.parentNode.insertBefore(b, host);
}
setTimeout(tabbar, 600); setTimeout(themeBtn, 800);
Object.assign(window, { renderNfsuHome, renderNfsuMore,
  nfsuSetupLater: closeSetup,
  nfsuSetupNever: () => { localStorage.setItem("nfsu_setup_never", "1"); closeSetup(); },
  nfsuSetupGo: (tab) => { closeSetup(); window.switchView(tab ? ({ attendance: "attendance", timetable: "timetable", goals: "goals", tasks: "assignments", grades: "sgpa" }[tab] || "attendance") : "subjects"); } });
export { renderNfsuHome };

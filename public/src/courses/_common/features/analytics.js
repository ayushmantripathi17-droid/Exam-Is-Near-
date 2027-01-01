// Analytics: how much you studied, how you score, what to work on next.
import { weakAreas } from "../../../shared/weak-areas.mjs";
import { CourseRuntime } from "../../../core/course-runtime.js";
import { getStreak, getSubjectPct, getTotalPct } from "./exam-dates-actions.js";
import { state } from "../../../core/app-state.js";
import { getSubjects } from "../../../core/course-selector.js";
import { esc, dayKey } from "../../../utils/helpers.js";
import { isProUser } from "./payments-pro.js";

let range = 7;
window.anRange = (n) => { range = n; window.render(); };

const round = (n) => Math.round(n * 10) / 10;
// Days counted back from today: offset 0 ends today.
function days(count, offset = 0) {
  return Array.from({ length: count }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - offset - (count - 1 - i));
    return { d, h: Number(state.studyLog[dayKey(d)]?.hours) || 0 };
  });
}
const sum = (list) => round(list.reduce((n, x) => n + x.h, 0));
const bars = (items, max, goal) => `<div class="an-bars">${goal ? `<i class="an-goal" style="bottom:${18 + (goal / max) * 100}px"></i>` : ""}${items
  .map((x) => `<div><span style="height:${Math.round((x.h / max) * 100)}px" class="${goal && x.h >= goal ? "met" : ""}" title="${x.tip}"></span><small>${x.label}</small></div>`).join("")}</div>`;
const meter = (name, value, note) => `<div class="an-m"><div><span>${name}</span><b>${note}</b></div><i><em style="width:${value}%"></em></i></div>`;

async function renderAnalytics() {
  const subs = getSubjects();
  const goal = parseFloat(localStorage.getItem("st_dailyGoal") || "6");
  const now = days(range), before = days(range, range);
  const total = sum(now), diff = round(total - sum(before));
  const studied = now.filter((x) => x.h > 0).length;
  const met = now.filter((x) => x.h >= goal).length;
  const chart = bars(now.map((x, i) => ({
    h: x.h, tip: `${x.d.toDateString()}: ${x.h} h`,
    label: range === 7 ? x.d.toLocaleDateString("en", { weekday: "narrow" }) : i % 5 === 4 ? x.d.getDate() : "",
  })), Math.max(goal, ...now.map((x) => x.h), 1), goal);

  const ids = new Set(subs.map((s) => s.id));
  const tests = (CourseRuntime.quizLog || []).filter((t) => ids.has(t.subject));
  const recent = tests.slice(0, 7).reverse();
  const average = tests.length ? Math.round(tests.reduce((n, t) => n + t.pct, 0) / tests.length) : null;

  const pro = await isProUser();
  let proHtml = `<button class="an-card an-lock" onclick="openProModal()"><span><b>Unlock deeper analysis</b><small>Weekly reports · Streak awards · Subject mastery · Topics to work on</small></span><span class="an-cta">Go Pro</span></button>`;
  if (pro) {
    const weeks = [3, 2, 1, 0].map((w) => ({ h: sum(days(7, w * 7)), label: w ? `${w}w ago` : "This week" }));
    const areas = weakAreas(tests).filter((a) => a.status !== "Not enough data");
    const next = areas.filter((a) => a.status !== "Strong").slice(0, 3);
    const mastery = subs.map((s) => {
      const own = areas.filter((a) => a.subjectId === s.id), n = own.reduce((t, a) => t + a.answers, 0);
      return { s, v: n ? Math.round(own.reduce((t, a) => t + a.mastery * a.answers, 0) / n) : null };
    }).sort((a, b) => (a.v ?? 101) - (b.v ?? 101));
    const streak = getStreak();
    const award = [[3, "Getting Started"], [7, "One Week Warrior"], [14, "Fortnight Focus"], [30, "Monthly Master"], [60, "Study King"]];
    const earned = award.filter((a) => streak >= a[0]).pop(), upcoming = award.find((a) => streak < a[0]);
    proHtml = `
    <section class="an-card"><h2>Work on next</h2>${next.length
      ? next.map((a) => `<div class="an-task"><b>${esc(a.topic)}</b><small>${esc(a.why)}. ${esc(a.action)}.</small></div>`).join("")
      : `<small>${areas.length ? "No weak topics right now." : "Answer at least 5 questions on a topic to see advice."}</small>`}</section>
    <section class="an-card"><h2>Subject mastery</h2>${mastery.map((m) => meter(esc(m.s.name), m.v ?? 0, m.v === null ? "Not enough data" : m.v + "%")).join("")}</section>
    <section class="an-card"><h2>Four weeks</h2>${bars(weeks.map((w) => ({ ...w, tip: w.h + " h", label: `${w.label}<br>${w.h} h` })), Math.max(...weeks.map((w) => w.h), 1))}</section>
    <section class="an-card"><h2>Streak award</h2><b>${earned ? esc(earned[1]) : "None yet"}</b><br><small>${upcoming ? `${upcoming[0] - streak} more days to ${upcoming[1]}` : "Every award earned."}</small></section>`;
  }

  return `<style>
.an{max-width:720px;margin:0 auto;color:var(--text)}.an h1{font-size:26px;margin:0}.an h2{font-size:15px;margin:0 0 12px}.an small{font-size:12px;color:var(--text-4)}
.an-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.an-seg{display:flex;gap:4px;padding:4px;border-radius:12px;background:var(--surface-3)}.an-seg button{min-height:34px;padding:0 14px;border:0;border-radius:9px;background:none;color:var(--text);font-family:inherit;font-weight:600;cursor:pointer}.an-seg button[aria-pressed=true]{background:var(--surface)}
.an-card{display:block;width:100%;box-sizing:border-box;background:var(--surface);border:1px solid var(--border);border-radius:18px;padding:16px;margin-bottom:12px;color:var(--text)}
.an-big{font-size:40px;font-weight:800;letter-spacing:-1px}
.an-three{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}.an-three b{display:block;font-size:18px}
.an-bars{position:relative;display:flex;align-items:flex-end;gap:3px;margin-top:16px}.an-bars>div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-width:0;text-align:center}
.an-bars span{display:block;width:100%;max-width:34px;min-height:3px;border-radius:5px;background:var(--border-3)}.an-bars span.met{background:var(--gold)}.an-bars small{min-height:18px;font-size:10px;line-height:1.5}
.an-goal{position:absolute;left:0;right:0;border-top:1px dashed var(--border-3)}
.an-m{margin-top:12px}.an-m div{display:flex;justify-content:space-between;font-size:13.5px}.an-m i{display:block;height:6px;border-radius:9px;background:var(--surface-3);margin-top:6px}.an-m em{display:block;height:100%;border-radius:9px;background:var(--gold)}
.an-task{padding:10px 0;border-top:1px solid var(--border)}.an-task b,.an-lock b{display:block;font-size:14px}
.an-lock{display:flex;justify-content:space-between;align-items:center;gap:12px;text-align:left;font-family:inherit;cursor:pointer}.an-cta{background:var(--accent);color:var(--on-accent);border-radius:20px;padding:9px 14px;font-weight:700;font-size:12.5px;white-space:nowrap}
.an-link{background:none;border:0;padding:8px 0 0;color:var(--gold);font-family:inherit;font-weight:700;cursor:pointer}
</style>
<div class="an fade-in">
  <div class="an-top"><h1>Analytics</h1><div class="an-seg">${[7, 30].map((n) => `<button aria-pressed="${range === n}" onclick="anRange(${n})">${n} days</button>`).join("")}</div></div>
  <section class="an-card">
    <small>Studied in the last ${range} days</small><div class="an-big">${total} h</div>
    <small>${diff === 0 ? "Same as" : `${Math.abs(diff)} h ${diff > 0 ? "more" : "less"} than`} the ${range} days before</small>
    ${chart}
    <div class="an-three"><div><b>${studied}/${range}</b><small>days studied</small></div><div><b>${met}</b><small>days at ${goal} h goal</small></div><div><b>${getStreak()}</b><small>day streak</small></div></div>
    ${total ? "" : '<button class="an-link" onclick="switchView(\'pomodoro\')">Start your first session ›</button>'}
  </section>
  <section class="an-card"><h2>Practice tests</h2>${tests.length
    ? `<span class="an-big">${average}%</span> <small>average of ${tests.length} ${tests.length === 1 ? "test" : "tests"}</small>
       ${bars(recent.map((t) => ({ h: t.pct, tip: `${t.subjectName}: ${t.pct}%`, label: t.pct + "%" })), 100)}`
    : `<small>No tests yet.</small><br><button class="an-link" onclick="switchView('quiz')">Take a practice test ›</button>`}</section>
  <section class="an-card"><h2>Syllabus · ${getTotalPct()}% done</h2>${subs.map((s) => meter(esc(s.name), getSubjectPct(s.id), getSubjectPct(s.id) + "%")).join("")}</section>
  ${proHtml}
</div>`;
}

export { renderAnalytics };
window.renderAnalytics = renderAnalytics;

// Study schedule (Study section) and test schedule (Practice section).
// Saved with saveSynced (follows the account). A topic is done when ticked in
// Study; a test is done when a matching Practice result exists.
import { state } from "../../../core/app-state.js";
import { getSubjects } from "../../../core/course-selector.js";
import { S, saveSynced } from "../../../core/firebase-sync.js";
import { readSynced } from "../../../core/synced.mjs";
import { esc, today, dayKey, showToast } from "../../../utils/helpers.js";
import { CourseRuntime } from "../../../core/course-runtime.js";

let showAll = {};
let draft = null;    // open add/edit form
const course = () => localStorage.getItem("activeCourse") || "";
const load = () => readSynced("plan_" + course(), []);
const save = (list) => {
  const old = dayKey(new Date(Date.now() - 60 * 864e5));
  saveSynced("plan_" + course(), list.filter((x) => x.date >= old));
};
const mins = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const nice = (d, o = { weekday: "short", day: "numeric", month: "short" }) => new Date(d + "T00:00").toLocaleDateString("en", o);
const subjectOf = (id) => getSubjects().find((s) => s.id === id);
const unitOf = (x) => subjectOf(x.sid)?.units.find((u) => u.id === x.uid);
const topicKeys = (x) => {
  const u = unitOf(x);
  if (!u) return [];
  return (x.topic === "" ? u.topics.map((_, i) => i) : [Number(x.topic)]).map((i) => `${x.sid}-${u.id}-${i}`);
};

// Adds .done and .score. One practice result can complete only one test.
function withStatus(list) {
  const used = new Set();
  return [...list].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).map((x) => {
    if (x.type === "test") {
      const name = unitOf(x)?.name;
      const hit = (CourseRuntime.quizLog || []).find((r) => !used.has(r.id) && r.id > x.made && r.subject === x.sid &&
        dayKey(new Date(r.date)) >= x.date &&
        (x.uid ? [name, esc(name || "")].includes(r.chapter) : r.chapter === "All Chapters"));
      if (hit) used.add(hit.id);
      return { ...x, done: x.done || !!hit, score: hit?.pct };
    }
    const keys = topicKeys(x);
    const ticked = keys.length > 0 && keys.every((k) => state.progress[k]);
    return { ...x, done: x.done || (!x.revision && ticked) };
  });
}
const title = (x) => {
  const u = unitOf(x), s = subjectOf(x.sid);
  if (x.type === "test") return `Test: ${u ? u.name : (s?.name || "") + " (all units)"}`;
  return x.topic === "" ? u?.name || "Removed unit" : u?.topics[Number(x.topic)] || "Removed topic";
};

function row(x) {
  const s = subjectOf(x.sid);
  const sub = [s?.name, x.date !== today() ? nice(x.date) : "Today", x.mins + " min", x.type === "test" ? x.count + " questions" : x.revision ? "revision" : null,
    x.score != null ? "scored " + x.score + "%" : null].filter(Boolean).join(" · ");
  const late = !x.done && x.date < today();
  const act = x.done ? '<span class="pl-ok" aria-label="Done">✓</span>'
    : late ? `<button class="pl-go" onclick="planEdit('${x.id}',true)">Move</button>`
    : `<button class="pl-go" onclick="planStart('${x.id}')">Start</button>`;
  return `<div class="pl-row ${x.done ? "is-done" : ""}" style="--c:${x.type === "test" ? "#e5484d" : s?.color || "#888"}">
    <span class="pl-time">${x.time}</span>
    <div class="pl-item"><button class="pl-main" onclick="planEdit('${x.id}')"><b>${esc(title(x))}</b><span>${esc(sub)}</span></button>
    ${!x.done && !late && x.type === "topic" ? `<button class="pl-tick" aria-label="Mark done" onclick="planDone('${x.id}')">✓</button>` : ""}${act}</div></div>`;
}

function form() {
  const d = draft, subs = getSubjects(), s = subjectOf(d.sid), u = s?.units.find((x) => x.id === d.uid);
  const opt = (v, label, cur) => `<option value="${esc(String(v))}" ${String(v) === String(cur) ? "selected" : ""}>${esc(label)}</option>`;
  const sel = (label, key, options) => `<label>${label}<select onchange="planSet('${key}',this.value)">${options}</select></label>`;
  return `<div class="pl-shade" onclick="planClose()"></div><div class="pl-sheet" role="dialog" aria-label="Plan">
    <b>${d.type === "test" ? "Schedule a practice test" : "Schedule study"}</b>
    ${sel("Subject", "sid", subs.map((x) => opt(x.id, x.name, d.sid)).join(""))}
    ${sel("Unit", "uid", (d.type === "test" ? opt("", "All units", d.uid) : "") + (s?.units || []).map((x) => opt(x.id, x.name, d.uid)).join(""))}
    ${d.type === "topic"
      ? sel("Topic", "topic", opt("", "Whole unit", d.topic) + (u?.topics || []).map((t, i) => opt(i, (state.progress[`${d.sid}-${u.id}-${i}`] ? "✓ " : "") + t, d.topic)).join(""))
      : sel("Questions", "count", [10, 15, 20].map((n) => opt(n, n, d.count)).join(""))}
    <div class="pl-two"><label>Date<input type="date" min="${today()}" value="${d.date}" onchange="planSet('date',this.value)"></label>
    <label>Time<input type="time" value="${d.time}" onchange="planSet('time',this.value)"></label></div>
    ${sel("Duration", "mins", [30, 45, 60, 90, 120, 180].map((n) => opt(n, n + " min", d.mins)).join(""))}
    <p class="pl-err" role="alert">${esc(d.error || "")}</p>
    <button class="pl-save" onclick="planSave()">${d.id ? "Save changes" : "Schedule"}</button>
    ${d.id ? '<button class="pl-del" onclick="planDelete()">Delete</button>' : ""}
  </div>`;
}

const style = document.createElement("style");
style.textContent = `.pl-row{display:flex;gap:10px;margin-top:10px}.pl-time{width:40px;font-size:12px;color:var(--text-4);padding-top:16px}
.pl-item{flex:1;min-width:0;display:flex;align-items:center;gap:8px;padding:8px 10px;background:var(--surface);border:1px solid var(--border);border-left:4px solid var(--c);border-radius:16px}
.pl-main{flex:1;min-width:0;text-align:left;background:none;border:0;color:var(--text);cursor:pointer;padding:4px 2px}.pl-main b{display:block;font-size:14px}
.is-done .pl-main b{text-decoration:line-through;opacity:.6}
.pl-go,.pl-tick{min-height:36px;border-radius:20px;border:1px solid var(--border-2);background:var(--surface);color:var(--text);font-weight:700;font-size:12.5px;padding:0 13px;cursor:pointer}
.pl-go{background:var(--accent);color:var(--on-accent);border-color:var(--accent)}.pl-ok{color:#12a150;font-size:20px}
.pl-empty{border:1.5px dashed var(--border-2);border-radius:16px;padding:22px;text-align:center;margin-top:10px}
.pl-add,.pl-save{width:100%;min-height:48px;border:0;border-radius:14px;background:var(--accent);color:var(--on-accent);font-weight:700;font-size:15px;cursor:pointer;margin-top:14px}
.pl-shade{position:fixed;inset:0;background:#0008;z-index:300}
.pl-sheet{position:fixed;left:0;right:0;bottom:0;margin:auto;max-width:560px;max-height:92dvh;overflow:auto;z-index:301;background:var(--surface);border-radius:24px 24px 0 0;padding:16px 18px calc(18px + env(safe-area-inset-bottom,0px))}
.pl-sheet label{display:block;font-size:12px;color:var(--text-4);margin-top:10px}.pl-sheet select,.pl-sheet input{display:block;width:100%;min-height:44px;margin-top:4px;box-sizing:border-box}
.pl-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.pl-err{color:#e5484d;font-size:13px;min-height:18px;margin:8px 0 0}.pl-del{width:100%;min-height:44px;margin-top:6px;background:none;border:0;color:#e5484d;cursor:pointer}
.pl button,.pl-sheet button,.pl-sheet select,.pl-sheet input{font-family:inherit}.pl-main span{font-size:12.5px;color:var(--text-4)}.pl{margin:12px 0;color:var(--text)}.pl h4{margin:14px 0 0;font-size:13px}.pl-more{background:none;border:0;color:var(--text-4);min-height:40px;width:100%;cursor:pointer}.pl-add{margin-top:10px}`;
document.head.appendChild(style);

// The form lives on <body>, so no page animation can trap or clip it.
const portal = document.body.appendChild(document.createElement("div"));
const sheet = () => { portal.innerHTML = draft ? form() : ""; };

// Missed items first, then everything from today on.
export function planSection(type) {
  const now = today();
  const mine = withStatus(load()).filter((x) => x.type === type && (x.date >= now || !x.done));
  const list = showAll[type] ? mine : mine.slice(0, 3);
  const what = type === "test" ? "a test" : "study";
  return `<div class="pl">
    ${mine.length ? `<h4>${type === "test" ? "Scheduled tests" : "Study schedule"}</h4>` : ""}
    ${list.map(row).join("")}
    ${mine.length > 3 ? `<button class="pl-more" onclick="planMore('${type}')">${showAll[type] ? "Show fewer" : "Show all " + mine.length}</button>` : ""}
    <button class="pl-add" onclick="planAdd('${type}')">+ Schedule ${what}</button>
  </div>`;
}

// Keeps unit and topic valid when the type or subject changes.
function tidy() {
  const s = subjectOf(draft.sid) || getSubjects()[0];
  draft.sid = s?.id;
  const ok = s?.units.some((u) => u.id === draft.uid) || (draft.type === "test" && draft.uid === "");
  if (!ok) { draft.uid = draft.type === "test" ? "" : s?.units[0]?.id; draft.topic = ""; }
}
const redraw = () => { window.render(); sheet(); };
window.addEventListener("popstate", () => { if (draft) { draft = null; sheet(); } });

Object.assign(window, {
  planMore(type) { showAll[type] = !showAll[type]; redraw(); },
  planClose() { draft = null; redraw(); },
  planAdd(type, sid, uid) {
    const t = new Date(Date.now() + 36e5);
    const q = window.quizState;
    const subject = sid || (type === "test" && q?.subSel) || state.activeSubject;
    const chosen = type === "test" && q?.unitSel ? subjectOf(subject)?.units.find((u) => esc(u.name) === q.unitSel || u.name === q.unitSel)?.id : "";
    draft = { type, sid: subject, uid: uid || chosen || "", topic: "", count: 15, mins: 45,
      date: dayKey(t), time: String(t.getHours()).padStart(2, "0") + ":00" };
    tidy(); redraw();
  },
  planEdit(id, move) {
    const x = load().find((i) => i.id === id);
    if (!x) return;
    draft = { ...x, date: move ? today() : x.date, error: move ? "Choose a new time, then save." : "" };
    redraw();
  },
  planSet(key, value) {
    draft[key] = key === "mins" || key === "count" ? Number(value) : value;
    draft.error = "";
    if (key === "sid" || key === "type") draft.uid = draft.type === "test" ? "" : null;
    if (key === "sid" || key === "type" || key === "uid") draft.topic = "";
    tidy(); redraw();
  },
  planSave() {
    const d = draft, list = load(), fail = (m) => { d.error = m; redraw(); };
    const nowD = new Date(), nowM = nowD.getHours() * 60 + nowD.getMinutes();
    if (!d.date || !d.time) return fail("Choose a date and a time.");
    if (d.date < today() || (d.date === today() && mins(d.time) < nowM)) return fail("That time has already passed.");
    if (mins(d.time) + d.mins > 1440) return fail("This would run past midnight.");
    const clash = withStatus(list).find((x) => x.id !== d.id && !x.done && x.date === d.date &&
      mins(d.time) < mins(x.time) + x.mins && mins(x.time) < mins(d.time) + d.mins);
    if (clash) return fail(`Overlaps with ${clash.time} ${title(clash)}.`);
    if (d.type === "topic" && list.some((x) => x.id !== d.id && x.type === "topic" && x.date === d.date && x.sid === d.sid && x.uid === d.uid && x.topic === d.topic))
      return fail("Already planned for that day.");
    const keys = d.type === "topic" ? topicKeys(d) : [];
    const { error, score, ...item } = d;
    Object.assign(item, { id: d.id || "p" + Date.now(), made: d.made || Date.now(), done: false,
      revision: keys.length > 0 && keys.every((k) => state.progress[k]) });
    save([...list.filter((x) => x.id !== item.id), item]);
    draft = null; redraw();
    showToast("Scheduled", "success");
  },
  planDelete() {
    if (!confirm("Delete this from your schedule?")) return;
    save(load().filter((x) => x.id !== draft.id)); draft = null; redraw();
  },
  planDone(id) {
    const list = load(), x = list.find((i) => i.id === id);
    if (!x) return;
    if (!x.revision) { topicKeys(x).forEach((k) => { state.progress[k] = true; }); S("progress", state.progress); }
    x.done = true; save(list); redraw();
  },
  planStart(id) {
    const x = load().find((i) => i.id === id);
    if (!x) return;
    if (x.type === "test" && window.quizState) {
      const name = unitOf(x)?.name;
      Object.assign(window.quizState, { subSel: x.sid, unitSel: name ? esc(name) : "", countSel: String(x.count), questions: [], done: false });
      window.switchView("quiz");
    } else window.switchView("pomodoro");
  },
});

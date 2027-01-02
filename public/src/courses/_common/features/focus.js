// Focus areas: which topics need work, and what kind of mistake is being made.
import { weakAreas } from "../../../shared/weak-areas.mjs";
import { esc } from "../../../utils/helpers.js";

export const MISTAKES = {
  concept: ["Concept", "Re-read the idea and explain it in your own words before practising."],
  calculation: ["Calculation", "Write every step and check units and signs before choosing."],
  formula: ["Formula", "Write the formula first. Keep a one-page formula sheet for this unit."],
  misread: ["Misread", "Underline what is asked, and words such as NOT and EXCEPT."],
  guess: ["Guessed", "Learn the basics of the topic before attempting more questions."],
};

// Weakest topics first, each with the mistake made most often.
export function focusList(tests) {
  const types = {};
  (tests || []).forEach((t) => (t.questions || []).forEach((q) => {
    if (q.correct || !MISTAKES[q.mistake]) return;
    const k = `${t.subject}|${String(q.topic || "").toLowerCase()}`;
    types[k] = types[k] || {};
    types[k][q.mistake] = (types[k][q.mistake] || 0) + 1;
  }));
  return weakAreas(tests || [])
    .filter((a) => a.wrong > 0 && (["Weak", "Shaky"].includes(a.status) || (a.status === "Not enough data" && a.wrong * 2 >= a.answers)))
    .map((a) => {
      const key = `${a.subjectId}|${a.topic.toLowerCase()}`;
      const own = Object.entries(types[key] || {}).sort((x, y) => y[1] - x[1]);
      return { ...a, key, main: own[0]?.[0] || null };
    });
}

const tone = (a) => (a.mastery < 45 && a.answers >= 5 ? "#e5484d" : "#e0a100");
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

// Every stored answer for one topic, newest test first.
function answersFor(tests, key) {
  return [...tests].sort((a, b) => b.id - a.id).flatMap((t) => (t.questions || [])
    .map((q, i) => ({ ...q, testId: t.id, index: i }))
    .filter((q) => `${t.subject}|${String(q.topic || "").trim().toLowerCase()}` === key));
}

// Plain sentences drawn only from the student's own answers.
function findings(a, all) {
  const missed = all.filter((q) => !q.correct), out = [];
  out.push(`You answered ${plural(all.length, "question")} on this topic and missed ${missed.length}.`);
  const levels = ["easy", "medium", "hard"].map((d) => {
    const own = all.filter((q) => String(q.difficulty).toLowerCase() === d);
    return { d, n: own.length, wrong: own.filter((q) => !q.correct).length };
  }).filter((x) => x.n);
  const weakIn = levels.filter((x) => x.wrong);
  if (weakIn.some((x) => x.d === "easy")) out.push("You missed easy questions, so revise the basic idea before attempting harder ones.");
  else if (weakIn.length && weakIn.every((x) => x.d === "hard")) out.push("Only hard questions went wrong. The basics hold; practise multi-step problems.");
  else if (weakIn.length) out.push("The trouble starts at medium level: you need practice in applying the idea.");
  const skipped = missed.filter((q) => q.userAnswer === null || q.userAnswer === undefined).length;
  if (skipped) out.push(`${plural(skipped, "question")} was left unanswered.`.replace("questions was", "questions were"));
  if (a.main) out.push(`Most of these were ${MISTAKES[a.main][0].toLowerCase()} mistakes.`);
  if (a.trend !== "steady") out.push(`Your recent answers are ${a.trend === "improving" ? "better" : "worse"} than your earlier ones.`);
  if (a.answers < 5) out.push(`This is an early sign: answer ${5 - a.answers} more for a reliable verdict.`);
  return { out, levels };
}

function detail(a, tests, fmt) {
  const all = answersFor(tests, a.key), missed = all.filter((q) => !q.correct), f = findings(a, all);
  const opt = (q, n) => (n === null || n === undefined ? "Not answered" : fmt(q.options?.[n] ?? "Not stored"));
  return `
  <button class="pq-link" onclick="quizPick('focusKey','')">‹ All focus areas</button>
  <h2 class="pq-title">${esc(a.topic)}</h2><small>${esc(a.subject)}</small>
  <section class="pq-card"><h2>What your answers show</h2><ul class="pq-list">${f.out.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
    ${f.levels.map((l) => `<div class="pq-mix"><div class="pq-row"><span>${l.d[0].toUpperCase() + l.d.slice(1)}</span><small>${l.n - l.wrong} of ${l.n} right</small></div><div class="pq-bar"><i style="width:${((l.n - l.wrong) / l.n) * 100}%"></i></div></div>`).join("")}
  </section>
  <section class="pq-card"><h2>What to do</h2><ol class="pq-list"><li>${esc(a.main ? MISTAKES[a.main][1] : "Revise the topic from your notes or textbook.")}</li><li>Read why each missed question below was wrong.</li><li>Practise 10 fresh questions on this topic.</li></ol></section>
  <button class="pq-main" data-s="${esc(a.subjectId)}" data-c="${esc(a.chapter || "")}" data-t="${esc(a.topic)}" onclick="quizPractise(this.dataset.s,this.dataset.c,this.dataset.t)">Practise this topic</button>
  <button class="pq-alt" data-k="${esc(a.key)}" onclick="focusAsk(this.dataset.k)">Ask AI Tutor to explain my mistakes</button>
  <h2 class="pq-title">Questions you missed (${missed.length})</h2>
  ${missed.map((q, n) => `<details class="pq-card" ${(window.__focusOpen ?? `${q.testId}-${q.index}`) === `${q.testId}-${q.index}` && (window.__focusOpen !== undefined || n === 0) ? "open" : ""}><summary>${esc(fmt(q.q))}</summary>
      <div class="pq-opt bad"><small>Your answer</small>${esc(opt(q, q.userAnswer))}</div>
      <div class="pq-opt ok"><small>Correct answer</small>${esc(opt(q, q.answer))}</div>
      ${q.explanation ? `<div class="pq-why">${esc(fmt(q.explanation))}</div>` : ""}
      <small>Why did you miss it?</small><div class="pq-chips">${Object.entries(MISTAKES).map(([k, v]) => `<button class="${q.mistake === k ? "on" : ""}" onclick="window.__focusOpen='${q.testId}-${q.index}';focusTag(${q.testId},${q.index},'${k}')">${v[0]}</button>`).join("")}</div>
    </details>`).join("")}`;
}

export function renderFocus(tests, openKey, fmt) {
  const list = focusList(tests);
  const open = list.find((a) => a.key === openKey);
  if (open) return detail(open, tests, fmt);
  if (!list.length) return `<section class="pq-card"><h2>No weak topics yet</h2><small>${tests.length ? "Your recent answers show no topic that needs special attention." : "Finish a practice test and your weak topics will appear here."}</small></section>`;

  const missed = tests.flatMap((t) => t.questions || []).filter((q) => !q.correct);
  const counts = {};
  missed.forEach((q) => { if (MISTAKES[q.mistake]) counts[q.mistake] = (counts[q.mistake] || 0) + 1; });
  const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const first = list[0];
  return `
  <section class="pq-card"><small>Start here</small><h2 class="pq-title">${esc(first.topic)}</h2>
    <small>You missed ${first.wrong} of ${first.answers}. ${list.length > 1 ? `${list.length - 1} more ${list.length === 2 ? "topic needs" : "topics need"} work after this.` : ""}</small>
    <button class="pq-main" data-k="${esc(first.key)}" onclick="quizPick('focusKey',this.dataset.k)">See what went wrong</button></section>
  ${ranked.length ? `<section class="pq-card"><h2>Your mistake types</h2>${ranked.map(([k, n]) => `<div class="pq-mix"><div class="pq-row"><span>${MISTAKES[k][0]}</span><small>${n}</small></div><div class="pq-bar"><i style="width:${(n / ranked[0][1]) * 100}%"></i></div></div>`).join("")}</section>`
    : `<small>Open a topic and mark why you missed each question to see your mistake pattern.</small>`}
  <h2 class="pq-title">All weak topics</h2>
  ${list.map((a) => {
    const right = Math.round(((a.answers - a.wrong) / a.answers) * 100);
    return `<button class="pq-card" data-k="${esc(a.key)}" onclick="quizPick('focusKey',this.dataset.k)"><span class="pq-row"><b>${esc(a.topic)}</b><span aria-hidden="true">›</span></span>
      <span class="pq-bar" style="display:block"><i style="width:${right}%;background:${tone(a)};display:block;height:100%"></i></span>
      <small>${right}% correct · ${a.wrong} of ${a.answers} missed${a.main ? " · " + MISTAKES[a.main][0].toLowerCase() : ""}</small></button>`;
  }).join("")}`;
}

// The question sent to the tutor, built from the missed answers.
export function tutorPrompt(tests, key) {
  const a = focusList(tests).find((x) => x.key === key);
  if (!a) return "";
  const missed = answersFor(tests, key).filter((q) => !q.correct).slice(0, 3);
  return `I keep making mistakes in "${a.topic}" (${a.subject}). Explain what I am misunderstanding, teach the idea simply, then give me one check question.\n\n` +
    missed.map((q, i) => `${i + 1}. ${String(q.q).slice(0, 250)}\nI chose: ${String(q.options?.[q.userAnswer] ?? "nothing").slice(0, 80)}\nCorrect: ${String(q.options?.[q.answer] ?? "").slice(0, 80)}`).join("\n");
}

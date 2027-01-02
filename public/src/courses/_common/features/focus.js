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

export function renderFocus(tests) {
  const counts = {};
  (tests || []).forEach((t) => (t.questions || []).forEach((q) => { if (!q.correct && MISTAKES[q.mistake]) counts[q.mistake] = (counts[q.mistake] || 0) + 1; }));
  const total = Object.values(counts).reduce((n, v) => n + v, 0);
  const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const list = focusList(tests).slice(0, 8);
  return `
  <section class="pq-card"><h2>Where your mistakes come from</h2>
    ${total ? ranked.map(([k, n]) => `<div class="pq-mix"><div class="pq-row"><span>${MISTAKES[k][0]}</span><small>${n} of ${total}</small></div><div class="pq-bar"><i style="width:${(n / total) * 100}%"></i></div></div>`).join("") + `<div class="pq-why"><b>Fix first:</b> ${MISTAKES[ranked[0][0]][1]}</div>`
      : "<small>Finish a test. Each wrong answer will be sorted into concept, calculation, formula, misread or guess.</small>"}
  </section>
  ${list.length ? "<h2>Topics to work on</h2>" : ""}
  ${list.map((a) => `<section class="pq-card pq-rv" style="--c:${a.status === "Weak" ? "#e5484d" : "#e0a100"}">
      <div class="pq-row"><b>${esc(a.topic)}</b><span class="pq-tag">${a.status === "Not enough data" ? "Early sign" : esc(a.status)}</span></div>
      <small>${esc(a.subject)} · ${a.wrong} of ${a.answers} wrong${a.main ? ` · mostly ${MISTAKES[a.main][0].toLowerCase()} mistakes` : ""}</small>
      ${a.main ? `<small>${MISTAKES[a.main][1]}</small>` : ""}
      <button class="pq-link" data-s="${esc(a.subjectId)}" data-c="${esc(a.chapter || "")}" data-t="${esc(a.topic)}" onclick="quizPractise(this.dataset.s,this.dataset.c,this.dataset.t)">Practise this topic ›</button>
    </section>`).join("")}`;
}

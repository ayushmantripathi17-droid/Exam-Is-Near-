// Syllabus as pages: a list of units, and one page per unit.
// Add future per-unit features inside unitPage().
import { esc } from "../../utils/helpers.js";

let openKey = null;
let listScroll = 0;

window.openUnit = (key) => {
  listScroll = window.scrollY;
  openKey = key;
  history.pushState({ view: "subjects", syl: key }, "");
  window.render();
  window.scrollTo(0, 0);
};
// Registered at load; also handles the phone's back button.
window.addEventListener("popstate", (e) => {
  openKey = e.state?.syl || null;
  setTimeout(() => { window.render(); if (!openKey) window.scrollTo(0, listScroll); }, 0);
});

// One entry per unit. Chapters sharing an official unit are combined.
function toUnits(sub, chapters) {
  const units = new Map();
  chapters.forEach((c) => {
    const name = c.group || c.name;
    const key = `${sub.id}/${c.group || c.id}`;
    const u = units.get(key) || { key, name, done: 0, total: 0, parts: [] };
    u.done += c.done;
    u.total += c.total;
    u.parts.push(c);
    units.set(key, u);
  });
  return [...units.values()];
}

const full = (u) => u.total > 0 && u.done === u.total;
const head = (u) => `<span class="st-cb ${full(u) ? "sy-ok" : ""}">${full(u) ? "✓" : ""}</span>
  <span class="st-unit-n">${esc(u.name)}</span><span class="st-unit-c">${u.done}/${u.total}</span>`;
const bar = (u) => `<div class="st-ubar"><i style="width:${u.total ? Math.round((u.done / u.total) * 100) : 0}%"></i></div>`;

function unitPage(u) {
  const body = u.parts.map((c) => `${u.parts.length > 1 ? `<h3 class="sy-sub">${esc(c.name)}</h3>` : ""}
    <div class="st-topics">${c.topics}</div>`).join("");
  return `<button type="button" class="sy-back" onclick="history.back()">‹ All units</button>
    <button type="button" class="pl-add" onclick="planAdd('topic','${u.key.split("/")[0]}','${u.parts[0].id}')">+ Schedule this unit</button>
    <div class="st-unit"><div class="sy-h">${head(u)}</div>${bar(u)}${body}</div>`;
}

export function syllabusView(sub, chapters) {
  const units = toUnits(sub, chapters);
  const current = units.find((u) => u.key === openKey);
  if (current) return { page: unitPage(current) };
  const list = units.map((u) => `<div class="st-unit">
      <button type="button" class="sy-h" data-k="${esc(u.key)}" onclick="openUnit(this.dataset.k)">
        ${head(u)}<span aria-hidden="true">›</span>
      </button>${bar(u)}
    </div>`).join("");
  return { list };
}

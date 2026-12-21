// public/src/utils/a11y.js — accessibility safety net for the legacy, template-rendered UI.
// The app builds most of its screens as HTML strings with inline onclick handlers on <div>/<span>/<li>,
// which keyboards and screen readers cannot reach. Instead of editing hundreds of templates in four
// course copies, this module fixes them as they appear:
//   1. clickable non-buttons get role="button" + tabindex="0", and Enter/Space activates them
//   2. form fields without a label get an aria-label (from placeholder / title / name)
//   3. images without alt get alt="" (decorative) so screen readers skip them instead of reading file names
// New markup should still use real <button> and <label for> elements; this only catches what slips through.

const NATIVE = /^(A|BUTTON|INPUT|SELECT|TEXTAREA|SUMMARY|LABEL|OPTION)$/;

function fixClickable(el) {
  if (NATIVE.test(el.tagName)) return;
  if (!el.hasAttribute("role")) el.setAttribute("role", "button");
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "0");
}

function fixField(el) {
  if (el.type === "hidden" || el.hasAttribute("aria-label") || el.hasAttribute("aria-labelledby")) return;
  if (el.closest("label")) return;
  if (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`)) return;
  const name = el.getAttribute("placeholder") || el.getAttribute("title") || el.getAttribute("name") || el.id;
  if (name) el.setAttribute("aria-label", name);
}

function fixImage(img) {
  if (!img.hasAttribute("alt")) img.setAttribute("alt", img.getAttribute("title") || "");
}

function enhance(root) {
  if (!root || root.nodeType !== 1) return;
  const scan = (sel, fn) => {
    if (root.matches && root.matches(sel)) fn(root);
    root.querySelectorAll(sel).forEach(fn);
  };
  scan("[onclick]", fixClickable);
  scan("input,select,textarea", fixField);
  scan("img:not([alt])", fixImage);
}

export function initA11y() {
  if (typeof document === "undefined" || window.__einA11y) return;
  window.__einA11y = true;

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const t = e.target;
    if (t && t.getAttribute && t.getAttribute("role") === "button" && !NATIVE.test(t.tagName) && t.hasAttribute("onclick")) {
      e.preventDefault(); // stop Space from scrolling the page
      t.click();
    }
  });

  const run = () => enhance(document.body);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();

  let queue = [];
  let scheduled = false;
  const flush = () => {
    scheduled = false;
    const nodes = queue;
    queue = [];
    nodes.forEach(enhance);
  };
  new MutationObserver((muts) => {
    for (const m of muts) m.addedNodes.forEach((n) => n.nodeType === 1 && queue.push(n));
    if (queue.length && !scheduled) {
      scheduled = true;
      requestAnimationFrame(flush);
    }
  }).observe(document.body || document.documentElement, { childList: true, subtree: true });
}

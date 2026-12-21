// public/src/utils/sanitize.js
// DOMPurify is bundled by Vite (npm), not loaded from a CDN, so it cannot fail to load and
// there is no window.DOMPurify to be missing. If sanitizing is somehow unsupported, we FAIL
// CLOSED: tags are dropped and only escaped text is returned, never raw HTML.
import DOMPurify from "dompurify";

const AI_OPTS = {
  ALLOWED_TAGS: ["strong", "em", "pre", "code", "div", "br", "span", "p", "ul", "ol", "li", "blockquote"],
  ALLOWED_ATTR: ["class"],
};

const escapeText = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function stripToText(html) {
  try {
    const doc = new DOMParser().parseFromString(String(html), "text/html");
    return escapeText(doc.body ? doc.body.textContent || "" : "");
  } catch (_) {
    return escapeText(String(html).replace(/<[^>]*>/g, ""));
  }
}

function clean(html, opts) {
  try {
    if (DOMPurify && DOMPurify.isSupported) return DOMPurify.sanitize(String(html), opts);
  } catch (_) {}
  return stripToText(html);
}

// AI chat output (already escaped + formatted by the app; this is the second layer).
export const sanitizeAiHtml = (html) => clean(html, AI_OPTS);
// HTML converted from an uploaded .docx by mammoth.
export const sanitizeDocHtml = (html) => clean(html, { USE_PROFILES: { html: true } });

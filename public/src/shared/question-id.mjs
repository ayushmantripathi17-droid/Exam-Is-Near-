// Generated copy of api/_lib/questionId.js.
// A 12-digit ID from the question text and its options, so old and new attempts both have one.
function fnv(text, seed) {
  let h = seed;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return String((h >>> 0) % 1000000).padStart(6, "0");
}
function questionId(q) {
  const tidy = (s) => String(s ?? "").toLowerCase().replace(/\s+/g, " ").trim();
  const text = [tidy(q?.q), ...(q?.options || []).map((o) => tidy(o).replace(/^[a-d][.)]\s*/, ""))].join("|");
  return fnv(text, 0x811c9dc5) + fnv(text, 0x050c5d1f);
}
export { questionId };

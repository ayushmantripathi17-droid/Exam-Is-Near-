// Maps a free-form label (or a question's text) to one of the syllabus topic names.
const SKIP = new Set(["the", "and", "for", "with", "from", "its", "which", "what", "following", "law", "laws", "type", "types", "concept", "introduction", "basic", "formula"]);
const words = (t) => String(t || "").toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter((w) => w.length >= 3 && !SKIP.has(w));
const same = (a, b) => a === b || (a.length >= 4 && b.length >= 4 && (a.startsWith(b) || b.startsWith(a)));

// Returns null when nothing matches, or when two topics match equally well.
export function matchTopic(label, topics) {
  const exact = topics.find((t) => t.toLowerCase() === String(label || "").trim().toLowerCase());
  if (exact) return exact;
  const have = words(label);
  const ranked = topics.map((t) => {
    const want = words(t), hit = want.filter((w) => have.some((h) => same(h, w))).length;
    return { t, hit, share: want.length ? hit / want.length : 0 };
  }).filter((x) => x.hit).sort((a, b) => b.hit - a.hit || b.share - a.share);
  if (!ranked.length || (ranked[1] && ranked[1].hit === ranked[0].hit && ranked[1].share === ranked[0].share)) return null;
  return ranked[0].t;
}

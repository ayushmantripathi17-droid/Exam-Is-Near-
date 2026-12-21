// ══════════════════════════════════════════════════════════════
// CURATED CASE LAW — keyed by "subjectId:unitId:topicIndex" (see topicRefKey() in topic-reference.js)
// Each entry: [{ name, cite, facts, holding }]
// ══════════════════════════════════════════════════════════════
// The data now lives in public/data/reference-caselaws.json (served from Hosting, cached, and fixable
// without rebuilding the app bundle). reference-data.js fills this object after the page loads.
// Only real, verified caselaws belong in that file. Do NOT bulk-fill it with generated content:
// unverified case names and citations in a law-study app are worse than no entry.

const CURATED_CASELAWS = {};

export { CURATED_CASELAWS };

if (typeof window !== "undefined") {
  Object.assign(window, { CURATED_CASELAWS });
}

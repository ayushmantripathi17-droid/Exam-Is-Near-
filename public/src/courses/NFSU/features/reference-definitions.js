// ══════════════════════════════════════════════════════════════
// CURATED DEFINITIONS — key legal terms + what a specific section/article states,
// keyed by "subjectId:unitId:topicIndex". Each entry: { items:[{term,def}], examTip? }
// ══════════════════════════════════════════════════════════════
// The data now lives in public/data/reference-definitions.json (served from Hosting, cached, and
// fixable without rebuilding the app bundle). reference-data.js fills this object after the page loads.
// Topics without an entry fall back to the "no curated reference yet" state.

const CURATED_DEFINITIONS = {};

export { CURATED_DEFINITIONS };

if (typeof window !== "undefined") {
  Object.assign(window, { CURATED_DEFINITIONS });
}

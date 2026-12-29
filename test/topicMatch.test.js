const test = require("node:test");
const assert = require("node:assert");

test("labels snap to syllabus topics, unclear ones stay unmatched", async () => {
  const { matchTopic } = await import("../public/src/shared/topic-match.mjs");
  const topics = ["Thin Lenses & Lens Formula", "Total Internal Reflection", "Dimensions & Dimensional Analysis", "Newton's First Law", "Newton's Second Law"];
  for (const label of ["Lenses", "Lens formula", "thin lens"]) assert.strictEqual(matchTopic(label, topics), topics[0]);
  assert.strictEqual(matchTopic("Find the dimensions of force", topics), topics[2]);
  assert.strictEqual(matchTopic("Newton", topics), null);
  assert.strictEqual(matchTopic("Thermodynamics", topics), null);
});

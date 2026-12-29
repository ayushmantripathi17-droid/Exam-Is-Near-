const test = require("node:test");
const assert = require("node:assert");
const { weakAreas } = require("../api/_lib/weakness");
const NOW = Date.parse("2026-12-28T00:00:00Z");
const set = (topic, days, n, correct) => ({ date: new Date(NOW - days * 86400000).toISOString(), questions: Array.from({ length: n }, () => ({ topic, correct })) });
const by = (r, t) => r.find((x) => x.topic === t);

test("ranks a weak topic first and will not judge two answers", () => {
  const r = weakAreas([set("Optics", 1, 10, false), set("Units", 1, 10, true), set("Waves", 1, 2, false)], NOW);
  assert.strictEqual(r[0].topic, "Optics");
  assert.strictEqual(r[0].status, "Weak");
  assert.strictEqual(by(r, "Units").status, "Strong");
  assert.strictEqual(by(r, "Waves").status, "Not enough data");
});
test("old strong topics ask for revision", () => {
  assert.strictEqual(weakAreas([set("Units", 40, 10, true)], NOW)[0].status, "Revise");
});
test("the app and the server score the same", async () => {
  const app = await import("../public/src/shared/weak-areas.mjs");
  const data = [set("Optics", 3, 8, false), set("Units", 30, 8, true)];
  assert.deepStrictEqual(app.weakAreas(data, NOW), weakAreas(data, NOW));
});

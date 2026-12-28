const test = require("node:test");
const assert = require("node:assert");
const id = require.resolve("../api/_lib/firebaseAdmin");
require.cache[id] = { id, filename: id, loaded: true, exports: {} };
const { analyse } = require("../api/_lib/radar");

test("finds idle days, falling scores and the weakest topic", () => {
  const quiz = (day, pct, correct) => ({ date: `2026-12-${day}T10:00:00Z`, pct, questions: [{ topic: "Optics", correct }, { topic: "Units", correct: true }] });
  const a = analyse({ quizLog_jee: [quiz("01", 90, true), quiz("02", 80, true), quiz("03", 85, true), quiz("04", 40, false), quiz("05", 30, false), quiz("06", 35, false)] }, Date.parse("2026-12-12T10:00:00Z"));
  assert.strictEqual(a.topic, "Optics");
  assert.deepStrictEqual(a.reasons, ["No study for 6 days", "Scores fell from 85% to 35%"]);
});

const test = require("node:test");
const assert = require("node:assert");
const { questionId } = require("../api/_lib/questionId");

test("IDs are 12 digits, stable, and match in app and server", async () => {
  const app = await import("../public/src/shared/question-id.mjs");
  const q = { q: "Unit of force?", options: ["A. Newton", "B. Joule", "C. Watt", "D. Pascal"] };
  assert.match(questionId(q), /^\d{12}$/);
  assert.strictEqual(app.questionId(q), questionId(q));
  assert.strictEqual(questionId({ q: " Unit of  force? ", options: ["Newton", "Joule", "Watt", "Pascal"] }), questionId(q));
  assert.notStrictEqual(questionId({ ...q, q: "Unit of work?" }), questionId(q));
});

const test = require("node:test");
const assert = require("node:assert");

// Fake Firestore doc with setDoc(..., { mergeFields }) semantics: only the listed fields are replaced.
const push = (cloud, data, fields) => { for (const k of fields) cloud[k] = data[k]; };

test("pushing from course B never erases course A's per-course copies", async () => {
  const { addPerCourseKeys, mergeFieldsFor } = await import("../public/src/core/sync-payload.js");
  const cloud = {};
  const mk = (course, log) => addPerCourseKeys({ studyLog: log, quizLog: [log], progress: { p: log }, updatedAt: 1 }, course);

  const a = mk("NEET", "neet-log");
  push(cloud, a, mergeFieldsFor(a));
  const b = mk("JEE", "jee-log");
  push(cloud, b, mergeFieldsFor(b));

  assert.strictEqual(cloud.studyLog_NEET, "neet-log", "NEET copy survived the JEE push");
  assert.strictEqual(cloud.studyLog_JEE, "jee-log");
  assert.deepStrictEqual(cloud.quizLog_NEET, ["neet-log"]);
  assert.strictEqual(cloud.studyLog, "jee-log", "shared fallback is last-writer-wins");
});

test("addPerCourseKeys skips missing fields and no-course pushes", async () => {
  const { addPerCourseKeys } = await import("../public/src/core/sync-payload.js");
  assert.deepStrictEqual(addPerCourseKeys({ studyLog: 1 }, null), { studyLog: 1 });
  const d = addPerCourseKeys({ studyLog: 1 }, "CBSE");
  assert.ok("studyLog_CBSE" in d && !("quizLog_CBSE" in d));
});

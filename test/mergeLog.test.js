const test = require("node:test");
const assert = require("node:assert");

test("unsynced sets survive an older cloud copy, cleared sets stay cleared", async () => {
  const { mergeLogs } = await import("../public/src/shared/merge-log.mjs");
  assert.deepStrictEqual(mergeLogs([{ id: 3 }, { id: 1 }], [{ id: 1 }, { id: 2 }]).map((e) => e.id), [3, 2, 1]);
  assert.deepStrictEqual(mergeLogs([], [{ id: 1 }, { id: 5 }], 4).map((e) => e.id), [5]);
});

const test = require("node:test");
const assert = require("node:assert");
const store = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), key: (i) => [...m.keys()][i], get length() { return m.size; } }; };

test("new data syncs without editing sync lists, newest wins", async () => {
  const s = await import("../public/src/core/synced.mjs");
  const phone = store(), laptop = store();
  s.writeSynced("goals", ["a"], phone);
  s.applySynced(s.collectSynced(phone), laptop);
  assert.deepStrictEqual(s.readSynced("goals", null, laptop), ["a"]);
  s.applySynced({ x_goals: { v: '["old"]', t: 1 } }, laptop);
  assert.deepStrictEqual(s.readSynced("goals", null, laptop), ["a"]);
});

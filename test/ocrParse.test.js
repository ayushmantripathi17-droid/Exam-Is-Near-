const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");

test("short subject names are matched, in column order", async () => {
  global.window = {};
  const { parseTimetable } = await import("data:text/javascript," + encodeURIComponent(fs.readFileSync("public/src/courses/NFSU/features/ocr.js", "utf8")));
  const subs = ["Constitutional Law I", "Law of Crimes I", "Law of Contract I", "Family Law I", "Operating System Concepts", "Web Programming"].map((name, id) => ({ id, name }));
  const rows = parseTimetable("9:00 10:00 11:00\nMon Crimes Consti OSC", subs);
  assert.deepStrictEqual(rows.map((r) => [r.subId, r.time]), [[1, "09:00"], [0, "10:00"], [4, "11:00"]]);
  assert.strictEqual(parseTimetable("Tue 09:00 Law of Contract", subs)[0].subId, 2);
  assert.strictEqual(parseTimetable("Tue 09:00 lunch break", subs).length, 0);
});

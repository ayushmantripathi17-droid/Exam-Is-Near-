const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const load = () => import("data:text/javascript," + encodeURIComponent(fs.readFileSync("public/src/courses/NFSU/features/tt-history.js", "utf8")));
const c = (sub) => ({ time: "09:30", sub });

test("a new timetable leaves earlier dates alone, and holidays are not counted", async () => {
  const h = await load();
  const d = { tt: { Mon: [c("A")] }, ttSince: "2026-07-01" };
  const before = d.tt;
  d.tt = { Mon: [c("B"), c("B")] };
  h.recordChange(d, before, { today: "2026-08-10" });
  // Mondays 3 Aug (old), 10, 17 (new), 24 (holiday)
  d.holidays = { "2026-08-24": 1 };
  assert.deepStrictEqual(h.countClasses(d, "2026-08-01", "2026-08-24"), { A: 1, B: 4 });
});

test("first-day entry and corrections do not create history", async () => {
  const h = await load();
  const d = { tt: {} };
  d.tt = { Mon: [c("A")] };
  h.recordChange(d, {}, { today: "2026-08-10" });
  const one = d.tt;
  d.tt = { Mon: [c("A"), c("B")] };
  h.recordChange(d, one, { today: "2026-08-10" });
  h.recordChange(d, one, { today: "2026-09-01", fix: true });
  assert.strictEqual(d.ttHist, undefined);
});

const test = require("node:test");
const assert = require("node:assert");

test("formulas are found; code and money are left alone", async () => {
  const { splitMath } = await import("../public/src/utils/ai-math.mjs");
  const r = splitMath("Law $\\vec{F} = m\\vec{a}$ and $$E=mc^2$$ cost $5 or $10, `$x$`");
  assert.deepStrictEqual(r.math.map((m) => [m.tex, m.block]), [["\\vec{F} = m\\vec{a}", false], ["E=mc^2", true]]);
  assert.ok(r.text.includes("$5 or $10, `$x$`"));
});

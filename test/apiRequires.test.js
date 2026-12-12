// Every relative require() under api/ must point at a file that exists in the repo.
// (A deploy once crashed because api/admin.js required ./_lib/quotaRules.js, which was not in git.)
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

test("all relative requires in api/ resolve", () => {
  const missing = [];
  for (const file of walk(path.join(__dirname, "..", "api")).filter((f) => f.endsWith(".js"))) {
    for (const m of fs.readFileSync(file, "utf8").matchAll(/require\(\s*["'](\.[^"']+)["']\s*\)/g)) {
      const t = path.resolve(path.dirname(file), m[1]);
      if (![t, t + ".js", path.join(t, "index.js")].some((p) => fs.existsSync(p) && fs.statSync(p).isFile())) missing.push(`${path.relative(process.cwd(), file)} -> ${m[1]}`);
    }
  }
  assert.deepStrictEqual(missing, []);
});

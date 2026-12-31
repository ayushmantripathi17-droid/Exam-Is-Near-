const test = require("node:test");
const assert = require("node:assert");
const { cleanOffer } = require("../api/_lib/offer");

test("offer links and images are restricted", () => {
  assert.strictEqual(cleanOffer({ title: "Diwali", link: "/signin.html", anim: "lights", on: true }).anim, "lights");
  for (const link of ["javascript:alert(1)", "//evil.example", "http://x.in"]) assert.throws(() => cleanOffer({ title: "a", link }), /link/i);
  assert.throws(() => cleanOffer({ title: "a", image: "https://x.in/a.png" }), /image/i);
  assert.throws(() => cleanOffer({ on: true }), /title/i);
  assert.throws(() => cleanOffer({ title: "a", start: "2027-01-05", end: "2027-01-01" }), /date/i);
});

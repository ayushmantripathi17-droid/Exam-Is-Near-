const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");

test("a user's address never carries another person's uid", async () => {
  const r = await import("data:text/javascript," + encodeURIComponent(fs.readFileSync("public/src/core/user-path.js", "utf8")));
  r.setUserId("k3JdPq9XbT2mLw7RfN5sVc1HyA8e");
  assert.strictEqual(r.ownPath("/u/someoneElse123/nfsu/goals"), "/u/k3JdPq9XbT2mLw7RfN5sVc1HyA8e/nfsu/goals");
  assert.strictEqual(r.ownPath("/"), "/u/k3JdPq9XbT2mLw7RfN5sVc1HyA8e");
  r.setUserId(null);
  assert.strictEqual(r.ownPath("/u/someoneElse123"), "/app"); // signed-out home
  assert.strictEqual(r.stripUser("/app"), "/");
});

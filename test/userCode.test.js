const test = require("node:test");
const assert = require("node:assert");
const { userCode } = require("../api/_lib/userCode");

test("app and server build the same ID from name and uid", async () => {
  const app = await import("../public/src/shared/user-id.mjs");
  for (let i = 0; i < 2000; i++) assert.strictEqual(app.userCode("u" + i, "Ayush"), userCode("u" + i, "Ayush"));
  assert.match(userCode("u1", "Ayushman Tripathi"), /^AY\d{8}$/);
  assert.match(userCode("u1", ""), /^XX\d{8}$/);
  assert.strictEqual(app.courseUserId("u1", "Ayush", "nfsu3"), "ARK-NFSU3-" + userCode("u1", "Ayush"));
});

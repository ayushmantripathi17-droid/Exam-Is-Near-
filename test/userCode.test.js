const test = require("node:test");
const assert = require("node:assert");
const { userCode } = require("../api/_lib/userCode");

test("app and server give each user the same ID", async () => {
  const app = await import("../public/src/shared/user-id.mjs");
  const ids = new Set();
  for (let i = 0; i < 2000; i++) {
    const uid = "user" + i, id = userCode(uid);
    assert.strictEqual(app.userCode(uid), id);
    assert.match(id, /^AS-[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}$/);
    ids.add(id);
  }
  assert.strictEqual(ids.size, 2000);
});

test("the course tag is added without changing the code", async () => {
  const { courseUserId, userCode: base } = await import("../public/src/shared/user-id.mjs");
  for (const [course, tag] of [["jee", "JEE"], ["nfsu", "NFSU2"], ["nfsu3", "NFSU3"], ["cbse12", "CBSE12"], ["nfsu_xab", "NFSU"], ["x_ab", "GEN"], [null, "GEN"]])
    assert.strictEqual(courseUserId("u1", course), base("u1").replace("AS-", `AS-${tag}-`));
});

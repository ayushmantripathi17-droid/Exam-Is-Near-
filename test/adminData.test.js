const test = require("node:test");
const assert = require("node:assert");
const id = require.resolve("../api/_lib/firebaseAdmin");
require.cache[id] = { id, filename: id, loaded: true, exports: { firestore: () => ({ doc: () => { throw new Error("reached database"); } }) } };
const make = require("../api/_lib/adminData");
const actions = make(async () => {});

test("locked collections cannot be saved or deleted", async () => {
  for (const c of ["payments", "payment_logs", "admin_audit", "coupons"]) {
    await assert.rejects(actions.dbSave({ path: c + "/a", data: {} }), /read-only/);
    await assert.rejects(actions.dbDelete({ path: c + "/a" }), /read-only/);
  }
});
test("a whole collection cannot be deleted", async () => {
  await assert.rejects(actions.dbDelete({ path: "users" }), /Pick a document/);
});
test("notification needs a title and message", async () => {
  await assert.rejects(actions.broadcast({ title: "x" }), /required/);
});
test("retention counts only users old enough", () => {
  const r = make.retentionOf([
    { joined: 90, lastSeen: 99, practised: true, days: new Set([91]) },
    { joined: 99, lastSeen: 99, practised: false, days: new Set() },
  ], 100);
  assert.deepStrictEqual(r, { signups: 2, practised: 1, d1: 1, d1Of: 1, d7: 1, d7Of: 1 });
});

test("AI report falls back to Gemini and reports why both failed", async () => {
  const real = global.fetch;
  process.env.GROQ_API_KEY = process.env.GEMINI_API_KEY = "test";
  const reply = (ok, body) => ({ ok, status: ok ? 200 : 401, json: async () => body });
  global.fetch = async (url) => url.includes("groq") ? reply(false, { error: { message: "Invalid API Key" } }) : reply(true, { candidates: [{ content: { parts: [{ text: "ok" }] } }] });
  assert.strictEqual(await make.askAI("s", "u"), "ok");
  global.fetch = async () => reply(false, { error: { message: "Invalid API Key" } });
  await assert.rejects(make.askAI("s", "u"), /Groq 401: Invalid API Key \| Gemini 401/);
  global.fetch = real;
});

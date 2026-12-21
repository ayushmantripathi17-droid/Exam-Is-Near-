// Role -> action map for api/admin.js: nobody gets an action that doesn't exist, and the
// narrow roles stay narrow (content cannot touch users or money; support cannot grant Pro).
const test = require("node:test");
const assert = require("node:assert");

// firebaseAdmin initialises on require, so stub it before loading the handler.
const Module = require("module");
const orig = Module._load;
Module._load = function (req, ...a) {
  if (/firebaseAdmin$/.test(req)) return { firestore: () => ({}), auth: () => ({}) };
  if (/\/auth$/.test(req)) return { verifyToken: async () => null };
  if (/\/cors$/.test(req)) return { handleCORS: () => false };
  return orig.call(this, req, ...a);
};
const handler = require("../api/admin.js");
Module._load = orig;
const { _PERMS: PERMS, _actions: ACTIONS } = handler;

test("every permitted action exists", () => {
  for (const [role, list] of Object.entries(PERMS))
    for (const a of list) assert.ok(ACTIONS.includes(a), `${role} lists unknown action '${a}'`);
});
test("content role has no user-data or money access", () => {
  for (const a of ["listUsers", "getUser", "grantPro", "revokePro", "payments", "logs", "deleteUser", "setBan", "stats"])
    assert.ok(!PERMS.content.includes(a), `content must not run ${a}`);
  assert.ok(PERMS.content.includes("inbox") && PERMS.content.includes("resolveNote"));
});
test("support can read and ban but not grant, revoke or delete", () => {
  assert.ok(PERMS.support.includes("setBan") && PERMS.support.includes("inbox"));
  for (const a of ["grantPro", "revokePro", "deleteUser", "saveCoupon", "setMaintenance"]) assert.ok(!PERMS.support.includes(a));
});
test("only super can delete users or manage coupons", () => {
  for (const a of ["deleteUser", "saveCoupon", "toggleCoupon", "deleteCoupon"]) {
    assert.ok(PERMS.super.includes(a));
    assert.ok(!PERMS.admin.includes(a));
  }
});

// Guards against the outage where firebase-admin v14 (no namespaced API) was installed:
// every file in api/ crashed on load with "Cannot read properties of undefined (reading 'length')".
const test = require("node:test");
const assert = require("node:assert");
const { generateKeyPairSync } = require("node:crypto");

test("firebase-admin initialises with the namespaced API used by api/", () => {
  const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048, privateKeyEncoding: { type: "pkcs8", format: "pem" }, publicKeyEncoding: { type: "spki", format: "pem" } });
  process.env.FIREBASE_SERVICE_ACCOUNT = JSON.stringify({
    type: "service_account", project_id: "test", private_key_id: "1", private_key: privateKey,
    client_email: "t@test.iam.gserviceaccount.com", client_id: "1",
  });
  const admin = require("../api/_lib/firebaseAdmin.js");
  assert.ok(Array.isArray(admin.apps) && admin.apps.length === 1, "admin.apps must exist (firebase-admin <= 13)");
  assert.strictEqual(typeof admin.firestore, "function");
  assert.strictEqual(typeof admin.auth, "function");
  assert.ok(admin.firestore.FieldValue, "admin.firestore.FieldValue must exist");
});

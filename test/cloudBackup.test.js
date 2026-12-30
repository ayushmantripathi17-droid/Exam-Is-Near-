const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");

const box = new Map();
global.localStorage = { getItem: (k) => (box.has(k) ? box.get(k) : null), setItem: (k, v) => box.set(k, String(v)), removeItem: (k) => box.delete(k) };
const load = () => import("data:text/javascript," + encodeURIComponent(fs.readFileSync("public/src/core/cloud-backup.js", "utf8")));

test("backs up, restores a cleared device, and asks before overwriting", async () => {
  const b = await load();
  let cloud = null, asked = 0, answer = false;
  const io = { uid: "u1", read: async () => cloud, write: async (d) => { cloud = d; }, ask: () => { asked++; return answer; }, restored: () => {}, every: 0 };
  box.set("ein_owner", "u1");
  box.set("nfsu_campus_v1", JSON.stringify({ tt: { Mon: [1] }, ttimg: "big" }));
  await b.startBackup(io);
  assert.ok(cloud.data.includes("tt") && !cloud.data.includes("big"));

  box.clear(); box.set("ein_owner", "u1"); box.set("nfsu_campus_v1", "{}"); // a fresh install
  await b.startBackup(io);
  assert.strictEqual(JSON.parse(box.get("nfsu_campus_v1")).tt.Mon[0], 1);

  cloud = { data: JSON.stringify({ nfsu_campus_v1: '{"tt":{"Mon":[2]}}' }), updatedAt: cloud.updatedAt + 1 }; // another phone
  box.set("nfsu_campus_v1", '{"tt":{"Mon":[3]}}'); // and a change here
  answer = false;
  await b.recheck();
  assert.strictEqual(asked, 1);
  assert.ok(cloud.data.includes('[3]'));
  b.stopBackup();
});

test("another account's data is never uploaded", async () => {
  const b = await load();
  let wrote = false;
  box.clear(); box.set("ein_owner", "someoneElse"); box.set("nfsu_campus_v1", "{}");
  await b.startBackup({ uid: "u1", read: async () => null, write: async () => { wrote = true; }, ask: () => true, restored: () => {}, every: 0 });
  assert.strictEqual(wrote, false);
  b.stopBackup();
});

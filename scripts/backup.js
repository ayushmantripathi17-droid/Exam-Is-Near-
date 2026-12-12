#!/usr/bin/env node
// scripts/backup.js — dumps Firestore to local JSON-lines files (the free plan has no managed exports).
//
//   FIREBASE_SERVICE_ACCOUNT='<json or base64>' node scripts/backup.js
//   ... --out backups/2026-12-07     (default: backups/<today>)
//   ... --only proUsers,payments     (default: every top-level collection)
//   ... --skip usage,payment_logs    (leave out noisy collections to save reads)
//
// One file per collection (<name>.jsonl, one document per line: {"_id","_path",...fields}). Sub-collections
// the app uses (user-files/*/files, coupons/*/redemptions) are included through collection-group reads.
//
// COST: one Firestore read per document. The free plan allows 50K reads a day, so run it when the
// database is small or use --only. SECURITY: the output contains personal data (emails, payments).
// Keep it OFF this public GitHub repo (backups/ is git-ignored) and out of public CI artifacts.

"use strict";
const fs = require("fs");
const path = require("path");
const admin = require("../api/_lib/firebaseAdmin");
const db = admin.firestore();

const args = process.argv.slice(2);
const flag = (n) => {
  const i = args.indexOf(n);
  return i >= 0 ? args[i + 1] : null;
};
const today = new Date().toISOString().slice(0, 10);
const outDir = flag("--out") || path.join("backups", today);
const only = flag("--only") ? flag("--only").split(",") : null;
const skip = new Set((flag("--skip") || "").split(",").filter(Boolean));

// Firestore Timestamps, GeoPoints and references are not plain JSON; flatten them.
function plain(v) {
  if (v === null || typeof v !== "object") return v;
  if (typeof v.toDate === "function") return { _type: "timestamp", iso: v.toDate().toISOString() };
  if (v.path && v.firestore) return { _type: "ref", path: v.path };
  if (Array.isArray(v)) return v.map(plain);
  if (typeof v.latitude === "number" && typeof v.longitude === "number" && Object.keys(v).length <= 3) return { _type: "geo", lat: v.latitude, lng: v.longitude };
  const o = {};
  for (const k of Object.keys(v)) o[k] = plain(v[k]);
  return o;
}

async function dump(label, query) {
  const file = path.join(outDir, label.replace(/[^\w.-]/g, "_") + ".jsonl");
  const stream = fs.createWriteStream(file);
  let n = 0;
  await new Promise((resolve, reject) => {
    query
      .stream()
      .on("data", (doc) => {
        stream.write(JSON.stringify({ _id: doc.id, _path: doc.ref.path, ...plain(doc.data()) }) + "\n");
        n++;
      })
      .on("error", reject)
      .on("end", resolve);
  });
  await new Promise((r) => stream.end(r));
  console.log(String(n).padStart(7), "docs ->", file);
  return n;
}

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  let total = 0;
  const cols = (await db.listCollections()).map((c) => c.id);
  for (const id of cols) {
    if (only && !only.includes(id)) continue;
    if (skip.has(id)) continue;
    total += await dump(id, db.collection(id));
  }
  for (const [label, group] of [["user-files__files", "files"], ["coupons__redemptions", "redemptions"]]) {
    if (only && !only.includes(label)) continue;
    if (skip.has(label)) continue;
    total += await dump(label, db.collectionGroup(group));
  }
  fs.writeFileSync(path.join(outDir, "_manifest.json"), JSON.stringify({ createdAt: new Date().toISOString(), collections: cols, totalDocs: total }, null, 2));
  console.log(`done: ${total} documents in ${outDir}`);
  process.exit(0);
})().catch((e) => {
  console.error("backup failed:", e.message);
  process.exit(1);
});

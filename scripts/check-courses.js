#!/usr/bin/env node
// scripts/check-courses.js — keeps the four course folders from drifting back into copies.
//   1. A file that is byte-identical in two or more course folders should live in courses/_common/.
//   2. A file that exists in _common must not also exist in a course folder (it would shadow nothing
//      and just rot).
// Runs in `npm run lint` and CI. Syllabus data files are course-specific by nature and are ignored
// (anything under a "Syllabus" folder, and each course's index.js).
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.join(__dirname, "..", "public", "src", "courses");
const courses = fs.readdirSync(ROOT).filter((d) => d !== "_common" && fs.statSync(path.join(ROOT, d)).isDirectory());

function walk(dir, base = dir, out = []) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p, base, out);
    else if (f.endsWith(".js")) out.push(path.relative(base, p));
  }
  return out;
}

const common = new Set(walk(path.join(ROOT, "_common")).map((r) => r.split(path.sep).join("/")));
const byHash = new Map();
const problems = [];

for (const c of courses) {
  for (const rel of walk(path.join(ROOT, c))) {
    const key = rel.split(path.sep).join("/");
    if (key === "index.js" || /(^|\/)Syllabus\//.test(key)) continue;
    if (common.has(key)) problems.push(`${c}/${key} also exists in _common/ (delete the course copy)`);
    const h = crypto.createHash("md5").update(fs.readFileSync(path.join(ROOT, c, rel))).digest("hex");
    const id = key + ":" + h;
    byHash.set(id, [...(byHash.get(id) || []), c]);
  }
}
for (const [id, cs] of byHash) {
  if (cs.length > 1) problems.push(`${id.split(":")[0]} is identical in ${cs.join(", ")}: move it to courses/_common/`);
}

if (problems.length) {
  console.error("Course duplication check failed:\n - " + problems.join("\n - "));
  process.exit(1);
}
console.log(`course check ok (${courses.join(", ")}; ${common.size} shared files in _common)`);

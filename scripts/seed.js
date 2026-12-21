#!/usr/bin/env node
// scripts/seed.js — makes a NEW Firebase project work without clicking around the console.
// Idempotent: it only creates documents that do not exist yet and never overwrites live data.
//
//   FIREBASE_SERVICE_ACCOUNT='<json or base64>' node scripts/seed.js
//   ... --admin teammate@gmail.com:support      (adds an adminRoles entry; roles: content|support|admin)
//   ... --exams exams.json                      (array of { subjectId, courseId, subjectName, date })
//
// What it creates: app_config/maintenance (off), app_config/announcement (inactive),
// and optionally adminRoles + exam_schedule. The super admin needs no document: they are
// recognised by email in api/admin.js and firestore.rules.

"use strict";
const fs = require("fs");
const admin = require("../api/_lib/firebaseAdmin");
const db = admin.firestore();

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : null;
};

async function createIfMissing(ref, data, label) {
  try {
    await ref.create(data);
    console.log("created ", label);
  } catch (e) {
    if (e.code === 6) console.log("exists  ", label, "(left unchanged)");
    else throw e;
  }
}

(async () => {
  const now = Date.now();
  await createIfMissing(db.collection("app_config").doc("maintenance"), { enabled: false, message: "", updatedAt: now, updatedBy: "seed" }, "app_config/maintenance");
  await createIfMissing(db.collection("app_config").doc("announcement"), { active: false, updatedAt: now, updatedBy: "seed" }, "app_config/announcement");

  const adminArg = flag("--admin");
  if (adminArg) {
    const [email, role] = adminArg.split(":");
    if (!email || !["content", "support", "admin"].includes(role)) throw new Error("--admin needs email:role (content|support|admin)");
    await createIfMissing(
      db.collection("adminRoles").doc(email.toLowerCase().replace(/\./g, "_")),
      { email: email.toLowerCase(), role, active: true, createdAt: now, createdBy: "seed" },
      `adminRoles/${email}`
    );
  }

  const examsFile = flag("--exams");
  if (examsFile) {
    const exams = JSON.parse(fs.readFileSync(examsFile, "utf8"));
    for (const e of exams) {
      if (!/^[\w.-]{1,80}$/.test(e.subjectId || "") || !e.subjectName || !e.date) throw new Error("bad exam entry: " + JSON.stringify(e));
      await createIfMissing(
        db.collection("exam_schedule").doc(e.subjectId),
        { id: e.subjectId, courseId: e.courseId || "", subjectName: e.subjectName, date: e.date, updatedAt: now },
        `exam_schedule/${e.subjectId}`
      );
    }
  }
  console.log("done");
  process.exit(0);
})().catch((e) => {
  console.error("seed failed:", e.message);
  process.exit(1);
});

"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");

const read = (n) => JSON.parse(fs.readFileSync(path.join(__dirname, "..", "public", "data", n), "utf8"));
const KEY = /^[\w-]+:[\w-]+:\d+$/; // subjectId:unitId:topicIndex, see topicRefKey()

test("reference-caselaws.json: versioned, well-keyed, every case has a name and citation", () => {
  const j = read("reference-caselaws.json");
  assert.match(j.version, /^\d{4}-\d{2}-\d{2}$/);
  const keys = Object.keys(j.data);
  assert.ok(keys.length > 0);
  for (const k of keys) {
    assert.match(k, KEY, "bad key " + k);
    assert.ok(Array.isArray(j.data[k]) && j.data[k].length > 0, k + " is empty");
    for (const c of j.data[k]) {
      assert.ok(c.name && c.name.trim(), k + ": case without a name");
      assert.ok(c.cite && c.cite.trim(), k + ": " + c.name + " has no citation");
    }
  }
});

test("reference-definitions.json: versioned, well-keyed, every item has a term and a definition", () => {
  const j = read("reference-definitions.json");
  assert.match(j.version, /^\d{4}-\d{2}-\d{2}$/);
  for (const [k, v] of Object.entries(j.data)) {
    assert.match(k, KEY, "bad key " + k);
    assert.ok(Array.isArray(v.items) && v.items.length > 0, k + " has no items");
    for (const it of v.items) {
      assert.ok(it.term && it.term.trim(), k + ": item without a term");
      assert.ok(it.def && it.def.trim(), k + ": " + it.term + " has no definition");
    }
  }
});

test("a case is not listed twice under the same topic", () => {
  const j = read("reference-caselaws.json");
  for (const [k, list] of Object.entries(j.data)) {
    const names = list.map((c) => c.name.trim().toLowerCase());
    assert.equal(new Set(names).size, names.length, "duplicate case under " + k);
  }
});

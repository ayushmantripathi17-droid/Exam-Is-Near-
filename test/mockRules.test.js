"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");

const load = () => import("../public/src/shared/mock-rules.mjs");
const Q = { q: "2+2?", opts: ["4", "3", "5", "22"], ans: 0, sub: "Maths" };

test("shuffle keeps the correct answer pointing at the same text, for any ordering", async () => {
  const { shuffleQuestion } = await load();
  for (let n = 0; n < 500; n++) {
    const s = shuffleQuestion(Q, 0, "jee");
    assert.equal(s.opts[s.ans], "4");
    assert.deepEqual([...s.opts].sort(), [...Q.opts].sort());
  }
});

test("shuffle no longer leaves the right answer in position A every time", async () => {
  const { shuffleQuestion } = await load();
  const positions = new Set();
  for (let n = 0; n < 200; n++) positions.add(shuffleQuestion(Q, 0, "neet").ans);
  assert.ok(positions.size > 1, "answer position never changed");
});

test("shuffle does not mutate the source question and sets a stable id", async () => {
  const { shuffleQuestion } = await load();
  const before = JSON.stringify(Q);
  const s = shuffleQuestion(Q, 4, "neet");
  assert.equal(JSON.stringify(Q), before);
  assert.equal(s.qid, "neet-5");
});

test("scoring: +4 right, -1 wrong, 0 skipped, per subject", async () => {
  const { scoreMock } = await load();
  const qs = [
    { ans: 1, sub: "Physics" },
    { ans: 0, sub: "Physics" },
    { ans: 2, sub: "Maths" },
    { ans: 3, sub: "Maths" },
  ];
  const r = scoreMock(qs, [1, 3, 2]); // right, wrong, right, skipped
  assert.deepEqual({ c: r.correct, w: r.wrong, s: r.skip }, { c: 2, w: 1, s: 1 });
  assert.equal(r.score, 7);
  assert.equal(r.maxScore, 16);
  assert.deepEqual(r.bySubject, { Physics: 3, Maths: 4 });
});

test("a perfect or empty attempt scores as expected", async () => {
  const { scoreMock } = await load();
  const qs = [{ ans: 0, sub: "A" }, { ans: 1, sub: "A" }];
  assert.equal(scoreMock(qs, [0, 1]).score, 8);
  assert.equal(scoreMock(qs, []).score, 0);
  assert.equal(scoreMock(qs, [1, 0]).score, -2);
});

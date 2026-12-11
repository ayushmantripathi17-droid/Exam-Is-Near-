// public/src/shared/mock-rules.mjs — pure mock-test rules (no DOM, no Firebase) so they can be unit-tested.

// The answer key lists the right option first, so every attempt shuffles each question's options
// (otherwise "always pick A" would score 100%). `ans` is re-pointed at the right option's new index.
// qid stays stable per question for "Report this question". `rand` is injectable for tests.
export function shuffleQuestion(q, idx, exam, rand = Math.random) {
  const order = q.opts.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { ...q, qid: exam + "-" + (idx + 1), opts: order.map((i) => q.opts[i]), ans: order.indexOf(q.ans) };
}

// +4 correct, -1 wrong, 0 skipped (the NEET/JEE marking scheme the app already used).
export function scoreMock(qs, answers) {
  let correct = 0, wrong = 0, skip = 0;
  const bySubject = {};
  qs.forEach((q, i) => {
    const a = answers[i];
    if (bySubject[q.sub] === undefined) bySubject[q.sub] = 0;
    if (a === undefined || a === null) skip++;
    else if (a === q.ans) { correct++; bySubject[q.sub] += 4; }
    else { wrong++; bySubject[q.sub] -= 1; }
  });
  return { correct, wrong, skip, score: correct * 4 - wrong, maxScore: qs.length * 4, bySubject };
}

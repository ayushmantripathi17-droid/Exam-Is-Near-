// Generated copy of api/_lib/weakness.js for the app. test/weakness.test.js checks they match.
// Weak-area scoring. Every number below can be traced to the student's own answers.
const DAY = 86400000;
const HALF_LIFE = 30;  // days: a 30-day-old answer counts half as much as today's
const PRIOR = 4;       // start each topic with 4 answers' worth of the student's own average
const GUESS = 0.25;    // four options: 25% correct is what pure guessing gives
const MIN_ANSWERS = 5; // below this we do not judge
// Missing an easy question says more than missing a hard one, and the reverse for a correct answer.
const FACTOR = { true: { easy: 0.8, medium: 1, hard: 1.2 }, false: { easy: 1.2, medium: 1, hard: 0.8 } };

function weakAreas(quizzes, now = Date.now()) {
  const topics = new Map();
  let allRight = 0, all = 0;
  for (const quiz of quizzes || []) {
    const at = Date.parse(quiz.date);
    if (!Number.isFinite(at)) continue;
    for (const x of quiz.questions || []) {
      const name = String(x.topic || "").trim();
      if (!name) continue;
      const key = `${quiz.subjectName || ""}|${name.toLowerCase()}`, ok = x.correct === true;
      const w = 0.5 ** (Math.max(0, now - at) / DAY / HALF_LIFE);
      const value = w * (FACTOR[ok][String(x.difficulty).toLowerCase()] || 1);
      if (!topics.has(key)) topics.set(key, { topic: name, subject: quiz.subjectName || "", subjectId: quiz.subject, chapter: quiz.chapter, answers: [], right: 0, wrong: 0, weight: 0 });
      const t = topics.get(key);
      t.answers.push({ at, ok });
      t.weight += w;
      t[ok ? "right" : "wrong"] += value;
      all += value;
      if (ok) allRight += value;
    }
  }
  const base = all ? allRight / all : 0.6;
  const share = (a) => a.filter((x) => x.ok).length / a.length;
  return [...topics.values()].map((t) => {
    const a = t.answers.sort((x, y) => x.at - y.at), n = a.length, half = Math.floor(n / 2);
    const p = (t.right + PRIOR * base) / (t.right + t.wrong + PRIOR);
    const mastery = Math.round(Math.max(0, (p - GUESS) / (1 - GUESS)) * 100);
    const change = n >= 6 ? share(a.slice(-half)) - share(a.slice(0, half)) : 0;
    const trend = change >= 0.15 ? "improving" : change <= -0.15 ? "slipping" : "steady";
    const idle = Math.floor((now - a[n - 1].at) / DAY);
    const status = n < MIN_ANSWERS ? "Not enough data" : mastery < 45 ? "Weak" : mastery < 70 ? "Shaky" : idle > 21 ? "Revise" : "Strong";
    // Gap, scaled down when evidence is thin, adjusted for the direction of travel.
    const priority = n < MIN_ANSWERS ? 0 : Math.round((100 - mastery) * (t.weight / (t.weight + PRIOR)) * (trend === "slipping" ? 1.2 : trend === "improving" ? 0.8 : 1));
    const wrong = a.filter((x) => !x.ok).length;
    const action = { Weak: "Relearn the concept, then 10 easy questions", Shaky: "Practise 10 mixed questions", Revise: "Quick revision set", Strong: "No action", "Not enough data": `Answer ${MIN_ANSWERS - n} more` }[status];
    return { topic: t.topic, subject: t.subject, subjectId: t.subjectId, chapter: t.chapter, answers: n, wrong, mastery, trend, status, priority, action, why: `${wrong} of ${n} wrong, ${trend}, last tried ${idle} days ago` };
  }).sort((a, b) => b.priority - a.priority || b.wrong - a.wrong);
}
export { weakAreas };

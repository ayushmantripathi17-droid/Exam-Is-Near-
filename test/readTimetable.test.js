const test = require("node:test");
const assert = require("node:assert");
const { parseInput, readTimetable } = require("../api/_lib/readTimetable");

test("file checks", () => {
  assert.ok(parseInput({ mime: "text/html", data: "x" }).error);
  assert.ok(parseInput({ mime: "application/pdf", data: "x".repeat(5e6) }).error);
});

test("only well-formed rows and known subjects come back", async () => {
  const reply = { subjects: { P2: { name: "Family Law II", app: "Made up" } }, groups: [{ name: "Sem 4", rows: [["Mon", "09:30", "P2"], ["Sun", "9", "x"]] }] };
  const fake = async () => ({ ok: true, json: async () => ({ candidates: [{ content: { parts: [{ text: JSON.stringify(reply) }] } }] }) });
  const out = await readTimetable(parseInput({ mime: "application/pdf", data: "eA==", subjects: ["Family Law I"] }), "k", fake);
  assert.deepStrictEqual(out.body.groups[0].rows, [{ day: "Mon", time: "09:30", subject: "Family Law II", room: "", app: "" }]);
});

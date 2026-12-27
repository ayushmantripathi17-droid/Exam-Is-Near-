// A short ID shown on the profile, derived from the account uid, so nothing needs storing.
// api/_lib/userCode.js must give the same result (test/userCode.test.js checks this).
const CHARS = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
function part(uid, seed) {
  let h = seed;
  for (let i = 0; i < uid.length; i++) h = Math.imul(h ^ uid.charCodeAt(i), 16777619);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b); h ^= h >>> 13;
  return [0, 5, 10, 15].map((s) => CHARS[(h >>> s) & 31]).join("");
}
export const userCode = (uid) => `AS-${part(uid, 0x811c9dc5)}-${part(uid, 0x01000193)}`;

// The course tag changes with the selected course; the rest of the ID never changes.
export function courseTag(course) {
  const c = String(course || "");
  if (c === "nfsu") return "NFSU2";
  if (/^(nfsu[1-8]|jee|neet|cbse1[012])$/.test(c)) return c.toUpperCase();
  return c.startsWith("nfsu") ? "NFSU" : "GEN"; // courses added from the console, or none chosen
}
export const courseUserId = (uid, course) => userCode(uid).replace("AS-", `AS-${courseTag(course)}-`);

export function userIdCard(user) {
  if (!user?.uid) return "";
  const id = courseUserId(user.uid, localStorage.getItem("activeCourse"));
  return `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid rgba(127,127,127,.35);border-radius:14px;padding:10px 14px;margin-bottom:12px">
    <span>Your ID<br><b style="font-size:17px;user-select:all">${id}</b></span>
    <button type="button" style="min-height:40px;padding:8px 14px;border-radius:10px;cursor:pointer" onclick="navigator.clipboard.writeText('${id}').then(()=>showToast('ID copied','success'))">Copy</button></div>`;
}

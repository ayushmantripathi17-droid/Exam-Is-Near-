// Two letters of the user’s name + eight digits from the account uid.
function hash(uid) {
  let h = 0x811c9dc5;
  for (let i = 0; i < uid.length; i++) h = Math.imul(h ^ uid.charCodeAt(i), 16777619);
  return h >>> 0;
}
const letters = (name) => (String(name || "").normalize("NFKD").replace(/[^A-Za-z]/g, "").toUpperCase() + "XX").slice(0, 2);
export const userCode = (uid, name) => `${letters(name)}${String(hash(uid) % 100000000).padStart(8, "0")}`;
// The course tag changes with the selected course; the rest of the ID never changes.
export function courseTag(course) {
  const c = String(course || "");
  if (c === "nfsu") return "NFSU2";
  if (/^(nfsu[1-8]|jee|neet|cbse1[012])$/.test(c)) return c.toUpperCase();
  return c.startsWith("nfsu") ? "NFSU" : "GEN"; // courses added from the console, or none chosen
}
export const courseUserId = (uid, name, course) => `ARK-${courseTag(course)}-${userCode(uid, name)}`;

export function userIdCard(user) {
  if (!user?.uid) return "";
  const id = courseUserId(user.uid, user.displayName || user.email, localStorage.getItem("activeCourse"));
  return `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid rgba(127,127,127,.35);border-radius:14px;padding:10px 14px;margin-bottom:12px">
    <span>Your ID<br><b style="font-size:17px;user-select:all">${id}</b></span>
    <button type="button" style="min-height:40px;padding:8px 14px;border-radius:10px;cursor:pointer" onclick="navigator.clipboard.writeText('${id}').then(()=>showToast('ID copied','success'))">Copy</button></div>`;
}

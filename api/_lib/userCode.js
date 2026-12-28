// Same algorithm as public/src/shared/user-id.mjs.
function hash(uid) {
  let h = 0x811c9dc5;
  for (let i = 0; i < uid.length; i++) h = Math.imul(h ^ uid.charCodeAt(i), 16777619);
  return h >>> 0;
}
const letters = (name) => (String(name || "").normalize("NFKD").replace(/[^A-Za-z]/g, "").toUpperCase() + "XX").slice(0, 2);
const userCode = (uid, name) => `${letters(name)}${String(hash(uid) % 100000000).padStart(8, "0")}`;
module.exports = { userCode };

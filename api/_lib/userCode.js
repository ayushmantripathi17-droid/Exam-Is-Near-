// Same algorithm as public/src/shared/user-id.mjs.
const CHARS = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
function part(uid, seed) {
  let h = seed;
  for (let i = 0; i < uid.length; i++) h = Math.imul(h ^ uid.charCodeAt(i), 16777619);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b); h ^= h >>> 13;
  return [0, 5, 10, 15].map((s) => CHARS[(h >>> s) & 31]).join("");
}
const userCode = (uid) => `AS-${part(uid, 0x811c9dc5)}-${part(uid, 0x01000193)}`;
module.exports = { userCode };

// Signed-in screens live under /u/<Firebase uid>: a random string with no name or email in it. It is a
// label, not a key: what someone can read is decided by their sign-in and firestore.rules.
const USER = /^\/u\/[A-Za-z0-9_-]{6,128}(?=\/|$)/;
let prefix = "";
export const setUserId = (uid) => { prefix = uid ? `/u/${uid}` : ""; };
export const stripUser = (path) => String(path).replace(USER, "") || "/";
// The same screen under the signed-in user's own uid (replaces anyone else's).
export const ownPath = (path) => {
  const p = stripUser(path);
  if (!prefix || p.startsWith("/course/")) return p;
  return p === "/" ? prefix : prefix + p;
};

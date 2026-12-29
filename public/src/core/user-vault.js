// Keeps each account's on-device data separate on a shared phone or computer.
// When the signed-in account changes, the previous account's data is put away (not deleted) and the
// new account's data is brought back. This separates accounts inside the app; it is not encryption.
const OWNER = "ein_owner";
const DEVICE = new Set([OWNER, "eis_theme", "ein_analytics_off"]); // settings of the device itself
const personal = (k) => !DEVICE.has(k) && !/^(firebase|google|_)/.test(k);

const done = (req) => new Promise((ok, no) => { req.onsuccess = () => ok(req.result); req.onerror = () => no(req.error); });
function openDB(name, version, store) {
  const req = indexedDB.open(name, version);
  req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(store)) req.result.createObjectStore(store); };
  return done(req);
}
const finished = (tx) => new Promise((ok, no) => { tx.oncomplete = ok; tx.onerror = tx.onabort = () => no(tx.error); });

async function readData() {
  const ls = {};
  for (const k of Object.keys(localStorage)) if (personal(k)) ls[k] = localStorage.getItem(k);
  const db = await openDB("StudyTrackerDB", 2, "kv");
  const store = db.transaction("kv").objectStore("kv");
  const [keys, values] = await Promise.all([done(store.getAllKeys()), done(store.getAll())]);
  return { ls, kv: keys.map((k, i) => [k, values[i]]) };
}

async function writeData(data) {
  const db = await openDB("StudyTrackerDB", 2, "kv");
  const tx = db.transaction("kv", "readwrite"), store = tx.objectStore("kv");
  store.clear();
  for (const [k, v] of data.kv) store.put(v, k);
  await finished(tx);
  for (const k of Object.keys(localStorage)) if (personal(k)) localStorage.removeItem(k);
  for (const [k, v] of Object.entries(data.ls)) localStorage.setItem(k, v);
}

// uid = the account now signed in, or null. Returns true when the page is reloading with other data.
export async function switchOwner(uid) {
  // st_userId covers devices that signed in before this file existed.
  const owner = localStorage.getItem(OWNER) ?? localStorage.getItem("st_userId") ?? "";
  const next = uid || "";
  if (owner === next) { if (next) localStorage.setItem(OWNER, next); return false; }

  const vault = await openDB("EinVault", 1, "users");
  const get = (id) => done(vault.transaction("users").objectStore("users").get(id));
  const saved = await get(next || "guest");

  // First sign-in of an account on this device keeps what was done as a guest.
  if (!owner && !saved) { localStorage.setItem(OWNER, next); return false; }

  const current = await readData(); // read before opening the transaction, which cannot span an await
  const tx = vault.transaction("users", "readwrite");
  tx.objectStore("users").put(current, owner || "guest");
  await finished(tx);
  await writeData(saved || { ls: {}, kv: [] });
  localStorage.setItem(OWNER, next);
  sessionStorage.removeItem("siteNfsu");
  location.reload();
  return true;
}

// Account deletion: erase this account's on-device data instead of putting it away.
export async function forgetUser(uid) {
  await writeData({ ls: {}, kv: [] });
  const vault = await openDB("EinVault", 1, "users");
  const tx = vault.transaction("users", "readwrite");
  tx.objectStore("users").delete(uid);
  await finished(tx);
}

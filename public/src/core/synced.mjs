// Cloud sync for NEW features: save data with saveSynced(name, value) from firebase-sync.js
// and read it with readSynced(name, fallback). No sync lists need editing.
// Stored per account on the device (user-vault) and as field x_<name> in study_tracker.
// Keep values small: the whole cloud document is limited to 1 MB.
const PREFIX = "sync_";
const parse = (s) => { try { return JSON.parse(s); } catch { return null; } };

export function writeSynced(name, value, store = localStorage) {
  store.setItem(PREFIX + name, JSON.stringify({ v: JSON.stringify(value), t: Date.now() }));
}
export function readSynced(name, fallback = null, store = localStorage) {
  const rec = parse(store.getItem(PREFIX + name));
  return rec ? parse(rec.v) : fallback;
}
export function collectSynced(store = localStorage) {
  const out = {};
  for (let i = 0; i < store.length; i++) {
    const k = store.key(i);
    const rec = k.startsWith(PREFIX) ? parse(store.getItem(k)) : null;
    if (rec) out["x_" + k.slice(PREFIX.length)] = rec;
  }
  return out;
}
// Newest save wins, item by item.
export function applySynced(remote, store = localStorage) {
  for (const [field, rec] of Object.entries(remote || {})) {
    if (!field.startsWith("x_") || !rec?.t) continue;
    const key = PREFIX + field.slice(2);
    if (rec.t > (parse(store.getItem(key))?.t || 0)) store.setItem(key, JSON.stringify(rec));
  }
}

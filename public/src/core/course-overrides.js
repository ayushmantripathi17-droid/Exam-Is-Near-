// Applies the console's course settings (app_config/courses) on top of the built-in courses.
const KEY = "courseOverrides";
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) { return {}; } };

export function applyOverrides(tree, sets, streams, cfg = read()) {
  if (typeof window !== "undefined") window.__catalog = JSON.parse(JSON.stringify({ tree, sets }));
  for (const c of cfg.custom || []) {
    sets[c.id] = { label: c.label, subjects: [] };
    const node = { id: c.id, icon: c.icon || "📘", label: c.label, desc: "", leaf: true };
    const nfsu = tree.find((g) => g.id === "nfsu_group");
    if (c.id.startsWith("nfsu") && nfsu) nfsu.children[0].children.unshift(node); else tree.push(node);
  }
  const hidden = new Set(), off = new Set();
  for (const [id, o] of Object.entries(cfg.courses || {})) if (o.hidden) hidden.add(id);
  for (const [id, o] of Object.entries(cfg.subjects || {})) {
    const list = sets[id]?.subjects;
    if (!list) continue;
    (o.hidden || []).forEach((s) => off.add(s));
    list.splice(0, list.length, ...list.filter((s) => !(o.hidden || []).includes(s.id)), ...(o.added || []));
  }
  for (const s of Object.values(streams)) s.subjectIds = s.subjectIds.filter((i) => !off.has(i));
  const walk = (nodes) => nodes.filter((n) => {
    const o = cfg.courses?.[n.id];
    if (o?.label) { n.label = o.label; if (sets[n.id]) sets[n.id].label = o.label; }
    if (hidden.has(n.id)) return false;
    if (!n.children) return true;
    n.children = walk(n.children);
    return n.children.length > 0;
  });
  tree.splice(0, tree.length, ...walk(tree));
  return hidden;
}

// Firestore does not keep key order, so compare with sorted keys.
const stable = (v) => Array.isArray(v) ? v.map(stable) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, stable(v[k])])) : v;

// Called with the Firestore snapshot; reloads once when the settings have changed.
export function syncOverrides(snap) {
  const next = JSON.stringify(snap.data()?.config || {});
  if (JSON.stringify(stable(JSON.parse(next))) === JSON.stringify(stable(read()))) return;
  localStorage.setItem(KEY, next);
  if (localStorage.getItem(KEY) === next) location.reload();
}

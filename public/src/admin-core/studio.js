// Console tabs: Courses manager (with live app preview) and Database explorer.
export function studio({ api, toast, esc, $ }) {
  let cfg = {}, cat, cur;
  const course = (id) => ((cfg.courses ||= {})[id] ||= {});
  const subs = (id) => { const s = ((cfg.subjects ||= {})[id] ||= {}); s.hidden ||= []; s.added ||= []; return s; };
  const all = () => [...Object.entries(cat.sets).filter(([id]) => !(cfg.custom || []).some((c) => c.id === id)).map(([id, s]) => ({ id, label: s.label })), ...(cfg.custom || [])];
  const btn = (a, label, id = "", cls = "") => `<button class="${cls}" data-st="${a}" data-id="${esc(id)}">${label}</button>`;

  function preview() {
    localStorage.setItem("courseOverrides", JSON.stringify(cfg));
    if (cur) { localStorage.setItem("activeCourse", cur); localStorage.setItem("courseChosen", "1"); }
    $("pv").src = (cur?.startsWith("nfsu") ? "/course/" + cur : cur ? "/course/" + cur : "/") + "?preview=" + Date.now();
  }
  async function save(note) {
    cfg = (await api("saveCourses", { config: cfg, note })).config;
    toast("Saved. Users get it on their next visit."); draw(); preview();
  }
  function draw() {
    $("clist").innerHTML = all().map((c) => { const o = cfg.courses?.[c.id] || {};
      return `<div class="row">${btn("open", esc(o.label || c.label), c.id, c.id === cur ? "pri" : "")}${btn("rename", "Rename", c.id)}${btn("toggle", o.hidden ? "Show" : "Hide", c.id, o.hidden ? "" : "bad")}${(cfg.custom || []).some((x) => x.id === c.id) ? btn("remove", "Delete", c.id, "bad") : ""}</div>`; }).join("");
    if (!cur) return ($("slist").innerHTML = "");
    const s = subs(cur), list = [...(cat.sets[cur]?.subjects || []).filter((x) => !s.added.some((a) => a.id === x.id)), ...s.added];
    $("slist").innerHTML = "<h3>Subjects</h3>" + list.map((x) => `<div class="row"><span style="flex:1">${esc(x.icon || "")} ${esc(x.name)}</span>${
      s.added.some((a) => a.id === x.id) ? btn("topics", "Edit", x.id) + btn("sdel", "Delete", x.id, "bad") : btn("shide", s.hidden.includes(x.id) ? "Show" : "Hide", x.id)}</div>`).join("") + btn("sadd", "Add subject", "", "pri");
  }
  async function courses() {
    cfg = (await api("getCourses")).config;
    $("pv").onload = () => { const c = $("pv").contentWindow; let n = 0;
      const wait = setInterval(() => { if (c.__catalog || ++n > 40) { clearInterval(wait); if (c.__catalog) { cat = c.__catalog; draw(); } else toast("Deploy the app changes first: catalog not found."); } }, 250); };
    preview();
  }
  $("t-studio").onclick = async (e) => {
    const a = e.target.dataset.st, id = e.target.dataset.id;
    if (!a || !cat) return;
    try {
      if (a === "open") { cur = id; draw(); return preview(); }
      if (a === "toggle") { course(id).hidden = !course(id).hidden; return await save(a + " " + id); }
      if (a === "rename") { const n = prompt("New name:"); if (!n) return; course(id).label = n; const c = (cfg.custom || []).find((x) => x.id === id); if (c) c.label = n; return await save(a + " " + id); }
      if (a === "remove") { if (!confirm("Delete this course?")) return; cfg.custom = cfg.custom.filter((x) => x.id !== id); delete cfg.subjects?.[id]; delete cfg.courses?.[id]; cur = null; return await save(a + " " + id); }
      if (a === "cadd") { const n = prompt("Course name:"); if (!n) return; const nf = confirm("Is this an NFSU course? OK = yes, Cancel = no");
        cur = (nf ? "nfsu_x" : "x_") + Date.now().toString(36); (cfg.custom ||= []).push({ id: cur, label: n }); return await save(a); }
      if (a === "reset") { if (!confirm("Undo ALL course changes, including added courses?")) return; cfg = {}; cur = null; return await save(a); }
      const s = subs(cur);
      if (a === "shide") s.hidden = s.hidden.includes(id) ? s.hidden.filter((x) => x !== id) : [...s.hidden, id];
      if (a === "sdel") { if (!confirm("Delete this subject?")) return; s.added = s.added.filter((x) => x.id !== id); }
      if (a === "sadd") { const n = prompt("Subject name:"); if (!n) return; s.added.push({ id: "x-" + Date.now().toString(36), name: n, code: "", exam: "", color: "#4f46e5", icon: "📘", units: [{ id: "u1", name: "Unit 1", topics: [] }] }); }
      if (a === "topics") { const x = s.added.find((v) => v.id === id);
        $("ed").value = JSON.stringify(x, null, 2); $("edbox").dataset.id = id; return $("edbox").classList.remove("hide"); }
      if (a === "edsave") { const i = s.added.findIndex((v) => v.id === $("edbox").dataset.id), x = JSON.parse($("ed").value);
        if (i < 0 || !x.name || !Array.isArray(x.units) || x.units.some((u) => !Array.isArray(u.topics))) return toast("Keep name and units with topics lists.");
        s.added[i] = { ...x, id: s.added[i].id }; $("edbox").classList.add("hide"); }
      await save(a + " " + cur);
    } catch (err) { toast(err.message); }
  };

  async function open(path, after) {
    try {
      const r = await api("dbGet", { path, after }), j = (x) => (path ? path + "/" : "") + x;
      $("dbp").value = path;
      const items = r.collections || r.ids || r.subs || [];
      $("dbl").innerHTML = items.map((x) => `<button data-p="${esc(j(x))}">${esc(x)}</button>`).join(" ") + (r.next ? ` <button data-p="${esc(path)}" data-after="${esc(r.next)}" class="pri">Next 50</button>` : "");
      const doc = "data" in r;
      $("dbdoc").classList.toggle("hide", !doc);
      if (doc) $("dbj").value = JSON.stringify(r.data, null, 2);
    } catch (e) { toast(e.message); }
  }
  $("t-database").onclick = async (e) => {
    const d = e.target.dataset, path = $("dbp").value.trim();
    if (d.p !== undefined) return open(d.p, d.after);
    try {
      if (d.db === "go") return open(path);
      if (d.db === "up") return open(path.split("/").slice(0, -1).join("/"));
      if (d.db === "save") { if (!confirm("Overwrite " + path + "?")) return; await api("dbSave", { path, data: JSON.parse($("dbj").value) }); toast("Saved"); }
      if (d.db === "del") { if (!confirm("Delete " + path + " and everything under it?")) return; await api("dbDelete", { path }); toast("Deleted"); open(path.split("/").slice(0, -1).join("/")); }
    } catch (err) { toast(err.message); }
  };
  async function download(uid) {
    const { data } = await api("userData", { uid });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    a.download = `user-${uid}.json`; a.click(); URL.revokeObjectURL(a.href);
  }
  return { courses, database: () => open(""), download };
}

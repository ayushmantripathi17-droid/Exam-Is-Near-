// Console tabs: Courses manager (with live app preview) and Database explorer.
export function ask(title, fields = [], ok = "Confirm") {
  const d = document.createElement("dialog"), el = (t, p) => Object.assign(document.createElement(t), p);
  const form = el("form", { method: "dialog" }); form.append(el("h3", { textContent: title }));
  const inputs = fields.map(([name, label, value, options]) => {
    const i = el(options ? "select" : String(value).includes("\n") ? "textarea" : "input", { name, rows: 12 });
    (options || []).forEach((o) => i.append(el("option", { textContent: o })));
    i.value = value; const l = el("label", { textContent: label }); l.append(i); form.append(l); return i;
  });
  const row = el("div", { className: "row" });
  row.append(el("button", { textContent: ok, value: "ok", className: "pri" }), el("button", { textContent: "Cancel", value: "", formNoValidate: true }));
  form.append(row); d.append(form); document.body.append(d); d.showModal();
  return new Promise((done) => d.addEventListener("close", () => { done(d.returnValue ? Object.fromEntries(inputs.map((i) => [i.name, i.value.trim()])) : null); d.remove(); }));
}
export const sure = async (title) => !!(await ask(title));
const outline = (units) => units.map((u) => ["# " + u.name, ...u.topics].join("\n")).join("\n\n") + "\n";
const parse = (text) => text.split("\n").map((l) => l.trim()).filter(Boolean).reduce((all, l) => {
  if (l.startsWith("#") || !all.length) all.push({ id: "u" + (all.length + 1), name: l.replace(/^#+\s*/, ""), topics: [] });
  else all.at(-1).topics.push(l);
  return all;
}, []);

// Colleges are kept apart from competitive exams and school classes.
const GROUPS = ["College", "Competitive exams", "School", "Other"];
const groupOf = (id) => id.startsWith("nfsu") ? "College" : /^(jee|neet)$/.test(id) ? "Competitive exams" : id.startsWith("cbse") ? "School" : "Other";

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
  const sw = (a, id, on, label) => `<input type="checkbox" role="switch" data-st="${a}" data-id="${esc(id)}" aria-label="Show ${esc(label)}" ${on ? "checked" : ""}>`;
  function draw() {
    const mine = (id) => (cfg.custom || []).some((x) => x.id === id);
    const row = (c) => { const o = cfg.courses?.[c.id] || {}, name = o.label || c.label;
      return `<div class="item">${btn("open", esc(name), c.id, "name" + (c.id === cur ? " sel" : ""))}${btn("rename", "Rename", c.id)}${mine(c.id) ? btn("remove", "Delete", c.id, "bad") : ""}${sw("toggle", c.id, !o.hidden, name)}</div>`; };
    $("clist").innerHTML = GROUPS.map((g) => { const own = all().filter((c) => groupOf(c.id) === g);
      return own.length ? `<h3>${g}</h3>` + own.map(row).join("") : ""; }).join("");
    if (!cur) return ($("slist").innerHTML = '<p class="mu">Tap a course to manage its subjects.</p>');
    const s = subs(cur), list = [...(cat.sets[cur]?.subjects || []).filter((x) => !s.added.some((a) => a.id === x.id)), ...s.added];
    $("slist").innerHTML = "<h3>Subjects</h3>" + (list.map((x) => `<div class="item"><span class="name">${esc(x.icon || "")} ${esc(x.name)}</span>${
      s.added.some((a) => a.id === x.id) ? btn("topics", "Edit", x.id) + btn("sdel", "Delete", x.id, "bad") : sw("shide", x.id, !s.hidden.includes(x.id), x.name)}</div>`).join("") || '<p class="mu">No subjects yet. Add the first one.</p>') + `<p>${btn("sadd", "Add subject", "", "pri")}</p>`;
  }
  async function courses() {
    cfg = (await api("getCourses")).config;
    $("pv").onload = () => { const c = $("pv").contentWindow; let n = 0;
      const wait = setInterval(() => { if (c.__catalog || ++n > 40) { clearInterval(wait); if (c.__catalog) { cat = c.__catalog; draw(); } else toast("Deploy the app changes first: catalog not found."); } }, 250); };
    preview();
  }
  $("t-studio").onclick = async (e) => {
    const a = e.target.dataset.st, id = e.target.dataset.id;
    if (!a) return;
    if (a === "see" || a === "list") return $("studio").classList.toggle("see", a === "see");
    if (!cat) return toast("Courses are still loading. Try again in a few seconds.");
    try {
      if (a === "open") { cur = id; draw(); return preview(); }
      if (a === "toggle") { course(id).hidden = !e.target.checked; return await save(a + " " + id); }
      if (a === "rename") { const f = await ask("Rename course", [["n", "Name", cfg.courses?.[id]?.label || all().find((c) => c.id === id).label]]); if (!f?.n) return;
        course(id).label = f.n; const c = (cfg.custom || []).find((x) => x.id === id); if (c) c.label = f.n; return await save(a + " " + id); }
      if (a === "remove") { if (!await sure("Delete this course?")) return; cfg.custom = cfg.custom.filter((x) => x.id !== id); delete cfg.subjects?.[id]; delete cfg.courses?.[id]; cur = null; return await save(a + " " + id); }
      if (a === "cadd") { const f = await ask("Add course", [["n", "Course name", ""], ["t", "Type", "School or entrance exam", ["School or entrance exam", "NFSU"]]], "Add course"); if (!f?.n) return;
        cur = (f.t === "NFSU" ? "nfsu_x" : "x_") + Date.now().toString(36); (cfg.custom ||= []).push({ id: cur, label: f.n }); return await save(a); }
      if (a === "reset") { if (!await sure("Undo all course changes, including added courses?")) return; cfg = {}; cur = null; return await save(a); }
      const s = subs(cur);
      if (a === "shide") s.hidden = e.target.checked ? s.hidden.filter((x) => x !== id) : [...s.hidden, id];
      if (a === "sdel") { if (!await sure("Delete this subject?")) return; s.added = s.added.filter((x) => x.id !== id); }
      if (a === "sadd" || a === "topics") {
        const x = s.added.find((v) => v.id === id) || { id: "x-" + Date.now().toString(36), name: "", code: "", exam: "", color: "#0f766e", icon: "📘", units: [{ name: "Unit 1", topics: [] }] };
        const f = await ask(a === "sadd" ? "Add subject" : "Edit subject", [["name", "Subject name", x.name], ["units", "Units start with #, then one topic per line", outline(x.units)]], "Save subject");
        if (!f?.name) return;
        const next = { ...x, name: f.name, units: parse(f.units) };
        s.added = a === "sadd" ? [...s.added, next] : s.added.map((v) => v.id === id ? next : v);
      }
      await save(a + " " + cur);
    } catch (err) { toast(err.message); draw(); }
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
      if (d.db === "save") { if (!await sure("Overwrite " + path + "?")) return; await api("dbSave", { path, data: JSON.parse($("dbj").value) }); toast("Saved"); }
      if (d.db === "del") { if (!await sure("Delete " + path + " and everything under it?")) return; await api("dbDelete", { path }); toast("Deleted"); open(path.split("/").slice(0, -1).join("/")); }
    } catch (err) { toast(err.message); }
  };
  const file = (name, text, type) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); URL.revokeObjectURL(a.href);
  };
  // Cells starting with = + - @ would run as formulas in a spreadsheet.
  const cell = (v) => `"${String(v).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
  async function exportUsers() {
    const { users } = await api("exportUsers");
    if (!users.length) return toast("No users yet.");
    const keys = Object.keys(users[0]);
    file("users.csv", [keys, ...users.map((u) => keys.map((k) => u[k]))].map((r) => r.map(cell).join(",")).join("\n"), "text/csv");
  }
  async function backup(path) {
    const { docs } = await api("dbExport", { path });
    file(path.replaceAll("/", "_") + ".json", JSON.stringify(docs, null, 2), "application/json");
    toast(docs.length + (docs.length === 5000 ? " documents (limit reached)" : " documents saved"));
  }
  async function notify() {
    const f = await ask("Send notification to all subscribed users", [["title", "Title", ""], ["body", "Message", ""]], "Send");
    if (!f) return;
    const r = await api("broadcast", f);
    toast(`Sent to ${r.sent} of ${r.total} devices`);
  }
  let rows = [];
  function board() {
    const course = $("lb-course").value;
    const list = rows.filter((r) => r.course === course).map((r) => ({ ...r, ready: r.count >= 3 && r.avg >= 60 }))
      .sort((a, b) => (b.avg ?? -1) - (a.avg ?? -1) || b.count - a.count || b.hours - a.hours);
    $("lb").innerHTML = list.map((r, i) => `<div class="item"><b>${i + 1}</b><button class="name" data-find="${esc(r.email)}">${esc(r.name)}<div class="mu">${r.avg ?? "—"}% · ${r.count} tests · ${Math.round(r.hours)} h</div></button><span class="tag ${r.ready ? "ok" : "bd"}">${r.ready ? "Performing" : "Not prepared"}</span></div>`).join("") || '<p class="mu">No study records yet.</p>';
  }
  async function leaders() {
    rows = (await api("courseData")).rows;
    const ids = [...new Set(rows.map((r) => r.course))].sort();
    $("lb-course").innerHTML = GROUPS.map((g) => { const own = ids.filter((c) => groupOf(c) === g);
      return own.length ? `<optgroup label="${g}">${own.map((c) => `<option>${esc(c)}</option>`).join("")}</optgroup>` : ""; }).join("");
    board();
  }
  async function report() {
    $("ai").textContent = "Analysing…";
    try { $("ai").textContent = (await api("aiReport")).text; } catch (e) { $("ai").textContent = ""; throw e; }
  }
  async function download(uid) {
    const { data } = await api("userData", { uid });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    a.download = `user-${uid}.json`; a.click(); URL.revokeObjectURL(a.href);
  }
  return { courses, database: () => open(""), download, leaders, board, report, exportUsers, backup, notify };
}

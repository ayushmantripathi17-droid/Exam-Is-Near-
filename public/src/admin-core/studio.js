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
    try { $("ai").textContent = (await api("aiReport", { question: $("ai-q").value })).text; } catch (e) { $("ai").textContent = ""; throw e; }
  }
  async function rescue() {
    const r = await api("radar"), o = r.outcome;
    $("rd-auto").checked = r.auto;
    $("rd-out").textContent = o.sent ? `Reminded ${o.sent}. Came back: ${o.cameBack}. Scores up: ${o.improved}.` : "No reminders sent yet.";
    $("rd-list").innerHTML = r.students.map((s) => `<div class="item"><span class="name"><b>${esc(s.name)}</b><div class="mu">${esc(s.reasons.join(" · "))}</div><div>“${esc(s.message)}”</div></span>${s.canSend ? `<button class="pri" data-send="${esc(s.uid)}">Send</button>` : '<span class="mu">Reminders off</span>'}</div>`).join("") || '<p class="mu">Nobody is at risk right now.</p>';
    $("rd-heat").innerHTML = r.heat.map((h) => `<div class="item"><span class="name">${esc(h.topic)}<div class="mu">${h.students} students</div></span><b class="bd">${Math.round(h.wrong / h.tries * 100)}% wrong</b></div>`).join("") || '<p class="mu">No topic data yet.</p>';
  }
  $("t-radar").onclick = async (e) => {
    try {
      if (e.target.id === "rd-auto") { await api("radarAuto", { on: e.target.checked }); return toast(e.target.checked ? "Automatic reminders on. They go daily at about 7 PM." : "Automatic reminders off."); }
      if (e.target.dataset.send) { await api("radarSend", { uid: e.target.dataset.send }); toast("Reminder sent"); e.target.disabled = true; }
    } catch (err) { toast(err.message); }
  };
  async function health() {
    $("hl").innerHTML = (await api("health")).rows.map(([k, v]) => `<div class="item"><span class="name">${esc(k)}</span><b class="${v === "Missing" ? "bd" : ""}">${esc(v)}</b></div>`).join("");
  }
  let bank = [];
  const block = (x) => [x.q, ...x.options.map((o, i) => (i === x.answer ? "*" : "") + o), ...(x.explanation ? ["? " + x.explanation] : [])].join("\n");
  const readBlocks = (text) => text.split(/\n\s*\n/).map((b) => b.split("\n").map((l) => l.trim()).filter(Boolean)).filter((l) => l.length).map((l) => {
    const why = l.find((x) => x.startsWith("? ")), opts = l.slice(1).filter((x) => x !== why);
    return { q: l[0], options: opts.map((o) => o.replace(/^\*/, "")), answer: opts.findIndex((o) => o.startsWith("*")), explanation: why?.slice(2) || "" };
  });
  const where = () => ({ course: $("qb-course").value, subject: $("qb-sub").value });
  function drawBank() {
    $("qb-list").innerHTML = bank.map((x, i) => `<div class="item"><span class="name">${esc(x.q)}<div class="mu">${esc(x.options[x.answer])}</div></span><button data-qe="${i}">Edit</button><button class="bad" data-qd="${i}">Delete</button></div>`).join("") || '<p class="mu">No questions of your own here yet.</p>';
  }
  async function loadBank() { bank = (await api("qbGet", where())).items; drawBank(); }
  function fillSubjects() {
    $("qb-sub").innerHTML = (cat.sets[$("qb-course").value]?.subjects || []).map((x) => `<option value="${esc(x.id)}">${esc(x.name)}</option>`).join("");
    return loadBank();
  }
  async function questions() {
    if (!cat) { await courses(); for (let n = 0; !cat && n < 60; n++) await new Promise((r) => setTimeout(r, 250)); }
    if (!cat) return toast("Courses did not load. Try again.");
    $("qb-course").innerHTML = all().map((c) => `<option value="${esc(c.id)}">${esc(c.label)}</option>`).join("");
    await fillSubjects();
  }
  $("t-questions").onchange = (e) => (e.target.id === "qb-course" ? fillSubjects() : loadBank()).catch((err) => toast(err.message));
  $("t-questions").onclick = async (e) => {
    const { qe, qd } = e.target.dataset;
    try {
      let next;
      if (qd !== undefined) { if (!await sure("Delete this question?")) return; next = bank.filter((_, i) => i !== Number(qd)); }
      else if (qe !== undefined || e.target.id === "qb-add") {
        const f = await ask("Questions: text, then 4 options, * marks the answer. Blank line between questions.", [["t", "Questions", qe === undefined ? "\n" : block(bank[qe])]], "Save");
        if (!f?.t) return;
        const read = readBlocks(f.t);
        next = qe === undefined ? [...bank, ...read] : bank.flatMap((x, i) => i === Number(qe) ? read.map((r) => ({ ...x, ...r })) : [x]);
      } else return;
      bank = (await api("qbSave", { ...where(), items: next })).items; drawBank(); toast("Saved");
    } catch (err) { toast(err.message); }
  };
  let group = [];
  async function segment() {
    const r = await api("segment", { filter: $("sg-filter").value, course: $("sg-course").value });
    group = r.users;
    if ($("sg-course").options.length < 2) r.courses.forEach((c) => $("sg-course").add(new Option(c, c)));
    $("sg-list").innerHTML = `<p><b>${r.total}</b> students</p>` + group.map((u) => `<div class="item"><span class="name">${esc(u.name)}<div class="mu">${u.isPro ? "Pro" : "Free"} · idle ${u.idle} days · ${u.average ?? "—"}%</div></span></div>`).join("");
  }
  $("t-groups").onchange = () => segment().catch((e) => toast(e.message));
  $("t-groups").onclick = async (e) => {
    try {
      if (e.target.id === "sg-notify") {
        const f = await ask(`Notify ${group.length} students`, [["title", "Title", ""], ["body", "Message", ""]], "Send");
        if (!f) return;
        const r = await api("broadcast", { ...f, uids: group.map((u) => u.uid) }); toast(`Sent to ${r.sent} devices`);
      }
      if (e.target.id === "sg-grant") {
        const free = group.filter((u) => !u.isPro);
        if (!free.length || free.length > 50) return toast(free.length ? "Narrow the group to 50 free students or fewer." : "No free students in this group.");
        const f = await ask(`Give Pro to ${free.length} free students`, [["days", "Days", "7"]], "Grant");
        if (!f) return;
        for (const u of free) await api("grantPro", { uid: u.uid, plan: "monthly", days: Number(f.days) });
        toast("Pro granted"); await segment();
      }
    } catch (err) { toast(err.message); }
  };
  async function weak(uid) {
    const { areas } = await api("weakAreas", { uid });
    $("weak")?.remove();
    const box = Object.assign(document.createElement("div"), { id: "weak" });
    box.innerHTML = "<h3>Weak areas</h3>" + (areas.map((a) => `<div class="item"><span class="name"><b>${esc(a.topic)}</b> ${esc(a.subject)}<div class="mu">${esc(a.why)}</div><div class="mu">${esc(a.action)}</div></span><span class="tag ${a.status === "Weak" ? "bd" : a.status === "Strong" ? "ok" : "wn"}">${esc(a.status)}${a.status === "Not enough data" ? "" : " " + a.mastery + "%"}</span></div>`).join("") || '<p class="mu">No topic answers recorded yet.</p>');
    $("detail").append(box);
  }
  async function search(term = $("qs-term").value.trim()) {
    $("qs-term").value = term;
    const r = await api("qSearch", { term });
    const byId = new Map();
    r.hits.forEach((h) => byId.set(h.id, [...(byId.get(h.id) || []), h]));
    const pick = (n) => n === null ? "not answered" : n + 1;
    $("qs-out").innerHTML = (byId.size ? `<p class="mu">${byId.size} questions · ${r.users} users</p>` : '<p class="mu">Nothing found.</p>') + [...byId].map(([id, list]) => {
      const q = list[0], count = (i) => new Set(list.filter((h) => h.selected === i).map((h) => h.uid)).size;
      return `<div class="card"><b>Question ID ${id}</b> <span class="mu">${esc(q.subject)}</span><p>${esc(q.q)}</p>${q.options.map((o, i) => `<div class="${i === q.answer ? "ok" : ""}">${i + 1}. ${esc(o)} <span class="mu">${i === q.answer ? "correct · " : ""}${count(i)} chose this</span></div>`).join("")}
        <p class="mu">${new Set(list.map((h) => h.uid)).size} users got this question</p>${list.map((h) => `<div class="item"><span class="name">${esc(h.name)}<div class="mu">Set ${esc(h.setId)} · ${esc(String(h.date).slice(0, 10))}</div></span><span class="tag ${h.selected === h.answer ? "ok" : "bd"}">Chose ${pick(h.selected)}</span></div>`).join("")}</div>`;
    }).join("");
  }
  const F = ["title", "text", "cta", "code", "link", "start", "end", "anim"];
  let image = "";
  const read = () => ({ ...Object.fromEntries(F.map((k) => [k, $("of-" + k).value])), on: $("of-on").checked, image });
  function show() {
    if (window.renderOffer) window.renderOffer({ ...read(), title: $("of-title").value || "Your offer title" }, $("of-preview"));
  }
  const pick = (file) => new Promise((done, bad) => {
    // GIFs are kept as they are so that they stay animated.
    if (file.type === "image/gif") { const r = new FileReader(); r.onload = () => done(r.result); r.onerror = bad; return r.readAsDataURL(file); }
    const img = new Image();
    img.onload = () => { const k = Math.min(1, 700 / img.width), c = document.createElement("canvas"); c.width = img.width * k; c.height = img.height * k;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(img.src); done(c.toDataURL("image/webp", 0.75)); };
    img.onerror = bad; img.src = URL.createObjectURL(file);
  });
  // Same as the built-in offer in website/public/offer.js, which shows until one is saved.
  const BUILT_IN = { on: true, title: "New Year price: ₹149", text: "One course at ₹149. Start 2027 with a clear plan.", cta: "Get the offer", link: "/signin.html", start: "2026-12-31", end: "2027-01-29", anim: "confetti" };
  function offerState(o) {
    const day = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
    const text = !o.on ? "OFF: visitors see no offer." : o.start && day < o.start ? "ON, starts " + o.start + "."
      : o.end && day > o.end ? "ENDED on " + o.end + ": visitors see no offer." : "LIVE now: " + o.title;
    $("of-state").textContent = text;
    $("of-off").disabled = !o.on;
  }
  async function offer() {
    if (!window.renderOffer) {
      document.documentElement.dataset.nofetch = "1";
      const tag = document.createElement("script"); tag.src = "/offer.js"; tag.onload = show; document.head.append(tag);
    }
    const saved = (await api("getOffer")).offer;
    const o = Object.keys(saved).length ? saved : BUILT_IN;
    offerState(o);
    F.forEach((k) => { $("of-" + k).value = o[k] || (k === "anim" ? "confetti" : ""); });
    $("of-on").checked = !!o.on; image = o.image || ""; show();
  }
  $("t-offer").oninput = (e) => e.target.type !== "file" && show();
  $("t-offer").onchange = async (e) => {
    if (e.target.id !== "of-file" || !e.target.files[0]) return;
    try {
      const data = await pick(e.target.files[0]);
      if (data.length > 320000) return toast("That file is too big. Use an image or GIF under about 200 KB.");
      image = data; show();
    } catch (_) { toast("Could not read that image."); }
  };
  $("t-offer").onclick = async (e) => {
    try {
      if (e.target.id === "of-noimg") { image = ""; $("of-file").value = ""; show(); }
      if (e.target.id === "of-save") { await api("saveOffer", { offer: read() }); toast($("of-on").checked ? "Offer saved." : "Saved. The offer is switched off."); offerState(read()); }
      if (e.target.id === "of-off") {
        $("of-on").checked = false;
        await api("saveOffer", { offer: read() }); offerState(read()); show();
        toast("Offer switched off. Reload the website to check.");
      }
    } catch (err) { toast(err.message); }
  };
  async function download(uid) {
    const { data } = await api("userData", { uid });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    a.download = `user-${uid}.json`; a.click(); URL.revokeObjectURL(a.href);
  }
  return { courses, database: () => open(""), download, offer, search, weak, questions, segment, rescue, health, leaders, board, report, exportUsers, backup, notify };
}

// On-device OCR for timetables and attendance sheets (nothing is uploaded). Engine files live in /ocr/.
let engine = null;
const DAYS = { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat" };
function loadScript(src) { return new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => no(new Error("Could not load the scanner")); document.head.appendChild(s); }); }
async function shrink(file) {
  const bmp = await createImageBitmap(file), w = Math.min(2400, Math.max(1600, bmp.width)), h = Math.round(bmp.height * (w / bmp.width));
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const cx = cv.getContext("2d"); cx.drawImage(bmp, 0, 0, w, h);
  const im = cx.getImageData(0, 0, w, h), d = im.data; for (let i = 0; i < d.length; i += 4) { const g = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; d[i] = d[i + 1] = d[i + 2] = g; } cx.putImageData(im, 0, 0);
  return new Promise((r) => cv.toBlob(r, "image/png"));
}
async function readText(file, onProgress) {
  if (!window.Tesseract) await loadScript("/ocr/tesseract.min.js");
  if (!engine) engine = await window.Tesseract.createWorker("eng", 1, { workerPath: "/ocr/worker.min.js", corePath: "/ocr/", langPath: "/ocr/", workerBlobURL: false,
    logger: (m) => { if (m.status === "recognizing text" && onProgress) onProgress(Math.round(m.progress * 100)); } });
  const { data } = await engine.recognize(await shrink(file));
  return data.text || "";
}
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9 ]+/g, " ");
function lev(a, b) { const m = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) m[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return m[a.length][b.length]; }
function score(line, name) {
  const words = norm(line).split(/\s+/).filter(Boolean), toks = norm(name).split(/\s+/).filter((t) => t.length >= 3);
  if (!toks.length) return 0; let hit = 0;
  toks.forEach((t) => { if (words.some((w) => w === t || (t.length >= 6 && w.length >= 5 && lev(w, t) <= 1))) hit++; });
  return hit / toks.length;
}
// Timetables often print short forms ("Consti", "Crimes", "OSC"), so a word that belongs to only one
// subject, its first letters, or the subject's initials also count.
const wordsOf = (s) => norm(s).split(/\s+/).filter(Boolean);
function shortAt(words, sub, subs) {
  const all = wordsOf(sub.name), long = all.filter((t) => t.length >= 3);
  const unique = long.filter((t) => subs.filter((s) => wordsOf(s.name).includes(t)).length === 1);
  const initials = long.length >= 2 ? long.map((t) => t[0]).join("") : "";
  return words.findIndex((w) => w === initials || unique.some((t) => w.length >= 4 && t.startsWith(w)));
}
// Matches come back in the order they appear in the line, so each one gets the time of its own column.
function matches(line, subs) {
  const words = wordsOf(line);
  return subs.map((s) => {
    const first = wordsOf(s.name)[0];
    let at = score(line, s.name) >= 0.6 ? words.findIndex((w) => w === first || (w.length >= 5 && lev(w, first) <= 1)) : -1;
    if (at < 0) at = shortAt(words, s, subs);
    return { s, at };
  }).filter((x) => x.at >= 0).sort((a, b) => a.at - b.at).map((x) => x.s);
}
function to24(h, m, ap) { h = +h; if (ap) { ap = ap.toLowerCase(); if (ap === "pm" && h < 12) h += 12; if (ap === "am" && h === 12) h = 0; } else if (h >= 1 && h <= 6) h += 12; return String(h).padStart(2, "0") + ":" + m; }
function parseTimetable(text, subs) {
  const rows = []; let day = ""; let header = [];
  text.split(/\n+/).forEach((line) => {
    const dm = line.match(/\b(mon|tue|wed|thu|fri|sat)[a-z]*\b/i); if (dm) day = DAYS[dm[1].toLowerCase()];
    const ts = [...line.matchAll(/\b(\d{1,2})[:.](\d{2})\s*(am|pm)?/gi)].map((m) => to24(m[1], m[2], m[3]));
    const ms = matches(line, subs);
    if (ts.length && !ms.length) { header = ts; return; }
    ms.forEach((s, k) => rows.push({ day, time: ts[k] || ts[0] || header[k] || "", subId: s.id, ok: !!(day && (ts[k] || ts[0] || header[k])) }));
  });
  return rows;
}
function parseAttendance(text, subs) {
  const out = {};
  text.split(/\n+/).forEach((line) => {
    const ms = matches(line, subs); if (!ms.length) return;
    const nums = (line.replace(/\d+(\.\d+)?\s*%/g, "").match(/\d+/g) || []).map(Number); if (nums.length < 2) return;
    const [x, y] = nums; out[ms[0].id] = { p: Math.min(x, y), t: Math.max(x, y) };
  });
  return Object.entries(out).map(([subId, v]) => ({ subId, ...v, ok: true }));
}
async function readSheet(file) {
  if (!window.XLSX) await loadScript("/ocr/xlsx.full.min.js");
  const wb = window.XLSX.read(await file.arrayBuffer(), { type: "array" }), grids = [], lines = [];
  wb.SheetNames.forEach((n) => { const g = window.XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, defval: "", raw: false }); grids.push(g); g.forEach((r) => lines.push(r.filter((x) => String(x).trim()).join("   "))); });
  return { text: lines.join("\n"), grids };
}
async function readPdf(file, onProgress) {
  if (!window.pdfjsLib) { await loadScript("/ocr/pdf.min.js"); window.pdfjsLib.GlobalWorkerOptions.workerSrc = "/ocr/pdf.worker.min.js"; }
  const pdf = await window.pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise, pages = Math.min(pdf.numPages, 4); let text = "";
  for (let p = 1; p <= pages; p++) { const tc = await (await pdf.getPage(p)).getTextContent(), rows = {};
    tc.items.forEach((it) => { const y = Math.round(it.transform[5] / 4); (rows[y] = rows[y] || []).push(it); });
    Object.keys(rows).map(Number).sort((a, b) => b - a).forEach((y) => { text += rows[y].sort((a, b) => a.transform[4] - b.transform[4]).map((i) => i.str).join("   ") + "\n"; }); }
  if (text.replace(/\s/g, "").length < 40) { text = "";
    for (let p = 1; p <= pages; p++) { const page = await pdf.getPage(p), vp = page.getViewport({ scale: 2 }), cv = document.createElement("canvas"); cv.width = vp.width; cv.height = vp.height;
      await page.render({ canvasContext: cv.getContext("2d"), viewport: vp }).promise; const blob = await new Promise((r) => cv.toBlob(r, "image/png")); text += (await readText(blob, onProgress)) + "\n"; } }
  return { text };
}
async function readFile(file, onProgress) {
  const name = (file.name || "").toLowerCase();
  if (/\.(xlsx|xls|csv)$/.test(name)) return readSheet(file);
  if (name.endsWith(".pdf") || file.type === "application/pdf") return readPdf(file, onProgress);
  return { text: await readText(file, onProgress) };
}
const isDay = (x) => /^(mon|tue|wed|thu|fri|sat)[a-z]*\.?$/i.test(String(x).trim());
const dayOf = (x) => DAYS[String(x).trim().slice(0, 3).toLowerCase()];
const timeOf = (x) => { const m = String(x).match(/(\d{1,2})[:.](\d{2})\s*(am|pm)?/i); return m ? to24(m[1], m[2], m[3]) : ""; };
function parseGrid(g, subs) {
  const rows = [], n = g.length; let hr = -1;
  for (let r = 0; r < n; r++) if (g[r].filter(isDay).length >= 2) { hr = r; break; }
  if (hr >= 0) { const colDay = {}; g[hr].forEach((x, c) => { if (isDay(x)) colDay[c] = dayOf(x); }); let last = "";
    for (let r = hr + 1; r < n; r++) { const t = g[r].map((x, c) => (!colDay[c] && !matches(String(x), subs).length ? timeOf(x) : "")).find(Boolean); if (t) last = t;
      Object.keys(colDay).forEach((c) => matches(String(g[r][c] || ""), subs).forEach((s) => rows.push({ day: colDay[c], time: last, subId: s.id, ok: !!last }))); }
    return rows; }
  let dc = -1; for (let c = 0; c < Math.max(0, ...g.map((r) => r.length)); c++) if (g.filter((r) => isDay(r[c])).length >= 2) { dc = c; break; }
  if (dc < 0) return rows;
  let tr = -1; for (let r = 0; r < n; r++) if (g[r].filter((x) => timeOf(x)).length >= 2) { tr = r; break; }
  if (tr < 0) return rows; let day = "";
  for (let r = 0; r < n; r++) { if (isDay(g[r][dc])) day = dayOf(g[r][dc]); if (r === tr || !day) continue;
    g[r].forEach((x, c) => { if (c !== dc) matches(String(x), subs).forEach((s) => { const t = timeOf(g[tr][c]); rows.push({ day, time: t, subId: s.id, ok: !!t }); }); }); }
  return rows;
}
Object.assign(window, { nfsuOcr: { readText, readFile, parseTimetable, parseAttendance, parseGrid } });
export { readText, readFile, parseTimetable, parseAttendance, parseGrid };

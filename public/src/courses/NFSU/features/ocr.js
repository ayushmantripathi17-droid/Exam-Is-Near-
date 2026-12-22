// On-device OCR for timetables and attendance sheets (nothing is uploaded). Engine files live in /ocr/.
let engine = null;
const DAYS = { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat" };
function loadScript(src) { return new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => no(new Error("Could not load the scanner")); document.head.appendChild(s); }); }
async function shrink(file) {
  const bmp = await createImageBitmap(file), w = Math.min(2000, bmp.width), h = Math.round(bmp.height * (w / bmp.width));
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
function matches(line, subs) { return subs.map((s) => ({ s, sc: score(line, s.name) })).filter((x) => x.sc >= 0.6).sort((a, b) => b.sc - a.sc).map((x) => x.s); }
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
Object.assign(window, { nfsuOcr: { readText, parseTimetable, parseAttendance } });
export { readText, parseTimetable, parseAttendance };

// Which timetable applied on which date, holidays, and how many classes that makes.
// d.tt is always the newest timetable; d.ttHist = [{ from: "YYYY-MM-DD" ("" = the start), tt }] keeps earlier ones.
const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const pad = (n) => String(n).padStart(2, "0");
export const dayIso = (t) => `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
const has = (tt) => Object.values(tt || {}).some((l) => l && l.length);
const copy = (x) => JSON.parse(JSON.stringify(x || {}));

export function ttOn(d, date) {
  const h = d.ttHist;
  if (!h || !h.length) return d.tt || {};
  let pick = h[0];
  h.forEach((v) => { if (v.from <= date) pick = v; });
  return pick.tt || {};
}
export const isHoliday = (d, date) => !!(d.holidays && d.holidays[date]);
export const classesOn = (d, date) => (isHoliday(d, date) ? [] : ttOn(d, date)[WD[new Date(date + "T00:00:00").getDay()]] || []);

// Classes per subject from one date to another, both included.
export function countClasses(d, from, to) {
  const out = {};
  if (!from || !to) return out;
  const t = new Date(from + "T00:00:00"), end = new Date(to + "T00:00:00");
  for (let k = 0; t <= end && k < 400; k++, t.setDate(t.getDate() + 1)) classesOn(d, dayIso(t)).forEach((c) => { out[c.sub] = (out[c.sub] || 0) + 1; });
  return out;
}

// Called after d.tt changes, so that dates before the change keep the timetable they had.
// from = the date the user says the new one starts; fix = only correcting a mistake.
export function recordChange(d, before, { today, from = "", fix = false }) {
  if (JSON.stringify(before || {}) === JSON.stringify(d.tt || {})) return;
  const h = d.ttHist, last = h && h.length ? h[h.length - 1] : null;
  if (!has(before)) { if (!d.ttSince) d.ttSince = today; if (last) last.tt = copy(d.tt); return; }
  if (fix) { if (last) last.tt = copy(d.tt); return; }
  const start = from || (last && last.from > today ? last.from : today);
  // Entering the timetable for the first time is not a change of timetable.
  if (!last && !from && d.ttSince && d.ttSince >= start) return;
  const kept = (h && h.length ? h : [{ from: "", tt: copy(before) }]).filter((v) => v.from < start);
  d.ttHist = [...kept, { from: start, tt: copy(d.tt) }];
}

// Consecutive holiday dates as [first, last] pairs.
export function holidayRanges(d) {
  const out = [];
  Object.keys(d.holidays || {}).sort().forEach((k) => {
    const last = out[out.length - 1];
    if (last) { const next = new Date(last[1] + "T00:00:00"); next.setDate(next.getDate() + 1); if (dayIso(next) === k) { last[1] = k; return; } }
    out.push([k, k]);
  });
  return out;
}

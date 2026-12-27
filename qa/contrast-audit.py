import json, sys, re
from playwright.sync_api import sync_playwright
PORT = sys.argv[1]
SEED = {
 "att": {"s4-const2": {"p": 7, "t": 23}, "s4-family2": {"p": 20, "t": 22}, "s4-specific": {"p": 15, "t": 22}},
 "log": [{"d": "2026-12-%02d" % (10 + i), "t": "10:00", "s": "s4-const2", "p": i % 3 != 0} for i in range(10)] + [{"d": "2026-12-22", "t": "11:00", "s": "s4-family2", "p": 1}],
 "tt": {"Mon": [{"time": "10:00", "sub": "Constitutional Law II", "room": "A-12"}], "Tue": [{"time": "10:00", "sub": "Family Law II", "room": ""}], "Wed": [{"time": "11:00", "sub": "Law of Specific Contract", "room": "B-4"}], "Thu": [{"time": "10:00", "sub": "Constitutional Law II", "room": ""}], "Fri": [{"time": "14:00", "sub": "Programming in Python", "room": ""}], "Sat": [{"time": "10:00", "sub": "Family Law II", "room": ""}]},
 "tasks": [{"id": "a", "title": "Moot memorial draft", "sub": "Family Law II", "due": "2026-12-30", "done": False, "file": {"name": "moot.pdf", "size": 2400000, "url": "https://example.com/x", "path": "p"}}, {"id": "b", "title": "Case brief", "sub": "Specific Contract", "due": "2026-12-20", "done": False}],
 "grades": {"s4-const2": "A+", "s4-family2": "A"}, "hist": {"1": {"sgpa": 7.2, "credits": 24}, "2": {"sgpa": 7.8, "credits": 24}, "3": {"sgpa": 8.1, "credits": 24}}, "goalCpi": "8.5", "targetSgpa": "8.5", "semEnd": "2027-04-20", "semStart": "2026-11-02", "estimated": True,
}
JS = r"""
() => {
  const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); };
  const blend = (fg, bg, a) => ({ r: fg.r * a + bg.r * (1 - a), g: fg.g * a + bg.g * (1 - a), b: fg.b * a + bg.b * (1 - a) });
  const bgOf = (el) => { let layers = [], skip = false;
    for (let e = el; e; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.backgroundImage !== "none" && /gradient/.test(cs.backgroundImage)) return { skip: true }; const c = parse(cs.backgroundColor); if (c && c.a > 0) { layers.push(c); if (c.a >= .99) break; } }
    let base = { r: 255, g: 255, b: 255 }; const bb = parse(getComputedStyle(document.body).backgroundColor); if (bb && bb.a > .5) base = bb; else { const hb = parse(getComputedStyle(document.documentElement).backgroundColor); if (hb && hb.a > .5) base = hb; }
    for (let i = layers.length - 1; i >= 0; i--) base = blend(layers[i], base, layers[i].a); return base; };
  const opac = (el) => { let o = 1; for (let e = el; e; e = e.parentElement) o *= parseFloat(getComputedStyle(e).opacity); return o; };
  const out = [];
  const root = document.getElementById("main-content") || document.body;
  const scope = [...root.querySelectorAll("*"), ...document.querySelectorAll("#course-selector-overlay *, #nfsu-setup *, #nfsu-tabbar *")];
  for (const el of scope) {
    const own = [...el.childNodes].filter((n) => n.nodeType === 3 && n.nodeValue.trim().length > 0).map((n) => n.nodeValue.trim()).join(" ");
    if (!own) continue; const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
    const cs = getComputedStyle(el); if (cs.visibility === "hidden" || cs.display === "none") continue;
    const bg = bgOf(el); if (bg.skip) continue; const fgc = parse(cs.color); if (!fgc) continue;
    const o = opac(el), eff = blend(fgc, bg, fgc.a * o); const L1 = lum(eff), L2 = lum(bg), ratio = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
    const size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight) >= 700, large = size >= 24 || (size >= 18.66 && bold);
    if (ratio < (large ? 3 : 4.5)) out.push({ text: own.slice(0, 40), ratio: +ratio.toFixed(2), tag: el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.split(" ")[0] : ""), size, fg: cs.color, bg: `rgb(${Math.round(bg.r)},${Math.round(bg.g)},${Math.round(bg.b)})` });
  }
  return out;
}
"""
VIEWS = [("home","switchView('dashboard')"),("syllabus","switchView('subjects')"),("att-overview","switchView('campus');campusAttView('overview');campusTab('attendance')"),("att-monthly","switchView('campus');campusAttView('monthly');campusTab('attendance')"),
 ("tasks","switchView('campus');campusTab('tasks')"),("sgpa","switchView('campus');campusTab('grades')"),("timetable","switchView('campus');campusTab('timetable')"),("goals","switchView('campus');campusTab('goals')"),
 ("profile","switchView('profile')"),("files","switchView('files')"),("ai","switchView('ai')"),("sync","switchView('sync')"),("flashcards","switchView('flashcards')"),("quiz","switchView('quiz')")]
total = 0; report = {}
with sync_playwright() as p:
    b = p.chromium.launch()
    for theme in ["light", "dark"]:
        pg = b.new_page(viewport={"width": 390, "height": 844}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:120]))
        pg.goto(f"http://localhost:{PORT}/nfsu.html", wait_until="networkidle"); pg.wait_for_timeout(1200)
        pg.evaluate(f"document.documentElement.setAttribute('data-theme','{theme}')")
        pg.evaluate("switchCourse('nfsu4')"); pg.wait_for_timeout(1200); pg.evaluate("nfsuSetupLater&&nfsuSetupLater()")
        pg.evaluate("localStorage.setItem('nfsu_campus_v1', JSON.stringify(%s))" % json.dumps(SEED))
        for name, code in VIEWS:
            try: pg.evaluate(code)
            except Exception as e: errs.append(name + ":" + str(e)[:80])
            pg.wait_for_timeout(500)
            bad = pg.evaluate(JS); report[(theme, name)] = bad; total += len(bad)
        pg.evaluate("localStorage.removeItem('activeCourse'); showCourseSelector()"); pg.wait_for_timeout(400)
        bad = pg.evaluate(JS); report[(theme, "picker")] = bad; total += len(bad)
        pg.evaluate("document.getElementById('course-selector-overlay').remove()")
        pg.evaluate("sessionStorage.removeItem('nfsu_setup_seen'); localStorage.removeItem('nfsu_setup_never'); switchCourse('nfsu4')"); pg.wait_for_timeout(1500)
        pg.evaluate("switchView('dashboard')"); pg.wait_for_timeout(1200)
        bad = pg.evaluate(JS); report[(theme, "setup-popup")] = bad; total += len(bad)
        if errs: print(theme, "ERRORS:", errs[:5])
for k, v in report.items():
    if v: print(f"{k[0]:5} {k[1]:13} {len(v):3} low-contrast  e.g. " + " | ".join(f"'{x['text']}' {x['ratio']} {x['fg']} on {x['bg']}" for x in v[:2]))
print("TOTAL FAILURES:", total)

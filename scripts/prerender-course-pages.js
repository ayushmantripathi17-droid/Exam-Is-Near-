#!/usr/bin/env node
// scripts/prerender-course-pages.js — runs after `vite build` (see the "build" script).
// The app is a single client-rendered page, so link previews (WhatsApp, Telegram, Facebook) and
// crawlers that do not run JavaScript would see the HOME page's title and description for every
// /course/<id> URL. This writes dist/course/<id>/index.html: a copy of the built index.html with that
// course's own title, description, canonical and social tags (same text the app sets at runtime,
// from public/src/config/seo-meta.json). Firebase Hosting serves these static files before any
// rewrite, so the page and its JavaScript behave exactly as before.
"use strict";
const fs = require("fs");
const path = require("path");

const DIST = path.join(__dirname, "..", "dist");
const META = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "public", "src", "config", "seo-meta.json"), "utf8"));
const SITE = "https://exam-is-near.web.app";
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const base = fs.readFileSync(path.join(DIST, "index.html"), "utf8");

// Replace the content="" of a <meta>/<link> found by a regex on its identifying attribute; fail loudly if
// the home page markup changed and the tag is gone, instead of silently shipping wrong tags.
function setTag(html, idRegex, attr, value, label) {
  const re = new RegExp(`(<(?:meta|link)\\b[^>]*${idRegex}[^>]*?${attr}=")[^"]*(")`, "i");
  if (!re.test(html)) throw new Error(`prerender: ${label} tag not found in dist/index.html`);
  return html.replace(re, `$1${esc(value)}$2`);
}

let made = 0;
for (const [key, m] of Object.entries(META)) {
  if (!key.startsWith("course:") || key.startsWith("course:nfsu")) continue;
  const id = key.slice("course:".length);
  if (!/^[a-z0-9-]+$/.test(id)) throw new Error("bad course id " + id);
  const url = `${SITE}/course/${id}`;
  let html = base;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`);
  html = setTag(html, 'name="description"', "content", m.desc, "description");
  html = setTag(html, 'property="og:title"', "content", m.title, "og:title");
  html = setTag(html, 'property="og:description"', "content", m.desc, "og:description");
  html = setTag(html, 'property="og:url"', "content", url, "og:url");
  html = setTag(html, 'name="twitter:title"', "content", m.title, "twitter:title");
  html = setTag(html, 'name="twitter:description"', "content", m.desc, "twitter:description");
  html = setTag(html, 'rel="canonical"', "href", url, "canonical");
  const dir = path.join(DIST, "course", id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  made++;
}
console.log(`prerendered ${made} course pages into dist/course/`);

const NFSU_SITE = "https://exam-is-near.web.app";
// NFSU has its own page: own title, no ads, no competitive-exam text, not mixed into the main site.
const nt = "NFSU Study Companion — B.Sc. LL.B.";
const nd = "Subjects, notes, flashcards and practice for NFSU B.Sc. LL.B. students.";
let n = base
  .replace(/<title>[^<]*<\/title>/, `<title>${nt}</title>`)
  .replace(/<script[^>]*adsbygoogle\.js[^>]*><\/script>/g, "")
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "")
  .replace(/<meta name="keywords"[^>]*>/, "")
  .replace(/Exam Is Near by ArkSetu/g, "ArkSetu · NFSU Law")
  .replace(/<div class="brand-sub">Exam Is Near<\/div>/, '<div class="brand-sub">NFSU B.Sc. LL.B.</div>')
  .replace(/<h1 class="sr-only">[^<]*<\/h1>/, '<h1 class="sr-only">ArkSetu NFSU: B.Sc. LL.B. study companion</h1>')
  .replace(/<!-- SEO content block[\s\S]*?(?=<div id="app">)/, "")
  .replace(/(<div[^>]*>\s*🎯 Rank Predictor\s*<\/div>|<span[^>]*>\s*🎯 Rank Predictor\s*<\/span>)/g, "");
for (const [id, v] of [['name="description"', nd], ['property="og:title"', nt], ['property="og:description"', nd],
  ['property="og:url"', `${NFSU_SITE}/nfsu`], ['name="twitter:title"', nt], ['name="twitter:description"', nd]]) n = setTag(n, id, "content", v, id);
n = setTag(n, 'rel="canonical"', "href", `${NFSU_SITE}/nfsu`, "canonical");
fs.writeFileSync(path.join(DIST, "nfsu.html"), n);
// The NFSU website: same app, its own folder, NFSU page as home, no admin or exam pages.
const NDIST = path.join(__dirname, "..", "dist-nfsu");
fs.rmSync(NDIST, { recursive: true, force: true });
fs.cpSync(DIST, NDIST, { recursive: true });
for (const x of ["ocr", "course", "admin.html", "finance.html", "console.html", "landing.html", "rankJEE.html", "rankNEET.html", "sitemap.xml", "robots.txt", "nfsu.html"])
  fs.rmSync(path.join(NDIST, x), { recursive: true, force: true });
fs.writeFileSync(path.join(NDIST, "index.html"), n);

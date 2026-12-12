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
  if (!key.startsWith("course:")) continue;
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

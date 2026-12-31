// Runs after the build: the website becomes "/", the app moves to "/app".
const fs = require("fs");
const read = (f) => fs.readFileSync(f, "utf8");
const app = read("dist/index.html");
const head = app.slice(0, app.indexOf("</head>"));

// Keep the old homepage's search signals on the new homepage.
const seo = [/<title>[\s\S]*?<\/title>/, /<meta\s+(?:name|property)=["'](?:description|keywords|author|robots|google-|msvalidate|og:|twitter:)[^>]*>/g,
  /<link\s+rel=["']canonical["'][^>]*>/, /<script\s+type=["']application\/ld\+json["']>[\s\S]*?<\/script>/g]
  .flatMap((re) => head.match(re) || []).join("\n");

// The website shows to every browser visitor. Only the installed app and links carrying
// app instructions (notifications, payments, coupons) skip straight to the app.
const redirect = `<script>(function(){var q=new URLSearchParams(location.search);if(q.has("home"))return;
var other=[...q.keys()].some(function(k){return !/^(utm_|gclid|fbclid)/.test(k)});
if(other||/^#(dashboard|ai)/.test(location.hash)||matchMedia("(display-mode: standalone)").matches||document.referrer.indexOf("android-app://")===0)
location.replace("/app"+location.search+location.hash)})()</script>`;

const APP = "https://exam-is-near.web.app";
const home = read("website/public/index.html")
  .replace(/<title>[\s\S]*?<\/title>/, "").replace(/<meta name="description"[^>]*>/, "")
  .replaceAll(`href="${APP}/"`, 'href="/app"').replaceAll(`href="${APP}"`, 'href="/app"').replaceAll(`href="${APP}/`, 'href="/')
  .replace('<meta charset="utf-8">', `<!doctype html><meta charset="utf-8">${redirect}\n${seo}`)
  .replace(/^<!doctype html>/i, "");

fs.writeFileSync("dist/app.html", app.replace(/(<link\s+rel=["']canonical["']\s+href=["'])[^"']*/, `$1${APP}/app`));
fs.writeFileSync("dist/index.html", home);
fs.cpSync("website/public/courses", "dist/courses", { recursive: true });
fs.cpSync("website/public/syllabus", "dist/syllabus", { recursive: true });
fs.cpSync("website/public/img", "dist/img", { recursive: true });
for (const f of ["signin.html", "stats.html", "visit.js", "buy.html", "theme.js", "offer.js"]) fs.copyFileSync("website/public/" + f, "dist/" + f);
console.log("website at /, app at /app");

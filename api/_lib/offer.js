// Checks a seasonal offer before it is published on the website.
function cleanOffer(p) {
  const fail = (m) => { throw Object.assign(new Error(m), { code: 400 }); };
  const text = (v, n) => String(v || "").trim().slice(0, n);
  const o = { on: p.on === true, title: text(p.title, 80), text: text(p.text, 200), cta: text(p.cta, 30), code: text(p.code, 30), link: text(p.link, 300),
    start: text(p.start, 10), end: text(p.end, 10), anim: ["snow", "confetti", "lights", "stars"].includes(p.anim) ? p.anim : "none", image: String(p.image || "") };
  if (o.on && !o.title) fail("Add a title before switching the offer on.");
  if (o.link && !/^(https:\/\/|\/(?!\/))[^\s"'<>]*$/.test(o.link)) fail("The link must start with https:// or /");
  if (o.image && (o.image.length > 320000 || !/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(o.image))) fail("Use a smaller PNG, JPG, WebP or GIF image.");
  if ([o.start, o.end].some((d) => d && !/^\d{4}-\d{2}-\d{2}$/.test(d)) || (o.start && o.end && o.end < o.start)) fail("Check the start and end dates.");
  return o;
}
module.exports = { cleanOffer };

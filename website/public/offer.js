// Seasonal offer banner. The text comes from the console; it is placed with textContent only.
(function () {
  var css = ".sof{position:relative;overflow:hidden;margin:14px auto;max-width:1100px;width:calc(100% - 28px);border-radius:16px;padding:18px 48px 18px 20px;display:flex;gap:18px;align-items:center;flex-wrap:wrap;color:#fff;background:linear-gradient(110deg,#23357f,#3453b8,#23357f);background-size:220% 100%;animation:sofin .6s ease-out,sofbg 7s ease infinite}" +
    ".sof>*{position:relative;z-index:1}.sof img{max-width:150px;max-height:120px;border-radius:10px}.sof h2{font-size:22px;margin:0}.sof p{margin:4px 0;color:#fff}.sof a{background:#fff;color:#23357f;border-radius:8px;padding:10px 20px;font-weight:700;text-decoration:none}.sof button{position:absolute;top:8px;right:12px;background:none;border:0;color:#fff;font-size:22px;cursor:pointer;z-index:2}.sof code{border:1px dashed #fff;border-radius:6px;padding:2px 8px}" +
    ".sof i{position:absolute;z-index:0;top:-24px;font-style:normal;animation:sofall linear infinite;pointer-events:none}@keyframes sofin{from{transform:translateY(-16px);opacity:0}}@keyframes sofbg{50%{background-position:100% 0}}@keyframes sofall{to{transform:translateY(230px) rotate(320deg)}}@media(prefers-reduced-motion:reduce){.sof,.sof i{animation:none}.sof i{display:none}}";
  var SHAPES = { snow: ["❄"], confetti: ["🎉", "🎊", "✨"], lights: ["🪔", "✨"], stars: ["⭐", "✨"], none: [] };
  function el(tag, text) { var e = document.createElement(tag); if (text) e.textContent = text; return e; }
  window.renderOffer = function (o, host) {
    if (!document.getElementById("sof-css")) { var st = el("style", css); st.id = "sof-css"; document.head.appendChild(st); }
    var box = el("div"); box.className = "sof";
    var shapes = SHAPES[o.anim] || [];
    for (var i = 0; shapes.length && i < 18; i++) { var p = el("i", shapes[i % shapes.length]); p.style.cssText = "left:" + (i * 5.6) + "%;animation-duration:" + (4 + i % 5) + "s;animation-delay:-" + (i % 7) + "s"; box.appendChild(p); }
    if (/^data:image\//.test(o.image || "")) { var im = el("img"); im.src = o.image; im.alt = ""; box.appendChild(im); }
    var t = el("div"); t.appendChild(el("h2", o.title)); if (o.text) t.appendChild(el("p", o.text));
    if (o.code) { var c = el("p", "Code: "); c.appendChild(el("code", o.code)); t.appendChild(c); }
    if (o.end) { var days = Math.ceil((Date.parse(o.end + "T23:59:59+05:30") - Date.now()) / 864e5); if (days > 0) t.appendChild(el("p", days === 1 ? "Ends today" : days + " days left")); }
    box.appendChild(t);
    if (/^(https:\/\/|\/(?!\/))/.test(o.link || "")) { var a = el("a", o.cta || "See offer"); a.href = o.link; box.appendChild(a); }
    var x = el("button", "×"); x.setAttribute("aria-label", "Close offer"); x.onclick = function () { box.remove(); }; box.appendChild(x);
    host.replaceChildren(box);
  };
  if (document.documentElement.dataset.nofetch) return;
  // Shown until the console saves an offer of its own.
  var NEW_YEAR = { on: true, title: "New Year price: ₹149", text: "One course at ₹149. Start 2027 with a clear plan.", cta: "Get the offer", link: "/signin.html", start: "2026-12-31", end: "2027-01-29", anim: "confetti" };
  function isProNow() { try { var c = JSON.parse(localStorage.getItem("ein_pro_cache")); return !!(c && c.active && c.expiresAt > Date.now()); } catch (e) { return false; } }
  var inApp = !!document.getElementById("pro-upgrade-modal");
  if (inApp && isProNow()) return;
  function place(o) {
    var today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
    if (!o.on || !o.title || (o.start && today < o.start) || (o.end && today > o.end)) return;
    var host = document.createElement("div"), header = document.querySelector("header, .header");
    if (header) header.parentNode.insertBefore(host, header.nextSibling); else document.body.prepend(host);
    window.renderOffer(o, host);
    // Pro status can arrive after the page loads: take the offer away when it does.
    if (inApp) [2000, 6000, 15000].forEach(function (ms) { setTimeout(function () { if (isProNow()) host.remove(); }, ms); });
    var a = host.querySelector("a");
    if (a && inApp && window.openProModal) a.onclick = function (e) { e.preventDefault(); window.openProModal(); };
  }
  fetch("https://firestore.googleapis.com/v1/projects/exam-is-near/databases/(default)/documents/public/offer")
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || !d.fields) return place(NEW_YEAR);
      var o = {}; Object.keys(d.fields).forEach(function (k) { var v = d.fields[k]; o[k] = "booleanValue" in v ? v.booleanValue : v.stringValue; });
      place(o);
    }).catch(function () { place(NEW_YEAR); });
})();

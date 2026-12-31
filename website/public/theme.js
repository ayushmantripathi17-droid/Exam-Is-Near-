// Light by day, dark from 7 PM to 6 AM on the visitor's own clock.
(function () {
  function set() { var h = new Date().getHours(); document.documentElement.setAttribute("data-theme", h >= 19 || h < 6 ? "dark" : "light"); }
  set(); setInterval(set, 60000);
})();

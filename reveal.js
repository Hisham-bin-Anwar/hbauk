/* reveal.js — shared scroll-in animation observer.
   Selects card/row-type elements by existing class names, marks them
   for animation, and reveals them as they enter the viewport.
   Siblings in the same container stagger. No manual classes needed in HTML.
   If JS is off, nothing is hidden (the .reveal class is added by JS). */
(function () {
  "use strict";

  var SELECTORS = [
    ".row",
    ".cur-card",
    ".skill-row",
    ".cap-line",
    ".project",
    ".fact",
    ".curious-card",
    ".diary-entry",
    ".quote-item",
    ".photo",
    ".reveal-item"
  ].join(",");

  function init() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll(SELECTORS));
    if (!nodes.length) return;

    // stagger siblings within the same parent
    var seen = [];
    var idx = [];
    nodes.forEach(function (el) {
      el.classList.add("reveal");
      var p = el.parentElement;
      var k = seen.indexOf(p);
      if (k === -1) { seen.push(p); idx.push(0); k = seen.length - 1; }
      var i = idx[k]++;
      el.style.setProperty("--reveal-delay", Math.min(i, 8) * 60 + "ms");
    });

    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.08 });

    nodes.forEach(function (el) { io.observe(el); });
  }

  if (document.readyState !== "loading") init();
  else document.addEventListener("DOMContentLoaded", init);
})();

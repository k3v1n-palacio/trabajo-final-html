/**
 * Módulo: Counters
 * Anima las métricas numéricas (data-count) cuando entran en pantalla.
 * Ej.: <span data-count="1200000" data-suffix="+">0</span>
 */
(function (CV) {
  "use strict";

  var format = function (n) { return Math.round(n).toLocaleString("es-CO"); };

  var animate = function (el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var duration = 1600;
    var start = null;

    var step = function (ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = target * eased;
      el.textContent = prefix + (decimals ? value.toFixed(decimals).replace(".", ",") : format(value)) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  CV.counters = {
    init: function () {
      var els = document.querySelectorAll("[data-count]");
      if (!els.length) return;
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduce || !("IntersectionObserver" in window)) return; // El HTML ya trae el valor final

      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animate(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      els.forEach(function (el) { observer.observe(el); });
    }
  };
})(window.CineVerso = window.CineVerso || {});

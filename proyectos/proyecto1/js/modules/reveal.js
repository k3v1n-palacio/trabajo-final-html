/**
 * Módulo: Reveal
 * Anima la aparición de elementos con la clase .reveal usando
 * IntersectionObserver (sin coste de scroll). Si el usuario prefiere
 * movimiento reducido, los elementos se muestran directamente.
 */
(function (CV) {
  "use strict";

  CV.reveal = {
    init: function () {
      var items = document.querySelectorAll(".reveal");
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduce || !("IntersectionObserver" in window)) {
        items.forEach(function (el) { el.classList.add("is-visible"); });
        return;
      }

      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -60px 0px", threshold: 0.12 });

      items.forEach(function (el) { observer.observe(el); });
    }
  };
})(window.CineVerso = window.CineVerso || {});

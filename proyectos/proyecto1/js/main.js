/**
 * CineVerso — Punto de entrada de JavaScript
 * Cada funcionalidad vive en su propio módulo dentro de /js/modules y se
 * registra en el espacio de nombres global "CineVerso". Este archivo solo
 * los inicializa. Se usan scripts clásicos (no type="module") para que el
 * sitio funcione abriendo los .html directamente desde tu equipo (file://).
 */
(function (CV) {
  "use strict";

  document.documentElement.classList.remove("no-js");

  var initBackToTop = function () {
    var btn = document.querySelector(".back-to-top");
    if (!btn) return;
    window.addEventListener("scroll", function () {
      btn.classList.toggle("is-visible", window.scrollY > 600);
    }, { passive: true });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0 });
      var skip = document.getElementById("contenido");
      if (skip) skip.focus({ preventScroll: true });
    });
  };

  var initYear = function () {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  };

  var initNewsletter = function () {
    var form = document.getElementById("newsletterForm");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector("input");
      var msg = document.getElementById("newsletterMsg");
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
      input.setAttribute("aria-invalid", ok ? "false" : "true");
      msg.textContent = ok ? "¡Listo! Te avisaremos de cada estreno." : "Escribe un correo válido.";
      if (ok) form.reset();
    });
  };

  document.addEventListener("DOMContentLoaded", function () {
    ["navbar", "reveal", "counters", "filters", "contactForm"].forEach(function (name) {
      if (CV[name] && typeof CV[name].init === "function") CV[name].init();
    });
    initBackToTop();
    initYear();
    initNewsletter();
  });
})(window.CineVerso = window.CineVerso || {});

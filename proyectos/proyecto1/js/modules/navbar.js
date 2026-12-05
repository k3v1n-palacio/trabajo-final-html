/**
 * Módulo: Navbar
 * - Añade sombra a la barra fija al hacer scroll.
 * - Cierra el menú hamburguesa al elegir un enlace o pulsar Escape (móvil).
 */
(function (CV) {
  "use strict";

  CV.navbar = {
    init: function () {
      var nav = document.querySelector(".cv-navbar");
      if (!nav) return;

      // Sombra al desplazarse
      var onScroll = function () {
        nav.classList.toggle("is-scrolled", window.scrollY > 12);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });

      var menu = document.getElementById("mainNav");
      if (!menu || !window.bootstrap) return;
      var collapse = bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });

      // Cerrar menú móvil al pulsar un enlace
      menu.querySelectorAll(".nav-link, .btn").forEach(function (link) {
        link.addEventListener("click", function () {
          if (menu.classList.contains("show")) collapse.hide();
        });
      });

      // Cerrar con la tecla Escape y devolver el foco al botón
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && menu.classList.contains("show")) {
          collapse.hide();
          var toggler = document.querySelector(".navbar-toggler");
          if (toggler) toggler.focus();
        }
      });
    }
  };
})(window.CineVerso = window.CineVerso || {});

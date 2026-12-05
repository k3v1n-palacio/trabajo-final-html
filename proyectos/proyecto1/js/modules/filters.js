/**
 * Módulo: Filters
 * Filtra las tarjetas del catálogo (productos.html) por categoría.
 * Botones: [data-filter="todos|planes|alquiler|empresas"]
 * Tarjetas: [data-category="planes"]
 */
(function (CV) {
  "use strict";

  CV.filters = {
    init: function () {
      var buttons = document.querySelectorAll("[data-filter]");
      var cards = document.querySelectorAll("[data-category]");
      var status = document.getElementById("filterStatus");
      if (!buttons.length) return;

      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var filter = btn.getAttribute("data-filter");
          var visible = 0;

          buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });

          cards.forEach(function (card) {
            var show = filter === "todos" || card.getAttribute("data-category") === filter;
            card.hidden = !show;
            if (show) visible++;
          });

          // Anuncia el resultado a lectores de pantalla
          if (status) status.textContent = "Mostrando " + visible + " opciones.";
        });
      });
    }
  };
})(window.CineVerso = window.CineVerso || {});

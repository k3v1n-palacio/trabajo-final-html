/**
 * Módulo: ContactForm
 * Validación accesible del formulario de contacto (contacto.html).
 * - Valida nombre, correo y mensaje en tiempo real y al enviar.
 * - Muestra errores con aria-invalid + aria-describedby.
 * - Lleva el foco al primer campo con error.
 * - Simula el envío (sustituye "sendMessage" por tu servicio real:
 *   Formspree, EmailJS, tu API, etc.).
 */
(function (CV) {
  "use strict";

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var rules = {
    nombre: function (v) {
      if (!v.trim()) return "Escribe tu nombre.";
      if (v.trim().length < 3) return "El nombre debe tener al menos 3 caracteres.";
      return "";
    },
    correo: function (v) {
      if (!v.trim()) return "Escribe tu correo electrónico.";
      if (!EMAIL_RE.test(v.trim())) return "Escribe un correo válido, por ejemplo nombre@correo.com.";
      return "";
    },
    mensaje: function (v) {
      if (!v.trim()) return "Cuéntanos en qué podemos ayudarte.";
      if (v.trim().length < 15) return "El mensaje debe tener al menos 15 caracteres.";
      return "";
    },
    privacidad: function (_v, field) {
      return field.checked ? "" : "Debes aceptar la política de privacidad.";
    }
  };

  var validateField = function (field) {
    var rule = rules[field.name];
    if (!rule) return true;
    var message = rule(field.value, field);
    var feedback = document.getElementById(field.id + "-error");

    field.classList.toggle("is-invalid", !!message);
    field.classList.toggle("is-valid", !message && field.type !== "checkbox");
    field.setAttribute("aria-invalid", message ? "true" : "false");
    if (feedback) feedback.textContent = message;
    return !message;
  };

  // Simulación de envío. Reemplázala por una petición fetch() a tu backend.
  var sendMessage = function (data) {
    return new Promise(function (resolve) { setTimeout(function () { resolve(data); }, 900); });
  };

  CV.contactForm = {
    init: function () {
      var form = document.getElementById("contactForm");
      if (!form) return;

      var fields = form.querySelectorAll("[name]");
      var submit = form.querySelector("[type=submit]");
      var success = document.getElementById("formSuccess");

      // Preselecciona el asunto si llega en la URL (ej. contacto.html?asunto=empresas)
      var asunto = new URLSearchParams(window.location.search).get("asunto");
      var select = document.getElementById("asunto");
      if (asunto && select && select.querySelector('option[value="' + asunto + '"]')) select.value = asunto;

      // Validación en tiempo real tras el primer "blur"
      fields.forEach(function (field) {
        field.addEventListener("blur", function () {
          field.dataset.touched = "true";
          validateField(field);
        });
        field.addEventListener("input", function () {
          if (field.dataset.touched) validateField(field);
        });
        field.addEventListener("change", function () {
          if (field.type === "checkbox") validateField(field);
        });
      });

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var firstInvalid = null;

        fields.forEach(function (field) {
          field.dataset.touched = "true";
          if (!validateField(field) && !firstInvalid) firstInvalid = field;
        });

        if (firstInvalid) {
          firstInvalid.focus();
          return;
        }

        var original = submit.innerHTML;
        submit.disabled = true;
        submit.innerHTML = '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>Enviando…';

        sendMessage(Object.fromEntries(new FormData(form))).then(function () {
          form.reset();
          fields.forEach(function (f) {
            f.classList.remove("is-valid", "is-invalid");
            f.removeAttribute("aria-invalid");
            delete f.dataset.touched;
          });
          submit.disabled = false;
          submit.innerHTML = original;
          if (success) {
            success.classList.add("is-visible");
            success.focus();
          }
        });
      });
    }
  };
})(window.CineVerso = window.CineVerso || {});

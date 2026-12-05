# CineVerso — Sitio web corporativo (5 páginas)

Sitio estático en **HTML5 + Bootstrap 5.3 (CDN) + JavaScript modular** para una plataforma de películas.

## Cómo abrirlo
1. Descomprime el ZIP.
2. Haz doble clic en `index.html`. Todos los enlaces entre páginas funcionan localmente (no necesitas servidor).
   - Se requiere conexión a internet solo para cargar Bootstrap, los íconos, la fuente y el mapa desde sus CDN.

## Estructura
```
cineverso/
├── index.html        Inicio: hero, características, resumen de planes, testimonios
├── nosotros.html     Historia, misión, visión, valores y equipo
├── productos.html    Catálogo de planes/servicios con filtros y comparativa
├── clientes.html     Logos de aliados, métricas, casos de éxito y testimonios
├── contacto.html     Formulario validado, datos de contacto, mapa y FAQ
├── css/styles.css    Identidad visual (variables de color, componentes, animaciones)
├── js/main.js        Punto de entrada: inicializa los módulos
├── js/modules/
│   ├── navbar.js        Navbar fija, sombra al hacer scroll, cierre del menú móvil
│   ├── reveal.js        Animaciones de aparición (IntersectionObserver)
│   ├── counters.js      Contadores animados de métricas
│   ├── filters.js       Filtros del catálogo de productos
│   └── contact-form.js  Validación accesible del formulario
└── img/              Imágenes optimizadas (JPG progresivo)
```

## Accesibilidad y rendimiento
- Enlace "Saltar al contenido", foco visible, `aria-current`, `aria-live`, `aria-invalid` y etiquetas en todos los campos.
- Contraste WCAG AA en textos y botones; respeta `prefers-reduced-motion`.
- `loading="lazy"` en imágenes y mapa; `width`/`height` y `aspect-ratio` para evitar saltos de diseño (CLS).
- Imagen principal precargada con `fetchpriority="high"` (mejor LCP) y scripts con `defer`.

## Personalización rápida
- **Colores:** edita las variables `--cv-*` al inicio de `css/styles.css`.
- **Formulario:** en `js/modules/contact-form.js` sustituye la función `sendMessage` por tu servicio (Formspree, EmailJS o tu API).
- **Datos de contacto, precios y textos:** son de ejemplo; reemplázalos por los reales de tu negocio.

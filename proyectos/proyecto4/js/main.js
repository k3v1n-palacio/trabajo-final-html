
/* CINESTREAM — main.js */
document.addEventListener('DOMContentLoaded', function () {

  /* --- Navbar: sombra al hacer scroll --- */
  const nav = document.querySelector('.nav');
  const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --- Menú hamburguesa --- */
  const toggle = document.querySelector('.nav__toggle');
  const links = document.querySelector('.nav__links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => {
        toggle.classList.remove('open');
        links.classList.remove('open');
      })
    );
  }

  /* --- Animación de aparición al hacer scroll --- */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* --- Contadores animados (Nosotros) --- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const cObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        const dur = 1600;
        const start = performance.now();
        const tick = now => {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased).toLocaleString('es') + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        cObs.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(c => cObs.observe(c));
  }

  /* --- Filtro de catálogo (Productos) --- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const movies = document.querySelectorAll('.movie');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      movies.forEach(m => {
        const show = cat === 'all' || m.dataset.category === cat;
        m.classList.toggle('hidden', !show);
      });
    });
  });

  /* --- Slider de testimonios (Clientes) --- */
  const track = document.querySelector('.slider-track');
  if (track) {
    const slides = track.children.length;
    const dotsBox = document.querySelector('.slider-dots');
    let idx = 0;
    const perView = () => (window.innerWidth > 900 ? 3 : window.innerWidth > 600 ? 2 : 1);
    const maxIdx = () => slides - perView();
    // Generar los puntos de navegación
    const dots = [];
    for (let i = 0; i <= maxIdx(); i++) {
      const d = document.createElement('button');
      d.className = 'slider-dot';
      d.setAttribute('aria-label', 'Ir al grupo ' + (i + 1));
      dotsBox.appendChild(d);
      dots.push(d);
    }
    const go = i => {
      idx = Math.max(0, Math.min(i, maxIdx()));
      const w = track.children[0].getBoundingClientRect().width + 24;
      track.style.transform = `translateX(${-idx * w}px)`;
      dots.forEach((d, k) => d.classList.toggle('active', k === idx));
    };
    const prev = document.querySelector('.slider-btn.prev');
    const next = document.querySelector('.slider-btn.next');
    prev && prev.addEventListener('click', () => go(idx - 1));
    next && next.addEventListener('click', () => go(idx + 1));
    dots.forEach((d, k) => d.addEventListener('click', () => go(k)));
    window.addEventListener('resize', () => {
      // Reconstruir puntos si cambia la cantidad por vista
      const n = maxIdx();
      while (dots.length - 1 < n) {
        const d = document.createElement('button');
        d.className = 'slider-dot';
        dotsBox.appendChild(d);
        dots.push(d);
        d.addEventListener('click', () => go(dots.indexOf(d)));
      }
      while (dots.length - 1 > n) dotsBox.removeChild(dots.pop());
      go(idx);
    });
    go(0);
  }

  /* --- Formulario de contacto (validación + feedback) --- */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const msg = document.getElementById('formMsg');
      const name = form.nombre.value.trim();
      const email = form.email.value.trim();
      const message = form.mensaje.value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
      if (!name || !emailOk || message.length < 10) {
        msg.className = 'form-msg err';
        msg.textContent = 'Por favor completa todos los campos. El mensaje debe tener al menos 10 caracteres y el email debe ser válido.';
        return;
      }
      msg.className = 'form-msg ok';
      msg.textContent = `¡Gracias, ${name}! Tu mensaje fue enviado. Nuestro equipo te responderá dentro de 24 horas.`;
      form.reset();
    });
  }

  /* --- Año dinámico en el footer --- */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});

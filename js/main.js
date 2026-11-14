/* ============================================================
   main.js — compartido por las 4 vistas
   Lenis (scroll suave) + GSAP/ScrollTrigger (animaciones)
   ============================================================ */

/* Librerías cargadas por CDN (ver <script> al final de cada HTML) */
const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
const Lenis = window.Lenis;

gsap.registerPlugin(ScrollTrigger);

/* ---------- Scroll suave con Lenis ---------- */
const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

/* ---------- Cursor personalizado ---------- */
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');
if (dot && ring && window.matchMedia('(hover: hover)').matches) {
  const pos = { x: innerWidth / 2, y: innerHeight / 2 };
  const ringPos = { x: pos.x, y: pos.y };
  addEventListener('mousemove', (e) => { pos.x = e.clientX; pos.y = e.clientY; });
  gsap.ticker.add(() => {
    ringPos.x += (pos.x - ringPos.x) * 0.16;
    ringPos.y += (pos.y - ringPos.y) * 0.16;
    dot.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%,-50%)`;
    ring.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px) translate(-50%,-50%)`;
  });
  document.querySelectorAll('a, button, .project-card').forEach((el) => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

/* ---------- Menú móvil ---------- */
const menuToggle = document.querySelector('.menu-toggle');
if (menuToggle) {
  menuToggle.addEventListener('click', () => document.body.classList.toggle('menu-open'));
  document.querySelectorAll('.main-nav a').forEach((a) =>
    a.addEventListener('click', () => document.body.classList.remove('menu-open'))
  );
}

/* ---------- Tema claro / oscuro ---------- */
const themeToggle = document.querySelector('.theme-toggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const claro = document.documentElement.classList.toggle('light');
    localStorage.setItem('tema', claro ? 'claro' : 'oscuro');
  });
}

/* ---------- Contribuciones del año (API pública) ---------- */
const contribEl = document.getElementById('contrib-count');
if (contribEl) {
  const year = new Date().getFullYear();
  const yearEl = document.getElementById('contrib-year');
  if (yearEl) yearEl.textContent = year;
  const animar = (total) => {
    const obj = { n: 0 };
    gsap.to(obj, {
      n: total,
      duration: 1.6,
      ease: 'power2.out',
      onUpdate: () => { contribEl.textContent = Math.round(obj.n).toLocaleString('es-NI'); },
    });
  };
  fetch(`https://github-contributions-api.jogruber.de/v4/diegoxd12wee436?y=${year}`)
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d) => animar(d.total?.[year] || 0))
    .catch(() => { contribEl.textContent = '350+'; });
}


/* ---------- HERO: revelado cinético línea por línea ---------- */
const heroLines = document.querySelectorAll('.hero-line > span');
if (heroLines.length) {
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  tl.to('.hero-kicker', { opacity: 1, duration: 0.6, delay: 0.25 })
    .to(heroLines, { y: 0, duration: 1.1, stagger: 0.12 }, '-=0.2')
    .to('.hero-desc', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
    .to('.hero-actions', { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
    .from('.portrait-frame', { clipPath: 'inset(100% 0 0 0)', duration: 1.2, ease: 'power4.inOut' }, 0.35)
    .from('.portrait-caption', { opacity: 0, y: 12, duration: 0.6 }, '-=0.5');

  /* Parallax del retrato al hacer scroll */
  gsap.to('.portrait-frame', {
    yPercent: -10,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });

  /* Tilt 3D sutil con el ratón */
  const frame = document.querySelector('.portrait-frame');
  if (frame && window.matchMedia('(hover: hover)').matches) {
    frame.addEventListener('mousemove', (e) => {
      const r = frame.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -8;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
      gsap.to(frame, { rotateX: rx, rotateY: ry, duration: 0.5, ease: 'power2.out', transformPerspective: 800 });
    });
    frame.addEventListener('mouseleave', () =>
      gsap.to(frame, { rotateX: 0, rotateY: 0, duration: 0.7, ease: 'elastic.out(1, 0.6)' })
    );
  }
}

/* ---------- Revelados al hacer scroll ---------- */
gsap.utils.toArray('[data-reveal]').forEach((el) => {
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: 'power3.out',
    delay: parseFloat(el.dataset.delay || 0),
    scrollTrigger: { trigger: el, start: 'top 88%' },
  });
});

/* ---------- Spotlight que sigue al ratón (tarjetas) ---------- */
document.querySelectorAll('.project-card, .portrait-frame').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

/* ---------- Toast ---------- */
function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove('show'), 2600);
}

/* ---------- Contacto: copiar email ---------- */
const copyBtn = document.querySelector('[data-testid="copy-email-button"]');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const email = document.querySelector('.contact-email').textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      showToast('EMAIL COPIADO AL PORTAPAPELES');
    } catch {
      showToast(email);
    }
  });
}

/* ---------- Contacto: reloj local Nicaragua (GMT-6) ---------- */
const clockEl = document.getElementById('local-time');
if (clockEl) {
  const tick = () => {
    const t = new Date().toLocaleTimeString('es-NI', {
      timeZone: 'America/Managua', hour: '2-digit', minute: '2-digit', second: '2-digit',
    });
    clockEl.querySelector('b').textContent = t;
  };
  tick();
  setInterval(tick, 1000);
}

/* ---------- Contacto: formulario (abre el cliente de correo) ---------- */
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const nombre = data.get('nombre').trim();
    const email = data.get('email').trim();
    const asunto = data.get('asunto').trim();
    const mensaje = data.get('mensaje').trim();
    if (!nombre || !email || !mensaje) {
      showToast('COMPLETA NOMBRE, EMAIL Y MENSAJE');
      return;
    }
    const destino = document.querySelector('.contact-email').textContent.trim();
    const body = encodeURIComponent(`${mensaje}\n\n— ${nombre} (${email})`);
    location.href = `mailto:${destino}?subject=${encodeURIComponent(asunto || 'Contacto desde tu portafolio')}&body=${body}`;
    showToast('ABRIENDO TU CLIENTE DE CORREO…');
    form.reset();
  });
}

/* ---------- CV: imprimir / guardar PDF ---------- */
const printBtn = document.querySelector('[data-testid="cv-print-button"]');
if (printBtn) printBtn.addEventListener('click', () => window.print());

/* ---------- Año en el footer ---------- */
document.querySelectorAll('.js-year').forEach((el) => (el.textContent = new Date().getFullYear()));

# GUÍA — Cómo correr y recrear este portafolio
## (Diego Alejandro Morales Saavedra — .NET)

---

## 1. ESTRUCTURA DE ARCHIVOS

```
portafolio/
├── index.html          → Vista 01: Portafolio (hero, manifiesto, guía UI/UX, proyectos)
├── repositorios.html   → Vista 02: Repos de GitHub en vivo (API pública)
├── cv.html             → Vista 03: Currículum (imprimible a PDF)
├── contacto.html       → Vista 04: Contacto (email, formulario, redes)
├── css/
│   └── style.css       → TODOS los estilos (tema oscuro, variables CSS)
└── js/
    ├── main.js         → Animaciones, menú, cursor, formulario, reloj, imprimir
    └── repos.js        → Carga tus repos desde la API de GitHub
```

No hay backend, ni build, ni npm. Son archivos estáticos puros.

---

## 2. CÓMO CORRERLA (2 opciones)

### Opción A — La más fácil (doble clic)
Abre `index.html` con doble clic en tu navegador. Ya está.
Todo funciona, incluidos los repos de GitHub (la API pública permite llamadas desde `file://`).

### Opción B — Servidor local (recomendada, más profesional)
Abre una terminal en la carpeta `portafolio/` y ejecuta:

```
python -m http.server 8000
```

Luego abre en el navegador:  http://localhost:8000

(Con Node también vale: `npx serve .`)

### Verla en internet (esta plataforma)
En este entorno ya está publicada en:
`https://TU-URL.preview.emergentagent.com/portafolio/index.html`

---

## 3. DEPENDENCIAS EXTERNAS (solo CDNs, no instalas nada)

Todo se carga desde internet vía `<link>` / `<script>`:

| Qué | Para qué | CDN |
|---|---|---|
| Google Fonts | Syne + Plus Jakarta Sans + JetBrains Mono | fonts.googleapis.com |
| GSAP 3.12 + ScrollTrigger | Animaciones y revelados al hacer scroll | cdn.jsdelivr.net |
| Lenis | Scroll suave con inercia | cdn.jsdelivr.net |
| API de GitHub | Tus repos reales | api.github.com (sin key) |

Si no hay internet, la página carga igual pero sin fuentes bonitas ni animaciones.

---

## 4. CÓMO RECREARLA TÚ MISMO (paso a paso)

1. Crea la carpeta `portafolio/` y dentro `css/` y `js/`.
2. Crea `index.html` con el esqueleto básico HTML5 (`<!DOCTYPE html>`, head, body).
3. En el `<head>` pega los 3 links de Google Fonts y tu `css/style.css`.
4. Antes de cerrar `</body>` pega los 3 scripts CDN (Lenis, GSAP, ScrollTrigger) y luego `js/main.js`.
5. Copia el header y el footer de cualquiera de las 4 vistas: son IDÉNTICOS en todas,
   solo cambia la clase `active` en el link de navegación correspondiente.
6. Construye cada sección copiando el patrón:
   - Títulos con máscara: `<span class="hero-line"><span>TEXTO</span></span>`
     (el padre tiene overflow:hidden y GSAP anima el hijo de translateY(115%) a 0).
   - Revelados al scroll: pon `data-reveal` a cualquier elemento y main.js lo anima solo.
   - Retardo escalonado: `data-reveal data-delay="0.12"`.
7. Para las tarjetas con spotlight: la clase `.chapter` / `.project-card` ya incluye
   el radial-gradient que sigue al ratón vía variables `--mx` / `--my` (lo maneja main.js).
8. El marquee es CSS puro: un track duplicado con `animation: drift` y `translateX(-50%)`.

### Trucos de diseño usados (para que los repliques)
- Paleta en variables CSS (`:root`) → cambia `--accent` y todo el sitio cambia de color.
- Títulos enormes con `clamp()` → escalan solos entre móvil y escritorio.
- Texto con contorno: `-webkit-text-stroke` + color transparente (clase `.outline`).
- Grano de película: un SVG de ruido en `body::after` con opacidad 0.045.
- Espaciado generoso: secciones con `clamp(4.5rem, 10vw, 8.5rem)` de padding.

---

## 5. PERSONALIZA (busca estos comentarios en el código)

- `contacto.html` → busca "EDITA AQUÍ": pon tu email real y tus redes.
- `cv.html` → busca "EDITA AQUÍ": tu experiencia, educación y datos de contacto.
- `js/repos.js` → cambia `GITHUB_USER` si algún día cambias de usuario.
- `css/style.css` → `:root` al inicio: toda la paleta y tipografías.

---

## 6. IMPRIMIR EL CV

En `cv.html` pulsa el botón "IMPRIMIR / GUARDAR EN PDF" (o Ctrl+P).
Los estilos `@media print` ocultan el menú y convierten la hoja a blanco/negro limpio.
En el diálogo de impresión elige "Guardar como PDF".

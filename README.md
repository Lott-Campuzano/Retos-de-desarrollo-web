<p align="center"><img src="icon.svg" width="96" height="96" alt="RDW icon"></p>

# Retos de desarrollo web

[English](#english) · [Español](#español) · [Live Site](https://retos-de-desarrollo-web.vercel.app/)

---

<a id="english"></a>

## English

A personal web development practice hub built to work through **HTML, CSS, JavaScript, TypeScript, Tailwind CSS, and Angular**—in that order.

**Live site:** <https://retos-de-desarrollo-web.vercel.app/>

> Note: the main site was designed for desktop screens rather than mobile devices (there is an introductory splash screen letting you know before you enter).

### Projects & experiments

The homepage lists 30 numbered challenge slots (`proyectos creados`):

1. **Diccionario mexicano (`idea1 Diccionario/`)** — working interactive mini-app that displays random Mexican Spanish slang/regional terms and definitions on button click (`js/diccionario.js`, `js/main.js`), featuring an animated CSS flower button (inspired by Uiverse.io / `yaroslavas2001`, with `demo.html` kept alongside), automatic light/dark mode (`css/modos.css`), and a hidden Easter egg (`blog1.html`) tucked behind a letter in the page title.
2. **Herramientas de compositor (`idea2 Compositor/`)** — early HTML/CSS scaffold (`index.html`, `css/estilos.css`) sharing the repo's color palette, typography, and `prefers-color-scheme` dark mode.
3. **Paletas de color** & **4. Mascota virtual** — planned slots on the main index, followed by `Próximamente` placeholders up to #30.

### Visual details & stack

- Pure **HTML, CSS, and vanilla JavaScript** — zero build step or npm dependencies.
- **Typography:** Atkinson Hyperlegible + JetBrains Mono (Google Fonts).
- **Theming & polish:** automatic light/dark mode via `prefers-color-scheme: dark`, animated film-grain overlay (`.grano`), fade-out splash screen (`src/app.js`), and background music (`src/youth® - a little break [NCS Release].mp3`).

### Repository structure

```text
index.html                 → main challenge hub and splash screen
src/
  estilos.css              → shared palette, grain overlay, splash, and dark mode
  app.js                   → splash screen dismiss logic
  youth® - a little break [NCS Release].mp3
idea1 Diccionario/         → Mexican Spanish random dictionary + hidden blog1.html Easter egg
idea2 Compositor/          → Composer tools starter page & stylesheet
directorio comunitario/    → folder for community-submitted mini-projects
ideas.md                   → contribution guide (idea bank & community directory)
referencias.html           → curated documentation & inspiration links (MDN, Emmet, W3C, etc.)
LICENSE                    → CC0 1.0 Universal
```

### Contributing

Want to add a project idea to the idea bank or upload your own mini-project into `directorio comunitario/`? Check [`ideas.md`](ideas.md) for the fork-and-PR steps.

### Running locally

Open `index.html` directly in your browser, or run a local static server:

```sh
python3 -m http.server 8000
```

### Credits & license

- Made with `<3` by **Lott Campuzano (`geek_3R`)**.
- Documentation and inspiration credits are listed in [`referencias.html`](referencias.html).
- Licensed under **CC0 1.0 Universal** (see [`LICENSE`](LICENSE)).

---

<a id="español"></a>

### Documentation & Help

- **Full manual (Getting Started → Troubleshooting):** [`docs/DOCUMENTACION.md`](docs/DOCUMENTACION.md)
- **Interactive Help page:** <https://retos-de-desarrollo-web.vercel.app/ayuda.html>
- **Contact (only official channels):**
  - Open a GitHub Issue: <https://github.com/Lott-Campuzano/Retos-de-desarrollo-web/issues/new>
  - Email: <mailto:lott-campuzano@proton.me> (`lott-campuzano@proton.me`)

## Español

Proyecto personal pensado para practicar y mejorar en tecnologías de desarrollo web: **HTML, CSS, JavaScript, TypeScript, Tailwind CSS y Angular**, en ese respectivo orden.

**Sitio en vivo:** <https://retos-de-desarrollo-web.vercel.app/>

> Nota: la página principal está pensada para computadoras, no para dispositivos móviles (incluye una pantalla de bienvenida que lo avisa antes de entrar).

### Proyectos y experimentos

La portada incluye una lista numerada de 30 espacios para retos (`proyectos creados`):

1. **Diccionario mexicano (`idea1 Diccionario/`)** — miniaplicación interactiva que muestra términos y definiciones de mexicanismos al azar al pulsar el botón (`js/diccionario.js`, `js/main.js`), con botón floral animado en CSS (inspirado en Uiverse.io / `yaroslavas2001`, con `demo.html` de referencia), modo claro/oscuro automático (`css/modos.css`) y un *easter egg* escondido (`blog1.html`) en una letra del título.
2. **Herramientas de compositor (`idea2 Compositor/`)** — base inicial en HTML y CSS (`index.html`, `css/estilos.css`) con la paleta de colores, tipografías y tema oscuro compartido.
3. **Paletas de color** y **4. Mascota virtual** — espacios planeados en el índice principal, seguidos de espacios `Próximamente` hasta el #30.

### Detalles visuales y tecnologías

- **HTML, CSS y JavaScript puro** — sin herramientas de build ni dependencias externas.
- **Tipografía:** Atkinson Hyperlegible y JetBrains Mono (Google Fonts).
- **Tema y extras:** modo claro/oscuro automático con `prefers-color-scheme: dark`, textura de grano animado (`.grano`), *splash screen* de entrada (`src/app.js`) y música de fondo (`src/youth® - a little break [NCS Release].mp3`).

### Estructura del repositorio

```text
index.html                 → portada principal con lista de retos y splash screen
src/
  estilos.css              → paleta compartida, grano animado, splash y modo oscuro
  app.js                   → lógica para cerrar el splash screen
  youth® - a little break [NCS Release].mp3
idea1 Diccionario/         → diccionario mexicano aleatorio + easter egg en blog1.html
idea2 Compositor/          → estructura base para herramientas de compositor
directorio comunitario/    → carpeta destinada a proyectos aportados por la comunidad
ideas.md                   → guía para contribuir al banco de ideas o al directorio comunitario
referencias.html           → enlaces de documentación e inspiración (MDN, Emmet, W3C, etc.)
LICENSE                    → CC0 1.0 Universal
```

### Contribuir

¿Quieres proponer una idea para el banco de ideas o subir tu propio reto dentro de `directorio comunitario/`? Revisa las instrucciones paso a paso en [`ideas.md`](ideas.md).

### Uso en local

Abre `index.html` directamente en tu navegador o levanta un servidor estático local:

```sh
python3 -m http.server 8000
```

### Créditos y licencia

- Hecho con `<3` por **Lott Campuzano (`geek_3R`)**.
- Referencias de documentación e inspiración reunidas en [`referencias.html`](referencias.html).
- Licencia **CC0 1.0 Universal** (ver [`LICENSE`](LICENSE)).

### Documentación y Ayuda

- **Manual completo (Getting Started → Problemas y soluciones):** [`docs/DOCUMENTACION.md`](docs/DOCUMENTACION.md)
- **Página de ayuda interactiva:** <https://retos-de-desarrollo-web.vercel.app/ayuda.html>
- **Contacto (únicos medios oficiales):**
  - Abrir un Issue en GitHub: <https://github.com/Lott-Campuzano/Retos-de-desarrollo-web/issues/new>
  - Correo electrónico: <mailto:lott-campuzano@proton.me> (`lott-campuzano@proton.me`)

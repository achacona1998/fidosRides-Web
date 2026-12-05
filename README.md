# F.I.D.O.'s Transportation — Landing Page

Landing page de conversión para **F.I.D.O.'s Transportation**, empresa de **transporte médico no urgente (NEMT — Non-Emergency Medical Transport)** en el sur de Florida. El objetivo del sitio es captar leads guiando al usuario a un contacto directo (**teléfono, WhatsApp o email**), sin formularios.

El diseño sigue una estética **Glassmorphism premium** (vidrio real: baja opacidad, tinte frío azul-verdoso, relieve 3D y desenfoque de fondo), con espaciados generosos y animaciones suaves.

---

## Tabla de contenidos

- [Stack tecnológico](#stack-tecnológico)
- [Requisitos](#requisitos)
- [Puesta en marcha](#puesta-en-marcha)
- [Scripts disponibles](#scripts-disponibles)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Sistema de diseño](#sistema-de-diseño)
- [Capa de contenido (data)](#capa-de-contenido-data)
- [Secciones de la página](#secciones-de-la-página)
- [Navegación y scroll](#navegación-y-scroll)
- [Accesibilidad](#accesibilidad)
- [Calidad de código](#calidad-de-código)
- [SEO y metadatos](#seo-y-metadatos)
- [Build y despliegue](#build-y-despliegue)
- [Notas y pendientes](#notas-y-pendientes)
- [Créditos](#créditos)

---

## Stack tecnológico

| Área            | Tecnología                                        |
| --------------- | ------------------------------------------------- |
| Build tool      | [Vite 8](https://vite.dev/)                        |
| UI              | [React 19](https://react.dev/)                     |
| Animaciones     | [Motion](https://motion.dev/) (`motion/react`) — v15 |
| Estilos         | [Tailwind CSS 4](https://tailwindcss.com/) (CSS-first) |
| Lint            | ESLint 8 + plugins de React / Hooks / Refresh      |
| Lenguaje        | JavaScript (JSX) con tipado vía TypeScript para las libs |

> Tailwind v4 se configura **100 % por CSS** (sin `tailwind.config.js`): el tema se define con variables dentro de `@theme` en [`src/styles/index.css`](src/styles/index.css).

---

## Requisitos

- **Node.js** ≥ 18 (recomendado 20+)
- **npm** ≥ 9

---

## Puesta en marcha

```bash
# 1. Instalar dependencias
npm install

# 2. Servidor de desarrollo (HMR) en http://localhost:5173
npm run dev

# 3. Build de producción en /dist
npm run build

# 4. Previsualizar el build de producción
npm run preview
```

---

## Scripts disponibles

| Script            | Descripción                                                                 |
| ----------------- | --------------------------------------------------------------------------- |
| `npm run dev`     | Arranca el servidor de desarrollo de Vite con Hot Module Replacement.       |
| `npm run build`   | Genera el bundle optimizado de producción en `dist/`.                        |
| `npm run preview` | Sirve localmente el resultado de `dist/` para verificar el build.            |
| `npm run lint`    | Ejecuta ESLint con `--max-warnings 0` (falla si hay warnings o errores).     |

---

## Estructura del proyecto

```text
fidos-web/
├─ public/
│  └─ og-image.jpg            # Imagen Open Graph (1200×630) para redes sociales
├─ src/
│  ├─ assets/
│  │  ├─ icons/               # Iconos JSX (NavbarIcons, SocialNetIcons)
│  │  ├─ img/new/             # Fotografías (hero, flota, equipo, mapa)
│  │  └─ svg/                 # Logo (SVG + componente JSX)
│  ├─ components/
│  │  ├─ Footer/              # footer.jsx
│  │  ├─ Navbar/              # navbar.jsx (desktop + drawer móvil)
│  │  ├─ sections/            # Secciones de la landing
│  │  │  ├─ HeroSection.jsx
│  │  │  ├─ TrustBar.jsx
│  │  │  ├─ ServicesSection.jsx
│  │  │  ├─ HowItWorks.jsx
│  │  │  ├─ TripsSection.jsx
│  │  │  ├─ FleetSection.jsx
│  │  │  ├─ CoverageSection.jsx
│  │  │  ├─ WhyUsSection.jsx
│  │  │  ├─ FaqSection.jsx
│  │  │  └─ ContactSection.jsx
│  │  └─ ui/                  # Primitivas de UI reutilizables
│  │     ├─ BackgroundDecor.jsx
│  │     ├─ Badge.jsx
│  │     ├─ Button.jsx
│  │     ├─ Container.jsx
│  │     ├─ FaqItem.jsx
│  │     ├─ FloatingCta.jsx
│  │     ├─ GlassCard.jsx
│  │     ├─ IconCard.jsx
│  │     ├─ Reveal.jsx
│  │     ├─ Section.jsx
│  │     ├─ SectionHeading.jsx
│  │     └─ StepCard.jsx
│  ├─ constants/              # Datos y contenido del sitio (fuente única)
│  ├─ hooks/                  # useSeccion.js (scroll-spy con IntersectionObserver)
│  ├─ layout/                 # layout.jsx (contenedor raíz)
│  ├─ styles/                 # index.css (tema, utilidades glass, globales)
│  ├─ utils/                  # scroll.js (helpers de scroll)
│  ├─ App.jsx                 # Composición de la página
│  └─ main.jsx                # Punto de entrada de React
├─ docs/                      # Diseño, plan y brief del rediseño
├─ .eslintrc.cjs
├─ index.html
├─ vite.config.js
└─ package.json
```

---

## Sistema de diseño

Toda la estética vive en [`src/styles/index.css`](src/styles/index.css). Se compone de tres capas:

1. **`@theme`** — tokens de Tailwind v4 (colores, sombras, fuentes, animaciones y breakpoints).
2. **`@layer base`** — reset y estilos globales del `body` (fondo tintado + `background-attachment: fixed`).
3. **`@utility …`** — utilidades personalizadas de vidrio y relieve.

### Paleta de color

| Token                    | Valor     | Uso                             |
| ------------------------ | --------- | ------------------------------- |
| `--color-primary`        | `#6fbf73` | Verde de marca (primario)       |
| `--color-primary-content`| `#1f5b23` | Texto sobre superficies claras  |
| `--color-secondary`      | `#7ba0d0` | Azul de marca (secundario)      |
| `--color-copy`           | `#1f2420` | Texto principal                 |
| `--color-copy-light`     | `#556255` | Texto secundario                |
| `--color-brand-from/to`  | `#6fbf73` → `#7ba0d0` | Gradiente de marca  |

### Utilidades de vidrio

| Utilidad       | Descripción                                                                              |
| -------------- | ---------------------------------------------------------------------------------------- |
| `glass`        | Vidrio base: relleno translúcido (0.32 → 0.03) con tinte frío, `blur(18px) saturate(195%) brightness(1.06)`. |
| `glass-strong` | Vidrio más presente (navbar/drawer): relleno 0.62 → 0.26, `blur(24px)`.                   |
| `glass-tint`   | Vidrio con matiz verde-azulado sutil para superficies secundarias.                        |
| `card-3d`      | Relieve 3D: al hacer hover aplica `perspective(900px) rotateX/rotateY` + elevación.       |

### Sombras (relieve y "canto de cristal")

Definidas en `@theme`: `--shadow-soft`, `--shadow-glass`, `--shadow-glow`, `--shadow-float`. Combinan brillos `inset` (borde superior luminoso = canto del cristal) con sombras de color proyectadas.

### Breakpoints

| Alias      | Min-width |
| ---------- | --------- |
| `mobile`   | 480px     |
| `tablet`   | 768px     |
| `laptop`   | 1280px    |
| `desktop`  | 1920px    |

> Los componentes usan estos prefijos (p. ej. `tablet:grid-cols-2`, `laptop:py-32`) en lugar de los de Tailwind por defecto.

### Fondo decorativo

[`BackgroundDecor.jsx`](src/components/ui/BackgroundDecor.jsx) pinta, fijo tras el contenido (`-z-10`), una textura de puntos y varios "blobs" animados (verde/azul). El contenedor raíz usa `isolate` en [`layout.jsx`](src/layout/layout.jsx) para preservar el contexto de apilamiento y que el `backdrop-filter` tenga contenido real detrás que desenfocar.

---

## Capa de contenido (data)

Todo el contenido textual e imágenes están centralizados en `src/constants/` para separar datos de presentación:

| Archivo          | Contenido                                                        |
| ---------------- | ---------------------------------------------------------------- |
| `landing.js`     | `contact`, `trustStats`, `steps`, `fleet`, `whyUs`, `faq`.       |
| `servicios.js`   | Niveles de servicio (Ambulatory, D2D, WCH, STR, STC, Bariatric). |
| `trips.js`       | Tipos de viaje (Round trip, Multi trip, One way, etc.).          |
| `info.jsx`       | Tarjetas de contacto (teléfono, email, WhatsApp).                |
| `redes.jsx`      | Enlaces sociales del footer (WhatsApp, LinkedIn, email, tel).    |
| `navLinks.jsx`   | Ítems del menú de navegación + iconos.                           |

> Para actualizar teléfono, WhatsApp o email, edita [`src/constants/landing.js`](src/constants/landing.js) (`contact`) y [`src/constants/info.jsx`](src/constants/info.jsx). La conversión es 100 % por contacto directo: **no hay formularios**.

---

## Secciones de la página

Orden de composición en [`App.jsx`](src/App.jsx) (estructura de embudo):

1. **Hero** — propuesta de valor + CTAs (llamar / WhatsApp).
2. **TrustBar** — señales de confianza (24/7, niveles de servicio, cobertura).
3. **Services** — niveles de servicio (LOS).
4. **How It Works** — pasos del proceso (llamar → asignar vehículo → traslado).
5. **Trips** — tipos de viaje.
6. **Fleet** — flota (autos, vans médicas, ambulancias NEMT, bus).
7. **Coverage** — mapa del área de cobertura (sur de Florida).
8. **Why Us** — diferenciadores.
9. **FAQ** — preguntas frecuentes con acordeón animado.
10. **Contact** — teléfono, email y WhatsApp.
11. **Footer** y **FloatingCta** (CTA flotante móvil).

---

## Navegación y scroll

- El menú resalta la sección activa mediante [`useSeccion.js`](src/hooks/useSeccion.js), que usa **`IntersectionObserver`** (`rootMargin: -45% 0px -45% 0px`).
- El scroll suave se consigue con `scroll-behavior: smooth` nativo (no se usa `react-scroll`).
- En móvil, la navegación se abre en un **drawer** (cierra con `Escape`).
- **FloatingCta** fija botones de llamada/WhatsApp en la parte inferior en pantallas pequeñas, respetando el `safe-area-inset-bottom`.

---

## Accesibilidad

- Elementos interactivos con `aria-expanded` / `aria-hidden` donde aplica.
- Decoración pura marcada con `aria-hidden="true"` (blobs, texturas).
- Respeto de `prefers-reduced-motion`: las animaciones se reducen a ~0 ms.
- El contenido crítico se mantiene legible sin depender del desenfoque.

---

## Calidad de código

- **0 errores y 0 warnings** obligatorios: `npm run lint` corre con `--max-warnings 0`.
- `react/prop-types` está desactivado (proyecto React moderno sin PropTypes).
- `react.version: "detect"` configurado en [`.eslintrc.cjs`](.eslintrc.cjs) para React 19.

---

## SEO y metadatos

En [`index.html`](index.html):

- **Básicos:** `title`, `description`, `keywords`, `author`, `robots`, `theme-color`, `color-scheme`.
- **Open Graph:** `og:type`, `og:site_name`, `og:title`, `og:description`, `og:locale`, `og:image` (+ `width`, `height`, `type`, `alt`).
- **Twitter/X:** `twitter:card=summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image` (+ `alt`).
- **Móvil:** `viewport` con `viewport-fit=cover`, `apple-mobile-web-app-*`.
- **Geo:** `geo.region=US-FL`, `geo.placename=South Florida`.
- **Imagen social:** [`public/og-image.jpg`](public/og-image.jpg) (1200×630).

---

## Build y despliegue

```bash
npm run build     # genera /dist (HTML + assets con hash)
npm run preview   # verifica el build en local
```

El resultado es un sitio **estático**: sube el contenido de `dist/` a cualquier hosting (Netlify, Vercel, Cloudflare Pages, un bucket S3, etc.). No requiere backend.

---

## Notas y pendientes

- **`og:url` y `canonical`**: pendientes de definir el dominio final (hay un `TODO` marcado en `index.html`).
- **Git**: el proyecto todavía no está inicializado como repositorio Git.
- **Favicon `apple-touch-icon`**: no se incluye (no hay PNG cuadrado); si se desea, añadir un `public/apple-touch-icon.png` (180×180).

---

## Créditos

Diseñado e implementado por **[Sierra-Esperanza Creations](https://sierraesperanzac.com/)**.

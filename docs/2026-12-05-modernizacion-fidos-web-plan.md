# Plan de implementación — Modernización de `fidos-web`

> **Ejecución:** este plan se ejecuta por **fases con checkpoint de revisión** al final de cada fase (el proyecto no es un repo git, así que no hay commits automáticos). Cada tarea incluye archivos exactos, el código concreto y el comando de verificación con salida esperada.

**Goal:** Modernizar el sitio `fidos-web` (restyle claro+glass, corrección total de bugs/ortografía, mejora de UX/navegación) actualizando dependencias a las últimas majors estables.

**Architecture:** SPA estática Vite + React. Se introducen tokens de diseño (CSS-first de Tailwind 4), un pequeño set de primitivas UI reutilizables (`src/components/ui/`) y una utilidad de scroll propia; cada sección se reescribe sobre esas primitivas. El contenido se mantiene en inglés (corregido).

**Tech Stack:** React 19, Vite 7, Tailwind CSS 4 (plugin `@tailwindcss/vite`), `motion` (ex framer-motion). Se retiran `react-scroll` y `@midudev/tailwind-animations`.

**Verificación global (cada fase):** `npm run lint` (0 errores / 0 warnings) y `npm run build` (OK).

---

## Estructura de archivos

| Archivo | Acción | Responsabilidad |
|---------|--------|-----------------|
| `package.json` | Modificar | Dependencias actualizadas |
| `vite.config.js` | Modificar | Añadir plugin Tailwind 4 |
| `postcss.config.js` | Eliminar | Ya no se necesita con el plugin de Vite |
| `src/styles/index.css` | Reescribir | `@import "tailwindcss"`, `@theme` (tokens) y utilidades glass |
| `index.html` | Modificar | Fuente Inter + SEO |
| `src/utils/scroll.js` | Crear | Scroll suave a sección |
| `src/hooks/useSeccion.js` | Reescribir | Sección activa vía `IntersectionObserver` |
| `src/hooks/useWindowSize.js` | Modificar | Estado inicial sin `undefined` |
| `src/components/ui/Container.jsx` | Crear | Ancho/padding uniformes |
| `src/components/ui/Section.jsx` | Crear | `<section>` con ancla y spacing |
| `src/components/ui/SectionHeading.jsx` | Crear | Título + subtítulo |
| `src/components/ui/GlassCard.jsx` | Crear | Superficie glass |
| `src/components/ui/Button.jsx` | Crear | CTA variantes |
| `src/components/ui/Reveal.jsx` | Crear (migrado) | Reveal accesible |
| `src/Animations/reveal.jsx` | Eliminar | Reemplazado por `ui/Reveal` |
| `src/components/Navbar/navbar.jsx` | Reescribir | Top bar + drawer móvil |
| `src/components/**` (secciones) | Reescribir | Restyle sobre primitivas |
| `src/constants/*.js(x)` | Modificar | Copy corregido + typo `clasName` |

---

## FASE 0 — Actualización de dependencias (majors)

### Task 1: Actualizar Vite, plugin y React 19

**Files:**
- Modify: `package.json`

- [ ] **Step 1:** Instalar majors de build y React.
```bash
npm i react@latest react-dom@latest
npm i -D vite@latest @vitejs/plugin-react-swc@latest @types/react@latest @types/react-dom@latest
```
- [ ] **Step 2:** Verificar que `src/main.jsx` usa `createRoot` (ya correcto para React 19).
- [ ] **Step 3:** Verificar build.
```bash
npm run build
```
Esperado: build OK sin errores.
- [ ] **Step 4:** Checkpoint de fase (revisión del usuario).

### Task 2: Migrar Tailwind 3 → 4

**Files:**
- Modify: `package.json`, `vite.config.js`
- Delete: `postcss.config.js`
- Modify: `src/styles/index.css` (parcial, ver Fase 1)

- [ ] **Step 1:** Instalar Tailwind 4 con plugin de Vite.
```bash
npm i -D tailwindcss@latest @tailwindcss/vite@latest
npm uninstall postcss autoprefixer @midudev/tailwind-animations
```
- [ ] **Step 2:** [vite.config.js](file:///d:/Proyectos%20Portafolio/1-%20Produccion/fidos-web/vite.config.js):
```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```
- [ ] **Step 3:** Eliminar `postcss.config.js`.
- [ ] **Step 4:** En [index.css](file:///d:/Proyectos%20Portafolio/1-%20Produccion/fidos-web/src/styles/index.css) reemplazar la directiva de entrada:
```css
@import "tailwindcss";
```
- [ ] **Step 5:** Renombrar clases de breakpoints usadas en componentes de `Laptop:`/`Tablet:` a minúscula (`laptop:`/`tablet:`) — se resolverá al reescribir cada sección en la Fase 4; no compilar aún secciones sin migrar.
- [ ] **Step 6:** Verificar arranque de dev (sin errores de PostCSS).
```bash
npm run dev
```
Esperado: servidor inicia; puede haber errores de clases no migradas (se corrigen en Fase 4).
- [ ] **Step 7:** Checkpoint de fase.

### Task 3: Migrar framer-motion → `motion`

**Files:**
- Modify: `package.json`
- Modify: todos los archivos con `from "framer-motion"`

- [ ] **Step 1:**
```bash
npm uninstall framer-motion
npm i motion@latest
```
- [ ] **Step 2:** Reemplazar imports `from "framer-motion"` por `from "motion/react"` en: `src/Animations/reveal.jsx`, `src/components/AboutUs/Trips/Panel.jsx`, `src/components/AboutUs/Servicios/servicio.jsx`, `src/components/Hero/HeroSection.jsx`, `src/components/Hero/generateSquares.jsx`, `src/components/ContactUs/item.jsx`.
- [ ] **Step 3:** Verificar build.
```bash
npm run build
```
Esperado: OK.

### Task 4: Retirar `react-scroll` (utilidad propia) y utilidades de animación

**Files:**
- Modify: `package.json`
- Create: `src/utils/scroll.js`

- [ ] **Step 1:**
```bash
npm uninstall react-scroll
```
- [ ] **Step 2:** Crear `src/utils/scroll.js`:
```js
export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}
```
- [ ] **Step 3:** Sustituir los `ScrollLink` de `react-scroll` (navbar y hero) por `button onClick={() => scrollToSection("<id>")}` (se implementa en Fase 3 y 4).
- [ ] **Step 4:** Checkpoint de fase.

---

## FASE 1 — Tokens y utilidades de diseño

### Task 5: Tokens `@theme` (paleta, tipografía, sombras, breakpoints, animaciones)

**Files:**
- Modify: `src/styles/index.css`

- [ ] **Step 1:** Reescribir [index.css](file:///d:/Proyectos%20Portafolio/1-%20Produccion/fidos-web/src/styles/index.css):
```css
@import "tailwindcss";

@theme {
  /* Breakpoints */
  --breakpoint-mobile: 480px;
  --breakpoint-tablet: 768px;
  --breakpoint-laptop: 1280px;
  --breakpoint-desktop: 1920px;

  /* Marca: verde (primary) */
  --color-primary: #6fbf73;
  --color-primary-content: #1f5b23;
  --color-primary-dark: #4ea653;
  --color-primary-light: #e6f4e7;

  /* Marca: azul (secondary) */
  --color-secondary: #7ba0d0;
  --color-secondary-content: #1f3f6e;
  --color-secondary-dark: #5b83ba;
  --color-secondary-light: #e7eef8;

  /* Neutros */
  --color-background: #f2f4f2;
  --color-foreground: #ffffff;
  --color-border: #dfe4df;
  --color-copy: #1f2420;
  --color-copy-light: #556255;
  --color-copy-lighter: #849584;

  /* Estado */
  --color-success: #6fbf73;
  --color-warning: #cdae52;
  --color-error: #cf6b6b;

  /* Superficies glass */
  --color-glass: rgb(255 255 255 / 0.55);
  --color-glass-border: rgb(255 255 255 / 0.65);

  /* Tipografía */
  --font-sans: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-display: "Poppins", "Inter", ui-sans-serif, system-ui, sans-serif;

  /* Sombras */
  --shadow-soft: 0 6px 24px -8px rgb(31 91 35 / 0.18);
  --shadow-glass: 0 8px 32px -12px rgb(31 63 110 / 0.22);
  --shadow-glow: 0 0 0 1px rgb(255 255 255 / 0.4), 0 10px 40px -12px rgb(111 191 115 / 0.45);

  /* Animaciones */
  --animate-fade-in-up: fade-in-up 0.6s ease-out both;
  --animate-fade-in-down: fade-in-down 0.6s ease-out both;
  --animate-fade-in-right: fade-in-right 0.6s ease-out both;

  @keyframes fade-in-up {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fade-in-down {
    from { opacity: 0; transform: translateY(-16px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fade-in-right {
    from { opacity: 0; transform: translateX(-16px); }
    to { opacity: 1; transform: translateX(0); }
  }
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-sans);
  background-color: var(--color-background);
  color: var(--color-copy);
}

@utility glass {
  background: var(--color-glass);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--color-glass-border);
}

@utility glass-strong {
  background: rgb(255 255 255 / 0.72);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--color-glass-border);
}
```
- [ ] **Step 2:** Verificar build.
```bash
npm run build
```
Esperado: OK (las clases `glass`/`glass-strong` quedan disponibles como utilidades).
- [ ] **Step 3:** Checkpoint de fase.

### Task 6: Fuente Inter/Poppins y SEO en `index.html`

**Files:**
- Modify: `index.html`

- [ ] **Step 1:** Reescribir el `<head>`:
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/src/assets/svg/logo.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>F.I.D.O.'s Transportation — Non-Emergency Medical Transport in South Florida</title>
    <meta name="description" content="F.I.D.O.'s Transportation connects riders with safe, reliable non-emergency medical transport across South Florida. Serving 24/7." />
    <meta name="author" content="Sierra-Esperanza Creations" />
    <meta name="robots" content="index,follow" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700&display=swap" rel="stylesheet" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="F.I.D.O.'s Transportation" />
    <meta property="og:description" content="Safe, reliable non-emergency medical transport across South Florida." />
    <meta property="og:locale" content="en_US" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```
- [ ] **Step 2:** Checkpoint de fase.

---

## FASE 2 — Primitivas UI

### Task 7: `Container` y `Section`

**Files:**
- Create: `src/components/ui/Container.jsx`
- Create: `src/components/ui/Section.jsx`

- [ ] **Step 1:** `src/components/ui/Container.jsx`:
```jsx
export function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}
```
- [ ] **Step 2:** `src/components/ui/Section.jsx`:
```jsx
export function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 ${className}`}>
      {children}
    </section>
  );
}
```
- [ ] **Step 3:** Checkpoint.

### Task 8: `SectionHeading`, `GlassCard`, `Button`

**Files:**
- Create: `src/components/ui/SectionHeading.jsx`
- Create: `src/components/ui/GlassCard.jsx`
- Create: `src/components/ui/Button.jsx`

- [ ] **Step 1:** `src/components/ui/SectionHeading.jsx`:
```jsx
export function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
  const alignment = align === "left" ? "text-left items-start" : "text-center items-center";
  return (
    <div className={`flex flex-col gap-3 ${alignment}`}>
      {eyebrow && (
        <span className="text-sm font-semibold uppercase tracking-widest text-primary-dark">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-2xl font-bold text-primary-content tablet:text-4xl laptop:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-3xl text-base font-medium text-copy-light tablet:text-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
```
- [ ] **Step 2:** `src/components/ui/GlassCard.jsx`:
```jsx
export function GlassCard({ children, className = "", as: Tag = "div" }) {
  return (
    <Tag className={`glass shadow-glass rounded-2xl p-6 ${className}`}>
      {children}
    </Tag>
  );
}
```
- [ ] **Step 3:** `src/components/ui/Button.jsx`:
```jsx
const variants = {
  primary:
    "bg-primary text-white shadow-soft hover:bg-primary-dark hover:shadow-glow",
  ghost:
    "glass text-primary-content hover:text-primary-dark",
};

export function Button({ variant = "primary", className = "", children, ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition-all duration-300 active:scale-95 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
```
- [ ] **Step 4:** Checkpoint.

### Task 9: `Reveal` migrado y accesible

**Files:**
- Create: `src/components/ui/Reveal.jsx`
- Delete: `src/Animations/reveal.jsx`

- [ ] **Step 1:** `src/components/ui/Reveal.jsx`:
```jsx
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

export function Reveal({ children, delay = 0, duration = 0.5, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={isInView || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
```
- [ ] **Step 2:** Eliminar `src/Animations/reveal.jsx`.
- [ ] **Step 3:** Actualizar imports en las secciones para usar `../ui/Reveal` (se resuelve en Fase 4).
- [ ] **Step 4:** Checkpoint.

---

## FASE 3 — Navegación

### Task 10: `useSeccion` con `IntersectionObserver`

**Files:**
- Modify: `src/hooks/useSeccion.js`

- [ ] **Step 1:** Reescribir [useSeccion.js](file:///d:/Proyectos%20Portafolio/1-%20Produccion/fidos-web/src/hooks/useSeccion.js):
```js
import { useEffect, useState } from "react";

export function useSeccion() {
  const [currentSection, setCurrentSection] = useState("");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrentSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return currentSection;
}
```
- [ ] **Step 2:** Checkpoint.

### Task 11: Navbar con top bar + drawer móvil

**Files:**
- Modify: `src/components/Navbar/navbar.jsx`

- [ ] **Step 1:** Reescribir [navbar.jsx](file:///d:/Proyectos%20Portafolio/1-%20Produccion/fidos-web/src/components/Navbar/navbar.jsx):
```jsx
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "../../assets/svg/Logo";
import { menuItems } from "../../constants/navLinks";
import { useSeccion } from "../../hooks/useSeccion";
import { scrollToSection } from "../../utils/scroll";

export function Navbar() {
  const currentSection = useSeccion();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (name) => {
    scrollToSection(name);
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <nav className="glass-strong shadow-soft">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
          <button onClick={() => go("Home")} aria-label="Go to top">
            <Logo className="h-9 w-auto text-primary-content" />
          </button>

          {/* Desktop */}
          <div className="hidden items-center gap-2 tablet:flex">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.name)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  currentSection === item.name
                    ? "bg-primary-light text-primary-content"
                    : "text-copy-light hover:text-primary-content"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full text-primary-content tablet:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              {open ? (
                <path d="M18.3 5.71 12 12l6.3 6.29-1.41 1.42L10.59 13.4 4.3 19.71 2.89 18.3 9.17 12 2.89 5.71 4.3 4.29l6.29 6.3 6.3-6.3z" />
              ) : (
                <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="glass-strong mx-5 mt-2 flex flex-col gap-1 rounded-2xl p-3 shadow-glass tablet:hidden"
          >
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.name)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left font-semibold ${
                  currentSection === item.name
                    ? "bg-primary-light text-primary-content"
                    : "text-copy-light"
                }`}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
```
- [ ] **Step 2:** Verificar dev responsive.
- [ ] **Step 3:** Checkpoint de fase.

---

## FASE 4 — Secciones

### Task 12: Hero

**Files:**
- Modify: `src/components/Hero/HeroSection.jsx`
- Modify: `src/components/Hero/generateSquares.jsx`

- [ ] **Step 1:** Reescribir `HeroSection.jsx`:
```jsx
import { motion } from "motion/react";
import { Reveal } from "../ui/Reveal";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { scrollToSection } from "../../utils/scroll";
import { ShuffleGrid } from "./ShuffleGrid";

export function HeroSection() {
  return (
    <section id="Home" className="relative overflow-hidden pt-32 pb-20">
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary-light blur-3xl" />
      <Container className="relative grid items-center gap-12 laptop:grid-cols-2">
        <div className="flex flex-col gap-6">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary-dark">
              Non-Emergency Medical Transport
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display text-4xl font-bold leading-tight text-primary-content tablet:text-5xl laptop:text-6xl">
              Fast, Innovative Dispatch. Always Moving You Forward.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg font-medium text-copy-light">
              We connect riders with trusted transportation companies to make every
              journey safe, simple, and fast across South Florida.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <Button onClick={() => scrollToSection("ContactUs")}>
              Contact us
            </Button>
          </Reveal>
        </div>
        <ShuffleGrid />
      </Container>
    </section>
  );
}
```
- [ ] **Step 2:** En `generateSquares.jsx` cambiar import a `"motion/react"` y añadir `rounded-lg overflow-hidden`.
- [ ] **Step 3:** Checkpoint.

### Task 13: Map

**Files:**
- Modify: `src/components/Map/map.jsx`

- [ ] **Step 1:** Reescribir usando `Section`/`Container`/`SectionHeading`/`GlassCard`/`Reveal`:
```jsx
import map from "../../assets/img/Map/map.avif";
import { Section } from "../ui/Section";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { GlassCard } from "../ui/GlassCard";
import { Reveal } from "../ui/Reveal";

export function Map() {
  return (
    <Section id="Map">
      <Container className="grid items-center gap-12 laptop:grid-cols-2">
        <Reveal className="flex flex-col gap-4">
          <SectionHeading
            align="left"
            eyebrow="Coverage area"
            title="We cover all of South Florida"
            subtitle="For areas outside our main coverage, reach out through the Contact section."
          />
        </Reveal>
        <Reveal delay={0.15} className="flex justify-center">
          <GlassCard className="p-4">
            <img
              src={map}
              alt="Map of the areas covered by F.I.D.O.'s Transportation"
              className="aspect-square w-full max-w-[450px] rounded-xl"
            />
          </GlassCard>
        </Reveal>
      </Container>
    </Section>
  );
}
```
- [ ] **Step 2:** Checkpoint.

### Task 14: AboutUs / Info

**Files:**
- Modify: `src/components/AboutUs/Info/Info.jsx`

- [ ] **Step 1:** Reescribir `Info.jsx` corrigiendo "companys"→"companies" y usando primitivas:
```jsx
import hero from "../../../assets/img/AboutUs/hero.avif";
import { Logo } from "../../../assets/svg/Logo";
import { Reveal } from "../../ui/Reveal";
import { Container } from "../../ui/Container";

export function Info() {
  return (
    <Container className="flex flex-col items-center gap-10">
      <Reveal>
        <p className="text-xl text-copy laptop:text-2xl">
          <span className="font-bold text-primary-content">
            F.I.D.O.'s Transportation
          </span>{" "}
          is the link between transportation companies and riders, making it easy,
          fast, and safer to find the best ride option. We work with companies such
          as Non-Emergency Medical Transport (NEMT) providers and general
          transportation riders.
        </p>
      </Reveal>
      <div className="flex w-full flex-wrap items-center justify-evenly gap-8">
        <figure>
          <Logo className="h-auto w-full max-w-[340px] text-primary-content" />
        </figure>
        <figure>
          <img
            src={hero}
            alt="General manager of F.I.D.O.'s Transportation"
            className="max-h-[300px] rounded-2xl shadow-soft"
          />
        </figure>
      </div>
      <Reveal delay={0.1}>
        <p className="text-center font-display text-xl font-bold text-primary-content laptop:text-3xl">
          "...finding a good ride has never been easier..."
        </p>
      </Reveal>
    </Container>
  );
}
```
- [ ] **Step 2:** Checkpoint.

### Task 15: NivelesServicios

**Files:**
- Modify: `src/components/AboutUs/Servicios/NivelesServicio.jsx`
- Modify: `src/components/AboutUs/Servicios/servicio.jsx`

- [ ] **Step 1:** Reescribir `NivelesServicio.jsx` sobre `Section`/`Container`/`SectionHeading`/`Reveal` y `GlassCard`, migrando imports a `motion/react` en `servicio.jsx`.
- [ ] **Step 2:** En `servicio.jsx` cambiar `from "framer-motion"` → `from "motion/react"` y aplicar `glass` al contenedor del acordeón.
- [ ] **Step 3:** Checkpoint.

### Task 16: Trips / Panel

**Files:**
- Modify: `src/components/AboutUs/Trips/Trips.jsx`, `Panel.jsx`, `const.js`

- [ ] **Step 1:** `const.js`: mover los `import` al inicio del archivo; migrar `import { Trip }` y las imágenes arriba; corregir descripciones ("whit"→"with", "Round Trip whit waiting or the patient"→texto coherente, eliminar `/**/`).
- [ ] **Step 2:** `Panel.jsx`: import `motion/react`; contenedor con `glass`; mantener la lógica del acordeón.
- [ ] **Step 3:** `Trips.jsx`: usar `Section`/`Container`/`SectionHeading`.
- [ ] **Step 4:** Checkpoint.

### Task 17: Contacto / Item

**Files:**
- Modify: `src/components/ContactUs/contact.jsx`, `item.jsx`

- [ ] **Step 1:** `item.jsx`: import `motion/react`; `Reveal delay={item.id * 0.1}` (números); tarjeta con `glass`.
- [ ] **Step 2:** `contact.jsx`: reemplazar el bloque `Form` (que solo mostraba un logo) por un `GlassCard` de encabezado con el logo; usar `Section`/`Container`/`SectionHeading`.
- [ ] **Step 3:** Checkpoint.

### Task 18: Footer

**Files:**
- Modify: `src/components/Footer/footer.jsx`

- [ ] **Step 1:** Modernizar: fondo glass, espaciado, `target="_blank" rel="noopener noreferrer"`.
- [ ] **Step 2:** Checkpoint de fase.

---

## FASE 5 — Contenido, ortografía y limpieza

### Task 19: Corregir copy y typo `clasName`

**Files:**
- Modify: `src/constants/info.jsx`, `servicios.js`, `redes.jsx`, `navLinks.jsx`

- [ ] **Step 1:** En `info.jsx`: `clasName` → `className` (3 ocurrencias); corregir "Numer"→"Number".
- [ ] **Step 2:** En `servicios.js`: corregir "comletly", "emough", "desease", "specificaly", "compleatly".
- [ ] **Step 3:** En `redes.jsx`: reindexar `id` de forma consecutiva (1..4).
- [ ] **Step 4:** Corregir `tel: +1...` → `tel:+1...` en `info.jsx` y `redes.jsx`.
- [ ] **Step 5:** Checkpoint.

### Task 20: `useWindowSize` sin estado indefinido

**Files:**
- Modify: `src/hooks/useWindowSize.js`

- [ ] **Step 1:** Inicializar con `window.innerWidth/innerHeight` cuando exista `window`.
```js
const [windowSize, setWindowSize] = useState(() => ({
  width: typeof window !== "undefined" ? window.innerWidth : 0,
  height: typeof window !== "undefined" ? window.innerHeight : 0,
}));
```
- [ ] **Step 2:** Checkpoint de fase.

---

## FASE 6 — Verificación final

### Task 21: Lint, build y revisión responsive

- [ ] **Step 1:** `npm run lint` → esperado: **0 errores / 0 warnings**.
- [ ] **Step 2:** `npm run build` → esperado: build OK.
- [ ] **Step 3:** `npm run dev` y revisar Mobile / Tablet / Laptop / Desktop (navbar, drawer, secciones, glass).
- [ ] **Step 4:** Checkpoint final y entrega.

---

## Auto-revisión del plan

- **Cobertura del spec:** tokens (Task 5), tipografía+fondo (Task 6), primitivas (Tasks 7–9), navegación (Tasks 10–11), secciones (Tasks 12–18), correcciones (Tasks 19–20), deps (Tasks 1–4), SEO (Task 6), verificación (Task 21). ✔
- **Placeholders:** ninguno.
- **Consistencia de nombres:** `scrollToSection`, `Reveal`, `Container`, `Section`, `GlassCard`, `Button`, `useSeccion` se usan coherentemente entre tareas. ✔
- **Nota:** las clases de breakpoint pasan a minúscula (`tablet:`/`laptop:`) en todas las secciones reescritas.

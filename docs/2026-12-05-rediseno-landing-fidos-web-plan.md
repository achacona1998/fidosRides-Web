# Plan de implementación — Rediseño de landing `fidos-web`

> **Ejecución:** por fases con **checkpoint de revisión** al final de cada fase. El proyecto **no es un repo git**, así que no hay commits automáticos. Cada tarea indica archivos exactos, el código y el comando de verificación.

**Goal:** Rediseñar cada sección de la landing para convertir por contacto directo (sin formularios), con glassmorphism más visual (claro + acento), márgenes/paddings generosos y 0 errores/0 warnings.

**Architecture:** SPA Vite + React. Nuevos tokens visuales en `index.css` (gradiente de marca, `glass-tint`, blobs), nuevo set de primitivas `ui/`, secciones nuevas en `src/components/sections/`, contenido real centralizado en `src/constants/landing.js`. Se elimina el shuffle de fotos y el bloque `Form`.

**Tech Stack:** React 19, Vite 8, Tailwind CSS 4 (CSS-first), `motion/react`.

**Verificación global (cada fase):** `npm run lint` (0 errores / 0 warnings) y `npm run build` (OK).

**Diseño de referencia:** `docs/2026-12-05-rediseno-landing-fidos-web-design.md`.

---

## Estructura final de archivos

| Archivo                                            | Acción     | Responsabilidad                                  |
| -------------------------------------------------- | ---------- | ------------------------------------------------ |
| `src/styles/index.css`                             | Modificar  | Gradiente de marca, `glass-tint`, sombras, blobs |
| `src/constants/landing.js`                         | Crear      | Copy y datos reales de la landing                |
| `src/constants/navLinks.jsx`                       | Modificar  | Anclas con `targetId`                            |
| `src/components/ui/Button.jsx`                     | Modificar  | Variantes/tamaños + soporte `as`/ícono           |
| `src/components/ui/Badge.jsx`                      | Crear      | Pill glass                                       |
| `src/components/ui/IconCard.jsx`                   | Crear      | Tarjeta glass con icono                          |
| `src/components/ui/StepCard.jsx`                   | Crear      | Paso numerado                                    |
| `src/components/ui/FaqItem.jsx`                    | Crear      | Acordeón accesible                               |
| `src/components/ui/FloatingCta.jsx`                | Crear      | Barra fija móvil                                 |
| `src/components/ui/BackgroundDecor.jsx`            | Crear      | Blobs/gradientes de fondo                        |
| `src/components/Navbar/navbar.jsx`                 | Reescribir | Top bar + drawer + CTA                           |
| `src/components/sections/*.jsx`                    | Crear      | 10 secciones nuevas                              |
| `src/components/Footer/footer.jsx`                 | Modificar  | Glass + redes                                    |
| `src/App.jsx`                                      | Reescribir | Montaje de secciones                             |
| `src/components/Hero/*`                            | Eliminar   | Shuffle retirado                                 |
| `src/components/Map/*`, `AboutUs/*`, `ContactUs/*` | Eliminar   | Reemplazados por `sections/`                     |

---

## FASE 1 — Tokens y utilidades visuales

### Task 1: Ampliar `index.css`

**Files:** Modify `src/styles/index.css`

- [ ] **Step 1:** Dentro de `@theme`, tras las sombras existentes, añadir:

```css
/* Gradiente de marca */
--color-brand-from: #6fbf73;
--color-brand-to: #7ba0d0;

/* Sombras extra */
--shadow-float: 0 18px 50px -20px rgb(31 63 110 / 0.35);

/* Animaciones decorativas */
--animate-blob: blob 22s ease-in-out infinite alternate;
--animate-float: float 6s ease-in-out infinite;

@keyframes blob {
  0% {
    transform: translate(0, 0) scale(1);
  }
  100% {
    transform: translate(30px, -30px) scale(1.12);
  }
}
@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}
```

- [ ] **Step 2:** Añadir utilidades tras `@utility glass-strong`:

```css
@utility bg-brand-gradient {
  background-image: linear-gradient(
    135deg,
    var(--color-brand-from),
    var(--color-brand-to)
  );
}

@utility glass-tint {
  background: rgb(255 255 255 / 0.5);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgb(255 255 255 / 0.7);
}
```

- [ ] **Step 3:** Verificar build: `npm run build` → OK.
- [ ] **Step 4:** Checkpoint de fase.

---

## FASE 2 — Primitivas UI

### Task 2: `Button` (variantes, tamaños, enlace/ícono)

**Files:** Modify `src/components/ui/Button.jsx`

- [ ] **Step 1:** Reescribir:

```jsx
const variants = {
  primary:
    "bg-brand-gradient text-white shadow-soft hover:shadow-glow hover:-translate-y-0.5",
  ghost:
    "glass text-primary-content hover:text-primary-dark hover:-translate-y-0.5",
  whatsapp:
    "bg-[#25D366] text-white shadow-soft hover:brightness-105 hover:-translate-y-0.5",
  subtle: "bg-white/70 text-primary-content hover:bg-white",
};

const sizes = {
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export function Button({
  as,
  href,
  variant = "primary",
  size = "md",
  icon,
  className = "",
  children,
  ...props
}) {
  const Tag = as || (href ? "a" : "button");
  return (
    <Tag
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 active:scale-95 ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}>
      {icon}
      {children}
    </Tag>
  );
}
```

### Task 3: `Badge`, `IconCard`, `StepCard`

**Files:** Create `src/components/ui/Badge.jsx`, `IconCard.jsx`, `StepCard.jsx`

- [ ] **Step 1:** `Badge.jsx`:

```jsx
export function Badge({ icon, children, className = "" }) {
  return (
    <span
      className={`glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-primary-content ${className}`}>
      {icon}
      {children}
    </span>
  );
}
```

- [ ] **Step 2:** `IconCard.jsx`:

```jsx
export function IconCard({ icon, title, children, className = "" }) {
  return (
    <div
      className={`glass shadow-glass flex flex-col gap-4 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow laptop:p-8 ${className}`}>
      {icon && (
        <span className="bg-brand-gradient flex h-12 w-12 items-center justify-center rounded-xl text-white">
          {icon}
        </span>
      )}
      <h3 className="font-display text-xl font-bold text-primary-content">
        {title}
      </h3>
      <p className="text-copy-light">{children}</p>
    </div>
  );
}
```

- [ ] **Step 3:** `StepCard.jsx`:

```jsx
export function StepCard({ step, title, children }) {
  return (
    <div className="glass shadow-glass flex flex-col items-center gap-4 rounded-2xl p-8 text-center">
      <span className="bg-brand-gradient flex h-14 w-14 items-center justify-center rounded-full font-display text-2xl font-bold text-white">
        {step}
      </span>
      <h3 className="font-display text-xl font-bold text-primary-content">
        {title}
      </h3>
      <p className="text-copy-light">{children}</p>
    </div>
  );
}
```

### Task 4: `FaqItem`, `FloatingCta`, `BackgroundDecor`

**Files:** Create `src/components/ui/FaqItem.jsx`, `FloatingCta.jsx`, `BackgroundDecor.jsx`

- [ ] **Step 1:** `FaqItem.jsx` (acordeón accesible):

```jsx
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function FaqItem({ question, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="glass shadow-glass overflow-hidden rounded-2xl">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-lg font-semibold text-primary-content">
        {question}
        <span
          className={`transition-transform duration-300 ${open ? "rotate-45" : ""}`}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z" />
          </svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}>
            <p className="px-6 pb-5 text-copy-light">{children}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
```

- [ ] **Step 2:** `FloatingCta.jsx`:

```jsx
import { contact } from "../../constants/landing";

export function FloatingCta() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 flex gap-3 border-t border-glass-border bg-white/80 p-3 backdrop-blur-lg tablet:hidden"
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}>
      <a
        href={contact.phoneHref}
        className="bg-brand-gradient flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-white shadow-soft">
        Call now
      </a>
      <a
        href={contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white shadow-soft">
        WhatsApp
      </a>
    </div>
  );
}
```

- [ ] **Step 3:** `BackgroundDecor.jsx`:

```jsx
export function BackgroundDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-primary/40 blur-3xl animate-blob" />
      <div className="absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-secondary/40 blur-3xl animate-blob" />
      <div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-primary-light blur-3xl animate-blob" />
    </div>
  );
}
```

- [ ] **Step 4:** Checkpoint de fase.

---

## FASE 3 — Contenido y navegación

### Task 5: Constantes de contenido `landing.js`

**Files:** Create `src/constants/landing.js`

- [ ] **Step 1:** Crear con datos **reales** (sin inventar reseñas/cifras). Imágenes nuevas generadas en `src/assets/img/new/`:

```js
import fleetCar from "../assets/img/new/fleet-regular-car.jpg";
import fleetVan from "../assets/img/new/fleet-medical-van.jpg";
import fleetAmbulance from "../assets/img/new/fleet-nemt-ambulance.jpg";
import fleetBus from "../assets/img/new/fleet-transport-bus.jpg";

export const contact = {
  phone: "+1 561 359 4933",
  phoneHref: "tel:+15613594933",
  whatsapp:
    "https://api.whatsapp.com/send/?phone=15613594933&text&type=phone_number&app_absent=0",
  email: "fidorides@gmail.com",
  emailHref: "mailto:fidorides@gmail.com",
};

export const trustStats = [
  { id: 1, label: "24/7 Dispatch", hint: "Call any time" },
  { id: 2, label: "6 Levels of Service", hint: "Ambulatory to stretcher" },
  { id: 3, label: "South Florida", hint: "Full coverage area" },
];

export const steps = [
  {
    id: 1,
    title: "Call, WhatsApp or email",
    description: "Reach our dispatch team 24/7 by phone, WhatsApp or email.",
  },
  {
    id: 2,
    title: "We match your level of service",
    description:
      "We pick the right vehicle and level of service (LOS) for the rider.",
  },
  {
    id: 3,
    title: "We get you there, safely",
    description:
      "A trained team handles the transfer door-to-door, pickup to destination.",
  },
];

export const fleet = [
  {
    id: 1,
    name: "Regular Cars",
    description: "Comfortable cars for ambulatory riders.",
    img: fleetCar,
  },
  {
    id: 2,
    name: "Medical Vans",
    description: "Equipped vans for door-to-door and wheelchair riders.",
    img: fleetVan,
  },
  {
    id: 3,
    name: "NEMT Ambulances",
    description: "Non-emergency ambulances for stretcher service.",
    img: fleetAmbulance,
  },
  {
    id: 4,
    name: "Transport Bus",
    description: "Multi-passenger transport for group trips.",
    img: fleetBus,
  },
];

export const whyUs = [
  {
    id: 1,
    title: "Trained staff",
    description: "Drivers prepared to assist riders at every level of care.",
  },
  {
    id: 2,
    title: "Specialized equipment",
    description:
      "Wheelchair lifts, stretchers and stairchairs for safe transfers.",
  },
  {
    id: 3,
    title: "Available 24/7",
    description: "Dispatch is on call around the clock, every day.",
  },
  {
    id: 4,
    title: "Every level of care",
    description: "From ambulatory riders to bariatric stretcher transport.",
  },
];

export const faq = [
  {
    id: 1,
    question: "What is NEMT?",
    answer:
      "Non-Emergency Medical Transport: safe transport for people who need assistance getting to medical appointments but do not require emergency care.",
  },
  {
    id: 2,
    question: "Do you cover my area?",
    answer:
      "We cover all of South Florida. If you are outside our main coverage area, contact us and we will help you find a solution.",
  },
  {
    id: 3,
    question: "How do I book a ride?",
    answer:
      "Call or message us on WhatsApp any time (24/7), or email us with at least 24 hours' notice for reservations.",
  },
  {
    id: 4,
    question: "Do you provide wheelchair or stretcher transport?",
    answer:
      "Yes. We offer wheelchair (WCH), stretcher (STR) and stairchair (STC) transport, including bariatric variants.",
  },
];
```

- [ ] **Step 2:** Verificar build (las imágenes existen en `assets/img/square/`).
- [ ] **Step 3:** Checkpoint.

### Task 6: `navLinks` con `targetId` y Navbar

**Files:** Modify `src/constants/navLinks.jsx`, `src/components/Navbar/navbar.jsx`

- [ ] **Step 1:** `navLinks.jsx`:

```jsx
import { AboutUs, ContactUs, Home, Map } from "../assets/icons/NavbarIcons";

export const menuItems = [
  { id: 1, name: "Home", targetId: "Home", icon: Home },
  { id: 2, name: "Services", targetId: "Services", icon: Map },
  { id: 3, name: "Coverage", targetId: "Coverage", icon: Map },
  { id: 4, name: "About", targetId: "About", icon: AboutUs },
  { id: 5, name: "Contact", targetId: "ContactUs", icon: ContactUs },
];
```

- [ ] **Step 2:** `navbar.jsx`: comparar `currentSection === item.targetId`; añadir botón CTA "Call (561) 359-4933" (`href={contact.phoneHref}`) visible en `tablet:`; drawer móvil usa `item.targetId`.
- [ ] **Step 3:** Verificar dev/build.
- [ ] **Step 4:** Checkpoint de fase.

---

## FASE 4 — Secciones (parte 1)

### Task 7: `HeroSection`

**Files:** Create `src/components/sections/HeroSection.jsx`

- [ ] **Step 1:** Implementar: `Section id="Home"` con `pt-32`; columna izquierda (eyebrow, H1, subtexto, CTA `primary` "Call now" + `whatsapp` "WhatsApp", 3 `Badge`); columna derecha: foto (`assets/img/new/hero-medical-transport.jpg`) en `GlassCard` con 3 tarjetas glass flotantes absolutas ("24/7 Dispatch", "6 Levels of Service", "South Florida"), animadas con `animate-float` y offsets distintos; `Reveal` por bloque.
- [ ] **Step 2:** Usar `contact` de `landing.js` para los enlaces.
- [ ] **Step 3:** Checkpoint.

### Task 8: `TrustBar` y `ServicesSection`

**Files:** Create `src/components/sections/TrustBar.jsx`, `ServicesSection.jsx`

- [ ] **Step 1:** `TrustBar` — franja `glass-tint` con `trustStats` en grid de 3, `Reveal`.
- [ ] **Step 2:** `ServicesSection` (`id="Services"`) — `SectionHeading` + grid `tablet:grid-cols-2 laptop:grid-cols-3` de `Servicios` (de `constants/servicios.js`) como `IconCard`. Icono: SVG check inline.
- [ ] **Step 3:** Checkpoint.

### Task 9: `HowItWorks`

**Files:** Create `src/components/sections/HowItWorks.jsx`

- [ ] **Step 1:** `Section id="HowItWorks"` + `SectionHeading` + grid de 3 `StepCard` (mapear `steps`).
- [ ] **Step 2:** Checkpoint de fase.

---

## FASE 5 — Secciones (parte 2)

### Task 10: `TripsSection`, `FleetSection`, `CoverageSection`

**Files:** Create `src/components/sections/TripsSection.jsx`, `FleetSection.jsx`, `CoverageSection.jsx`

- [ ] **Step 1:** `TripsSection` (`id="Trips"`) — grid de 4 `IconCard` con `items` de `AboutUs/Trips/const.js` (title + description).
- [ ] **Step 2:** `FleetSection` (`id="Fleet"`) — grid de 4 tarjetas glass con imagen (`fleet`), nombre y descripción.
- [ ] **Step 3:** `CoverageSection` (`id="Coverage"`) — 2 columnas: `SectionHeading` (align left) + texto "We cover all of South Florida..." ; a la derecha el mapa `assets/img/Map/map.avif` en `GlassCard`.
- [ ] **Step 4:** Checkpoint.

### Task 11: `WhyUsSection`, `FaqSection`, `ContactSection`, `Footer`

**Files:** Create `src/components/sections/WhyUsSection.jsx`, `FaqSection.jsx`, `ContactSection.jsx`; Modify `src/components/Footer/footer.jsx`

- [ ] **Step 1:** `WhyUsSection` (`id="About"`) — texto real de marca (`F.I.D.O.'s Transportation is the link between transportation companies and riders...`), logo + foto de equipo (`assets/img/new/brand-team.jpg`), frase de marca, y grid de 4 puntos (`whyUs`).
- [ ] **Step 2:** `FaqSection` (`id="FAQ"`) — `SectionHeading` + lista de `FaqItem` (`faq`), ancho `max-w-3xl mx-auto`.
- [ ] **Step 3:** `ContactSection` (`id="ContactUs"`) — `SectionHeading` + grid de 3 `GlassCard` con los datos reales (`Info` de `constants/info.jsx`) + `Button` grande por tarjeta.
- [ ] **Step 4:** `footer.jsx` — envolver con `glass`, redes reales (`redes.jsx`), crédito; padding generoso.
- [ ] **Step 5:** Checkpoint de fase.

---

## FASE 6 — Ensamblaje, limpieza y verificación

### Task 12: `App.jsx`, `Layout`, eliminar archivos obsoletos

**Files:** Modify `src/App.jsx`, `src/layout/layout.jsx`; Delete carpeta obsoleta

- [ ] **Step 1:** `App.jsx`:

```jsx
import { Layout } from "./layout/layout";
import { Navbar } from "./components/Navbar/navbar";
import { HeroSection } from "./components/sections/HeroSection";
import { TrustBar } from "./components/sections/TrustBar";
import { ServicesSection } from "./components/sections/ServicesSection";
import { HowItWorks } from "./components/sections/HowItWorks";
import { TripsSection } from "./components/sections/TripsSection";
import { FleetSection } from "./components/sections/FleetSection";
import { CoverageSection } from "./components/sections/CoverageSection";
import { WhyUsSection } from "./components/sections/WhyUsSection";
import { FaqSection } from "./components/sections/FaqSection";
import { ContactSection } from "./components/sections/ContactSection";
import { Footer } from "./components/Footer/footer";
import { FloatingCta } from "./components/ui/FloatingCta";
import { BackgroundDecor } from "./components/ui/BackgroundDecor";

function App() {
  return (
    <Layout>
      <BackgroundDecor />
      <Navbar />
      <HeroSection />
      <TrustBar />
      <ServicesSection />
      <HowItWorks />
      <TripsSection />
      <FleetSection />
      <CoverageSection />
      <WhyUsSection />
      <FaqSection />
      <ContactSection />
      <Footer />
      <FloatingCta />
    </Layout>
  );
}

export default App;
```

- [ ] **Step 2:** `layout.jsx` → `<main className="relative w-full overflow-x-hidden bg-background">` (quitar `bg-secondary-light`).
- [ ] **Step 3:** Eliminar archivos obsoletos: `src/components/Hero/` (`HeroSection.jsx`, `ShuffleGrid.jsx`, `generateSquares.jsx`, `shuffle.js`), `src/components/Map/`, `src/components/AboutUs/AboutUs.jsx`, `src/components/AboutUs/Info/`, `src/components/AboutUs/Servicios/`, `src/components/ContactUs/` (`contact.jsx`, `contactForm.jsx`, `item.jsx`). **Conservar** `src/components/AboutUs/Trips/const.js` (fuente de datos) movido a `src/constants/trips.js` para no dejar dependencias de la carpeta eliminada.
- [ ] **Step 4:** Ajustar imports de datos (`servicios.js`, `info.jsx`, `trips.js`) según ubicación final.

### Task 13: Verificación final

- [ ] **Step 1:** `npm run lint` → **0 errores / 0 warnings**.
- [ ] **Step 2:** `npm run build` → **OK**.
- [ ] **Step 3:** `npm run dev` y revisar Mobile / Tablet / Laptop / Desktop: navbar/drawer, hero flotante, grids, FAQ, barra flotante móvil, glass.
- [ ] **Step 4:** Checkpoint final y entrega.

---

## Auto-revisión del plan

- **Cobertura del diseño:** tokens (Task 1), primitivas (Tasks 2–4), contenido/nav (Tasks 5–6), secciones funnel (Tasks 7–11), ensamblaje/limpieza/verificación (Tasks 12–13). ✔
- **Placeholders:** ninguno (todo el código clave incluido).
- **Datos reales:** sin reseñas ni cifras inventadas; solo tel/email/WhatsApp/LinkedIn/LOS/viajes/vehículos/cobertura. ✔
- **Consistencia:** `contact`, `menuItems[].targetId`, `Section id`, `Reveal`, `GlassCard`, `Button` usados coherentemente. ✔
- **Nota:** `useSeccion` compara `currentSection === item.targetId`.

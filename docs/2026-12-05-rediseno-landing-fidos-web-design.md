# Diseño — Rediseño de landing `fidos-web`

**Fecha:** 2026-12-05
**Objetivo:** Rediseñar la landing desde cero (sección a sección) para que sea **funcional y capte leads**, con estilos modernos, **glassmorphism más visual** (claro + acento de color), y **márgenes/paddings generosos** en componentes y botones.

---

## 1. Contexto y decisiones tomadas

El rediseño anterior (modernización de estilo) no fue del agrado del usuario: "cambia totalmente el diseño, no me gusta como se ve". Se decide **rediseñar cada sección**, añadiendo/quitando secciones para construir un funnel de conversión.

Decisiones confirmadas:

| Tema | Decisión |
|------|----------|
| Captación de leads | **Sin formularios.** Contacto por **tarjetas/CTAs directos** (Llamar, WhatsApp, Email). Se elimina el bloque `Form` decorativo. |
| Estructura | **Funnel completo** (con ajuste: testimonios → "Why choose us"). |
| Estilo | **Acento de color + glass claro** (no fondo oscuro). |
| Testimonios | **No se inventan reseñas.** Se sustituye por sección factual "Why choose us". |
| Hero | **Foto principal en tarjeta glass + tarjetas glass flotantes**. Se retira el shuffle de 16 fotos. |
| CTA flotante | **Sí**: barra fija inferior en móvil con Llamar + WhatsApp. |
| Idioma | Inglés (corregido). |
| Paleta | Refinar la marca actual (verde primario / azul secundario) + gradiente de marca. |

Restricción de honestidad de datos: **solo contenido real** (tel `+1 561 359 4933`, `fidorides@gmail.com`, WhatsApp, LinkedIn, LOS, viajes, vehículos, cobertura South Florida). Nada de cifras ni reseñas inventadas.

---

## 2. Objetivo de conversión

Funnel de una página: **enganchar → generar confianza → explicar el servicio → resolver dudas → CTA final**. Cada sección termina empujando a una acción de contacto directo. El teléfono y WhatsApp están siempre a un clic (navbar, hero, secciones y barra flotante móvil).

---

## 3. Sistema visual

### 3.1 Paleta y gradientes (tokens nuevos en `@theme`)
- Mantener colores: `primary` (verde `#6fbf73`), `secondary` (azul `#7ba0d0`) y neutros actuales.
- Añadir tokens de gradiente de marca:
  - `--color-brand-from: #6fbf73;`
  - `--color-brand-to: #7ba0d0;`
- Utilidad `@utility bg-brand-gradient` → `linear-gradient(135deg, var(--color-brand-from), var(--color-brand-to))`.

### 3.2 Glass a 3 niveles (más visual)
- `glass` — tarjetas estándar: `rgb(255 255 255 / 0.55)`, blur 14px, borde `rgb(255 255 255 / 0.65)`.
- `glass-strong` — navbar/drawer: `rgb(255 255 255 / 0.72)`, blur 20px.
- `glass-tint` (**nuevo**) — superficie coloreada sutil para destacar CTA/stats: fondo `rgb(255 255 255 / 0.5)` + tinte de marca + blur 16px.
- Profundidad: borde luminoso `1px` + `box-shadow` suave; en hover, elevación (`-translate-y-1`) + `shadow-glow`.

### 3.3 Fondo decorativo (`BackgroundDecor`)
Capa `fixed inset-0 -z-10 pointer-events-none` con:
- 3–4 **blobs** difusos (verde/azul) con `blur-3xl`, opacidad baja.
- Animación lenta (`@keyframes float-blob`, 18–26s, `alternate`) desactivada con `prefers-reduced-motion`.

### 3.4 Espaciado (márgenes/paddings — requisito explícito)
- Secciones: `py-24` / `laptop:py-32`; separación interna `gap-10`/`gap-16`.
- Tarjetas: `p-6` (móvil) → `p-8` (laptop).
- **Botones generosos**: `px-8 py-4`, `rounded-full`, `gap-2`, icono opcional; variantes `primary` (gradiente) y `ghost` (glass). Tamaño `lg` para CTAs hero/contacto.
- Contenedor: `max-w-7xl px-5 sm:px-8` (mantener) + `mx-auto`.

### 3.5 Tipografía
- Títulos: `font-display` (Poppins). Texto: `font-sans` (Inter).
- Escala: Hero `text-4xl → laptop:text-6xl`; sección `text-3xl → tablet:text-4xl`; cuerpo `text-base → tablet:text-lg`.

### 3.6 Sombras y animaciones
- Sombras: `shadow-soft`, `shadow-glass`, `shadow-glow` (existentes) + `shadow-float` (nuevo, para tarjetas flotantes del hero).
- Animaciones: revelado (`Reveal`, ya existente) + blobs + micro-hover en botones/tarjetas.

---

## 4. Estructura de secciones

Orden y anclas (ids usados por navbar y `useSeccion`):

| # | Sección | id | Propósito | Contenido (fuente real) |
|---|---------|----|-----------|--------------------------|
| — | Navbar | — | Navegación + CTA "Call now" | logo, anclas, teléfono |
| 1 | Hero | `Home` | Enganchar + doble CTA | titular, subtexto, badges, foto + glass flotante |
| 2 | Trust bar | `Trust` | Confianza inmediata | 24/7 Dispatch · 6 Levels of Service · South Florida Coverage |
| 3 | Levels of Service | `Services` | Qué ofrecemos | `servicios.js` (Ambulatory, D2D, WCH, STR, STC, Bariatric) |
| 4 | How it works | `HowItWorks` | Reducir fricción | 3 pasos (copy factual) |
| 5 | Trip options | `Trips` | Variedad de viajes | `Trips/const.js` (4 items) |
| 6 | Fleet | `Fleet` | Capacidad/vehículos | Regular Cars, Medical Vans, NEMT Ambulances, Transport Bus + fotos |
| 7 | Coverage | `Coverage` | Alcance geográfico | mapa `Map/map.avif` + copy |
| 8 | Why choose us / About | `About` | Diferenciadores + marca | `Info.jsx` + foto gerente + logo |
| 9 | FAQ | `FAQ` | Resolver dudas | 4 preguntas respondibles con datos reales |
| 10 | Contact | `ContactUs` | CTA final | `info.jsx` (Phone · WhatsApp · Email) |
| 11 | Footer | — | Cierre + redes | `redes.jsx`, crédito |
| 12 | Floating CTA | — | Conversión móvil | Llamar + WhatsApp fijos abajo |

### 4.1 Contenido por sección

- **Navbar:** logo (click → `Home`), anclas `Home / Services / Coverage / About / Contact`, botón primario "Call (561) 359-4933". Menú hamburguesa en móvil (drawer glass).
- **Hero:** eyebrow "Non-Emergency Medical Transport"; H1 "Fast, Innovative Dispatch. Always Moving You Forward."; subtexto real; CTA primario "Call now" (`tel:`) + CTA ghost "WhatsApp"; 3 badges (24/7 · Licensed NEMT · South Florida). Visual: foto principal (`IMG`/`hero.avif`) en tarjeta glass con 3 tarjetas glass flotantes ("24/7 Dispatch", "6 Levels of Service", "South Florida").
- **Trust bar:** franja glass con 3–4 métricas **factuales** (sin números inventados de clientes).
- **Levels of Service:** grid de 6 `IconCard` glass (título + descripción real). Icono simple por tarjeta.
- **How it works:** `StepCard` ×3 → ① "Call, WhatsApp or email us" ② "We match your level of service and vehicle" ③ "We get you there, safely".
- **Trip options:** 4 `IconCard` con `title` + `description` reales.
- **Fleet:** 4 tarjetas con foto real (de `assets/img/square/`) + nombre del vehículo.
- **Coverage:** mapa en `GlassCard` + texto "We cover all of South Florida. For areas outside our main coverage, contact us."
- **Why choose us / About:** texto real de `Info` (link entre compañías y riders) + logo + foto gerente + frase "...finding a good ride has never been easier..."; 4 puntos factuales (trained staff, specialized equipment, 24/7, all levels of care).
- **FAQ:** 4 `FaqItem` (acordeón accesible):
  1. What is NEMT? → transporte médico no urgente.
  2. Do you cover my area? → toda South Florida; fuera, contactar.
  3. How do I book a ride? → teléfono/WhatsApp 24/7; email con 24h de antelación.
  4. Do you provide wheelchair or stretcher transport? → sí (WCH/STR/STC y variantes bariátricas).
- **Contact:** `GlassCard` de encabezado + 3 tarjetas reales (Phone/WhatsApp/Email) con CTA grande.
- **Footer:** glass, redes reales (`redes.jsx`), crédito Sierra-Esperanza.
- **Floating CTA (móvil):** barra `fixed bottom-0` con "Call" (`tel:`) y "WhatsApp"; se oculta en `tablet:`. Respeta safe-area inferior.

---

## 5. Componentes y primitivas

### Reutilizar (existen en `src/components/ui/`)
`Container`, `Section`, `SectionHeading`, `GlassCard`, `Button`, `Reveal`.

### Ampliar
- **Button**: variantes `primary` (gradiente), `ghost` (glass), `whatsapp` (verde WhatsApp); tamaños `md`/`lg`; soporte `icon`.

### Nuevos (`src/components/ui/`)
- `Badge.jsx` — pill glass con icono/emoji + label.
- `IconCard.jsx` — tarjeta glass con icono, título y texto.
- `StepCard.jsx` — paso numerado.
- `FaqItem.jsx` — acordeón accesible (button + panel, `aria-expanded`).
- `FloatingCta.jsx` — barra fija móvil (Llamar/WhatsApp).
- `BackgroundDecor.jsx` — blobs/gradientes de fondo.

### Nuevas secciones (`src/components/sections/`)
`Hero`, `TrustBar`, `Services` (LOS), `HowItWorks`, `Trips`, `Fleet`, `Coverage`, `WhyUs`, `Faq`, `Contact` + `FloatingCta`.

> Nota de estructura: las secciones pasan de carpetas temáticas (`AboutUs/`, `ContactUs/`, `Map/`) a `src/components/sections/` con un archivo por sección, para reducir anidación y dejar el layout legible. La carpeta `AboutUs/Trips` se reutiliza como fuente de datos (`const.js`).

---

## 6. Navegación

- `navLinks` pasa a incluir `targetId` explícito: `[{id, name, targetId, icon}]`, con `targetId` = id de la sección (`Home`, `Services`, `Coverage`, `About`, `ContactUs`).
- `useSeccion()` (IntersectionObserver) se mantiene; el navbar compara `currentSection === item.targetId`.
- `scrollToSection(id)` se mantiene.
- Navbar: top bar glass-strong fija + drawer móvil (AnimatePresence), cierre con Escape, `aria-expanded`.

---

## 7. Limpieza de archivos

- Eliminar: `ContactUs/contactForm.jsx` (bloque `Form` decorativo sin función).
- Retirar de `App.jsx`: `AboutUs` y estructura antigua; montar las secciones nuevas.
- Retirar `Hero/ShuffleGrid.jsx`, `Hero/generateSquares.jsx`, `Hero/shuffle.js` (el shuffle ya no se usa).
- Mantener `assets/` (fotos, logo, iconos) y constantes (`servicios.js`, `redes.jsx`, `info.jsx`, `Trips/const.js`).

---

## 8. Verificación

- `npm run lint` → **0 errores / 0 warnings**.
- `npm run build` → **OK**.
- Revisión visual responsive: Mobile (≤480) · Tablet (768) · Laptop (1280) · Desktop (1920): navbar/drawer, hero flotante, grids, FAQ, barra flotante y glass en cada sección.
- Accesibilidad: contraste de texto sobre glass, `aria` en acordeón/drawer, `prefers-reduced-motion` respetado.

---

## 9. Riesgos / notas

- **Glass sobre fondo claro**: asegurar contraste de texto (`text-copy`/`text-primary-content`) para legibilidad AA.
- **Rendimiento**: limitar número de blobs con `blur-3xl`; animar solo `transform`.
- **Datos**: no introducir reseñas, cifras ni claims no verificados.
- **Sin backend**: los CTAs abren `tel:`, `https://wa.me/...` y `mailto:` reales.

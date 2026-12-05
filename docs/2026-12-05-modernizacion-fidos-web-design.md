# Diseño — Modernización de `fidos-web`

- **Fecha:** 2026-12-05
- **Estado:** Aprobado (pendiente de revisión del usuario)
- **Tipo:** Rediseño visual + corrección de bugs/ortografía + actualización de dependencias

## 1. Objetivo

Actualizar el sitio de una sola página de **F.I.D.O.'s Transportation** para:
1. **Modernizar el estilo** sin perder el foco del negocio (transporte NEMT).
2. **Corregir todos los errores** (bugs) y **faltas de ortografía/gramática** del copy.
3. Mejorar la **UX/layout** (navegación responsive real, espaciados, jerarquía).
4. **Actualizar las dependencias** a las últimas *majors* estables y resolver los *breaking changes*.

## 2. Decisiones tomadas (confirmadas con el usuario)

| Tema | Decisión |
|------|----------|
| Dirección estética | **Claro limpio + Glassmorphism** (mantener foco en el negocio) |
| Alcance | **Restyle + mejora de UX/layout** (misma estructura de secciones, sin rehacer secciones) |
| Idioma | **Inglés**, corrigiendo toda la ortografía/gramática |
| Sección Contacto | **Solo tarjetas de contacto** (sin formulario real ni backend) |
| Paleta | **Refinar la actual** (verde/azul de marca, sin romper identidad) |
| Navegación móvil | **Top bar + drawer desplegable** (hamburguesa) |
| Dependencias | **Últimas majors estables** (React 19, Tailwind 4, Vite 7, `motion`) |
| Anti-pattern YAGNI | Sin nuevas secciones, sin backend, sin i18n |

## 3. Alcance

**Dentro:**
- Tokens de diseño y utilidades glass.
- Primitivas UI reutilizables.
- Navbar responsive (desktop top bar + drawer móvil).
- Restyle de todas las secciones existentes.
- Corrección de bugs y copy.
- SEO básico en `index.html`.
- Actualización de dependencias + migración de breaking changes.

**Fuera:**
- Formulario de contacto con envío/backend.
- Traducción / selector de idiomas.
- Nuevas secciones o contenido nuevo (testimonios, FAQ, etc.).
- TypeScript (el proyecto se mantiene en JS/JSX).

## 4. Actualización de dependencias (últimas majors)

**Estado actual (Node v22.22.0, npm 10.9.4 — compatible con Vite 7):**

| Dependencia | Actual | Destino | Notas de migración |
|-------------|--------|---------|--------------------|
| `react` / `react-dom` | 18.2 | **19.x** | `createRoot` ya usado → compatible. Revisar warnings de peer deps. |
| `vite` | 5.2 | **7.x** | Requiere Node 20.19+/22.12+ (OK). Ajustar `vite.config`. |
| `@vitejs/plugin-react-swc` | 3.5 | última | Compatible con Vite 7. |
| `tailwindcss` | 3.4 | **4.x** | Migrar a config CSS-first (`@import "tailwindcss"` + `@theme`) y plugin Vite `@tailwindcss/vite`. |
| `postcss` / `autoprefixer` | 8.4/10.4 | — | Con Tailwind 4 el plugin PostCSS pasa a `@tailwindcss/postcss`; se puede usar el plugin de Vite y simplificar `postcss.config.js`. |
| `framer-motion` | 11.0 | **`motion`** | Paquete renombrado; imports pasan a `motion/react`. |
| `@midudev/tailwind-animations` | 0.0.7 | **retirar** | Compatibilidad con TW4 incierta; se reemplazan sus utilidades por `@keyframes` + tokens `--animate-*` propios. |
| `react-scroll` | 1.9.0 | **retirar** | Peer deps hasta React 18; se reemplaza por una utilidad propia de scroll suave (`scrollIntoView`). |

**Estrategia:** actualizar de una en una, build + lint tras cada paso, y arreglar inmediatamente cualquier *breaking change*. Commits/paradas por fase (según flujo del usuario).

> Nota de entorno: el proyecto **no es un repositorio git** actualmente. No hay commit que registrar; se informará al usuario si se desea inicializar uno.

## 5. Tokens de diseño (`tailwind.config.js` → `@theme` en CSS)

- **Paleta refinada** (identidad verde/azul mantenida): reajuste de `background`, `foreground`, `border`, `copy*` para contraste AA, y variantes `*-glass` para superficies translúcidas.
- **Tipografía:** `Inter` como sans principal (Google Fonts con fallback system) + display para titulares. Se elimina el uso suelto de `font-serif`.
- **Sombras/radios:** tokens `shadow-soft`, `shadow-glass`, `shadow-glow`; escala de radios consistente.
- **Utilidades glass:** clases `.glass` / `.glass-strong` (blur + borde translúcido + fondo sutil) en `src/styles/index.css`.
- **Breakpoints:** conservar `Mobile/Tablet/Laptop/Desktop` como tokens `--breakpoint-*`.

## 6. Primitivas UI (`src/components/ui/`)

| Componente | Responsabilidad | Interfaz |
|------------|-----------------|----------|
| `Container` | Ancho máximo y padding lateral uniformes | `<Container>{children}</Container>` |
| `Section` | `<section>` con `id` de ancla y spacing uniforme | `<Section id="Home">{children}</Section>` |
| `SectionHeading` | Título + subtítulo con jerarquía unificada | `title`, `subtitle`, `align` |
| `GlassCard` | Superficie glass reutilizable | `as`, `className`, `children` |
| `Button` | CTA con variantes | `variant: "primary" \| "ghost"`, `as` |
| `Reveal` | Animación de entrada (migrado desde `Animations/`) | `delay`, `duration` (números), respeta `prefers-reduced-motion` |

## 7. Navegación

- **Desktop:** top bar fija glass con logo + enlaces, indicador de sección activa, scroll suave.
- **Móvil:** top bar con logo + botón hamburguesa → **drawer lateral glass** con enlaces grandes; cierra al navegar y con `Escape`; bloquea scroll de fondo mientras está abierto.
- `useSeccion`: migrar de listener de scroll a **`IntersectionObserver`** (elimina jank y `querySelectorAll` por evento).

## 8. Secciones (restyle)

- **Hero:** layout más aireado, jerarquía de titular claro, CTA, grid de imágenes con hover glass.
- **Map:** tarjeta glass con la imagen + lista de zonas cubiertas (South Florida).
- **AboutUs / Info:** tipografía y contenedores glass.
- **NivelesServicios:** acordeón pulido (estado abierto/hover).
- **Trips:** paneles con transición suave, descripción glass.
- **Contacto:** tarjetas glass con iconos corregidos + CTA principal WhatsApp.
- **Footer:** modernizado, mismo contenido/enlaces.

## 9. Correcciones (bugs + copy)

- `clasName` → `className` en `src/constants/info.jsx` (hoy los iconos no reciben tamaño).
- `import` movido al inicio en `Trips/const.js`.
- Ortografía/gramática de **todo** el copy: `comletly`, `whit`, `emough`, `desease`, `specificaly`, `companys`, `journal`→`journey`, entre otros; revisar frases rotas.
- `tel: +1...` → sin espacio tras `tel:`.
- `Reveal` con strings en `ContactUs/item.jsx` → números.
- `useSeccion` → `IntersectionObserver`.
- IDs de `redes.jsx` inconsistentes.
- `useWindowSize` con `width: undefined` inicial (evitar parpadeo en `Panel`).
- `index.html`: `title` descriptivo, `lang` correcto (en), meta description, Open Graph, favicon, quitar `content-language` duplicado y `canonical` vacío.

## 10. Verificación

- `npm run lint` → **0 errores / 0 warnings**.
- `npm run build` → build OK.
- `npm run dev` funcional; revisión responsive (Mobile / Tablet / Laptop / Desktop).
- Revisión manual de navegación móvil (drawer, Escape, cierre al navegar).

## 11. Riesgos

- **Tailwind 3 → 4** es la migración de mayor impacto (config CSS-first, cambios de utilidades/clases). Mitigación: migrar tokens/utilitarias primero y validar visualmente sección por sección.
- **React 19 + `react-scroll`**: incompatibilidad probable de peer deps → se retira y sustituye por utilidad propia.
- **`motion` (ex framer-motion)**: renombrado del paquete y rutas de import.
- **Red sin acceso**: si `npm install`/`outdated` fallan por red, se documenta y se procede con el resto.

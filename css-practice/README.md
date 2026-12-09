# Sireesha — Software Engineer Portfolio

Personal portfolio for **Sireesha** (Software Engineer at **EPAM Systems**), showcasing experience, technical skills, and projects using pure HTML5 and modular CSS.

## Sections

- **About / Hero:** Introduction, role summary, and animated profile card
- **Experience:** Software Engineer experience and engineering focus areas at **EPAM Systems**
- **Skills:** Categorized frontend, tooling, and core engineering skills with animated progress bars
- **Projects:** Filterable project showcase (`All Projects`, `Frontend UI`, `Build & Tooling`) with a 3D flip card
- **Contact:** Direct contact links and message form

## CSS Concepts Used

- `styles/variables.css` — `:root` custom properties and pure-CSS Light/Dark mode (`:has(#theme-toggle:checked)`)
- `styles/base.css` — Box model reset, element selectors, `clamp()` typography, attribute selectors (`[data-category]`), `::selection`, `::first-letter`, `:focus-visible`, sticky header
- `styles/components.css` — Classes, combinators (`+`, `~`, `>`), pseudo-classes (`:nth-child`, `:not`, `:checked`, `:valid`), pseudo-elements (`::before`, `::after`), pure-CSS project filter
- `styles/layouts.css` — Flexbox, CSS Grid (`grid-template-areas`, `repeat(auto-fit, minmax(...))`), and `@media` responsive breakpoints
- `styles/animations.css` — Transitions, 3D card flip (`rotateY(180deg)`), `@keyframes` (`floatBob`, `gradientFlow`, `pulseRing`, `orbitSpin`, `fillProgress`), and `prefers-reduced-motion`

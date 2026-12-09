# Sireesha Academy — Accessible Workshop Portal

A realistic workshop registration website (**Sireesha Academy**) built with full WCAG & WAI-ARIA accessibility under the hood (without exposing accessibility jargon in the UI).

## Accessibility Features Built In

- **Skip Navigation & Semantic Landmarks:** Keyboard-focusable skip link, `<header>`, `<nav>`, `<main>`, `<section>`, `<figure>`, `<footer>`
- **Keyboard Navigation:** Full `Tab` order, `:focus-visible` outlines, roving `tabindex` with `ArrowLeft`/`ArrowRight`/`Home`/`End` on the Schedule tabs, and `Escape` + focus restoration on the Workshop Info `<dialog>`
- **Screen-Reader Semantics:** `aria-live="polite"` status announcements, `aria-pressed` Dark Mode toggle, `aria-expanded`/`aria-controls` on FAQ accordion items, and `role="img"` + `<title>` + `<desc>` on the cohort SVG
- **Accessible Forms:** Explicit `<label>`, `<fieldset>`/`<legend>`, `aria-describedby` hints & errors, `aria-invalid`, and `role="alert"` error messages that focus the first invalid field
- **Visual & Motion Comfort:** High-contrast light/dark themes, `44px` minimum button/input heights, and `@media (prefers-reduced-motion: reduce)`

## Run

Open `index.html` in a browser.

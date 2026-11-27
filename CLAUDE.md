# showcase-03 — Project Instructions

> Update this file in the same commit as the code change it describes.

## Intent
A scroll-storytelling page for a fictional design tool ("Aurora"), built as a standalone Nuxt 4 portfolio piece. The visual language is the design-tool canvas (selection boxes, handles, live dimensions, cursors) with an aurora-borealis color story. CSS gradients and shapes do the visual work; no heavy image assets. All motion uses native CSS scroll timelines and VueUse — no animation library.

Dev server runs on port 3003 (`npm run dev`).

## Linting & Typecheck
- Fix all errors before committing.
- **CSS/style-only changes** (only `.css` files or only `<style>` blocks in `.vue` files): run `npm run lint:css` (Stylelint only).
- **Code-only changes** (any `.ts` files, or `<script>` blocks in `.vue` files): run `npm run lint && npm run typecheck` (ESLint + typecheck, skip CSS).
- **Mixed changes** (both code and CSS): run `npm run lint:all && npm run typecheck`.
- `npm run lint` — ESLint only (JS/TS/Vue `<script>`)
- `npm run lint:css` — Stylelint only (CSS/Vue `<style>`)
- `npm run lint:all` — ESLint + Stylelint

## Conventions

### State
Minimal global state — each section component is self-contained. No central store; sections read scroll state through the shared composables below.
Shared utility composables should prefer Nuxt auto-imports, including VueUse utilities provided through `@vueuse/nuxt`.

### VueUse
- `@vueuse/nuxt` is in `nuxt.config.ts` modules; it depends on `@vueuse/core` — keep only `@vueuse/nuxt` in `package.json` unless you need to pin `@vueuse/core` explicitly.
- VueUse composables (`useEventListener`, etc.) are Nuxt auto-imported; do not import from `@vueuse/core` in app code.

### CSS
- Token-first: always reach for `--space-*`, `--radius-*`, `--duration-*` before hardcoding values
- Type scale tokens (`--text-*`, perfect fourth) live in `tokens.css`; one font family, Bricolage Grotesque (variable weight 200–800), as `--font-sans`
- Colors live in `global.css` via `data-color-mode` on `<html>`. Light is the base; dark overrides
- Color mode is 2-tier, matching my-portfolio: preference defaults to `system`, and the first toggle pins an explicit light or dark (`ColorModeToggle.vue`). The switch is a circular view-transition reveal from the click point. Style mode-dependent UI from `[data-color-mode]` in CSS, not from Vue state, so the server HTML is correct before hydration
- Aurora hues: `--aurora-green`, `--aurora-teal`, `--aurora-violet`, `--aurora-rose`; `--gradient-aurora` for bars and rails
- Small text on an aurora hue: `background: color-mix(in srgb, <hue> var(--chip-mix), #000); color: var(--chip-text)`. Never plain white on a hue: it fails contrast in dark mode
- Color mode handled by `@nuxtjs/color-mode` (configured in `nuxt.config.ts` with `dataValue: 'color-mode'`)
- All component styles in `<style scoped>`, no Tailwind, no CSS-in-JS
- `--color-accent` is violet (focus ring, selection box); `--color-accent-end` is green
- Shared classes in `global.css`: `.container`, `.section-title`, `.section-lede`, `.btn`, `.btn-primary`, `.btn-ghost`, `.sr-only`
- For mode-dependent scoped styles, write `[data-color-mode="dark"] .x` — never `:global([data-color-mode="dark"]) .x`. Vue compiles `:global(A) .x` to just `A`, so the rule hits `<html>` itself (this once set `opacity: 0` on the whole page)
- Use `:style` bindings, not static `style="--var: …"` attributes — `stylelint --fix` inserts blank lines into static inline custom properties

### Motion (no animation library)
- **Pin**: `position: sticky` child inside a tall track. No JavaScript.
- **Scrub, native**: CSS `animation-timeline: scroll()` / `view()` with `animation-range`. Always wrap in `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`; unsupported browsers (Firefox) get the static state.
- **Scrub, all browsers**: `useScrollProgress(el, 'track' | 'cover')` returns 0 → 1 (measured once per frame). Pass it to CSS as a custom property and compute visuals in CSS (`calc`, `clamp`, `scale`). Bind that `:style` to a child of the measured element, never to the element itself.
- **Reveal once**: `useReveal(el)` returns `{ isVisible, classes }`. Bind `classes` to the section root and mark children `data-reveal` (stagger with `--reveal-delay`). Reveal CSS lives in `global.css`. A section arms (hides its children) only if it starts below the viewport at mount, so server HTML and on-screen sections never fade out.
- **Number tweens**: VueUse `useTransition`, with `disabled` set from `usePreferredReducedMotion()`.
- Use motion sparingly: one orchestrated load sequence (hero), scroll-linked effects, and pointer-driven motion. Do not add a fade-up to every section.
- `prefers-reduced-motion: reduce` must leave every section in its final, readable state. Handle it in CSS where possible: a client-only value that differs from the server HTML is not patched on hydration.
- Server HTML (no JavaScript, before hydration) must show final content: full-opacity text and final numbers. Dim or reset only after mount.

## Patterns

### Adding a section
1. Create a new component in `app/components/`
2. Use `useReveal()` for a one-time reveal, or `useScrollProgress()` for a scroll-linked effect
3. Add the component inside the `sections` div in `index.vue`

### Pinned section
`ProcessSection.vue`: a track of `(steps + 1) × 100svh` holds a sticky stage. `useScrollProgress(track, 'track')` drives `--progress` (rail fill) and a computed `activeIndex` (active step and scene). Inactive step descriptions collapse with a `grid-template-rows: 0fr → 1fr` transition and stay in the DOM.

## Boundaries
- This app is standalone — no shared code or styles from other repos
- No Tailwind
- Avoid heavy images — use CSS gradients and shapes for visual blocks (keeps load fast and shows CSS skill)

## Claude Code Settings
Permissions and plugin config live in `.claude/settings.json` (tracked in git) so they apply on every machine. Claude Code defaults new session-granted permissions to `.claude/settings.local.json` — move non-sensitive ones into `settings.json` manually.

When suggesting a permission to add:
- **Non-sensitive** (e.g. `npm run:*`, `WebFetch(domain:...)`, MCP read tools): suggest adding to `settings.json`
- **Sensitive** (e.g. broad `Bash(**)`, destructive commands, `git push`, `rm`): suggest adding to `settings.local.json` only, and note that it won't be shared across machines

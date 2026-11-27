<div align="center">

# Showcase 03

**A scroll-storytelling page for "Aurora", a fictional design tool for teams.**

Pin, scrub, and reveal effects with no animation library. Native CSS scroll timelines and VueUse do all the motion. No image assets.

![Nuxt 4](https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt&logoColor=white)
![Vue 3](https://img.shields.io/badge/Vue-3-4FC08D?logo=vuedotjs&logoColor=white)
![VueUse](https://img.shields.io/badge/VueUse-15-41B883?logo=vuedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-blue)

</div>

---

## Overview

Showcase 03 is a portfolio piece. It shows product storytelling, motion design, and modern CSS technique. The visual language comes from the product itself. Aurora is a design tool, so the page uses canvas details: selection boxes, resize handles, live dimensions, and multiplayer cursors. The color story comes from the aurora borealis, on a polar-night blue in dark mode and a pale dawn in light mode.

## What it demonstrates

| Effect | Technique | Where |
|---|---|---|
| **Hero exit scrub.** The wordmark weight thins from 800 to 200 as you scroll. A live `W × H` tag reads the new size. | CSS `view-timeline` + variable font + VueUse `useElementSize` | `HeroSection.vue` |
| **Reading progress bar** | CSS `animation-timeline: scroll(root)`, 0 JavaScript | `ScrollProgress.vue` |
| **Word-by-word reveal**, scrubbed by scroll | `useScrollProgress` → one `--p` variable → per-word `clamp()` in CSS | `StatementSection.vue` |
| **Pinned stepper.** The stage holds still while scroll moves through 3 steps. | `position: sticky` + `useScrollProgress('track')` | `ProcessSection.vue` |
| **One-time reveals** | VueUse `useElementVisibility({ once: true })` + CSS transitions | `useReveal.ts` |
| **Count-up numbers** | VueUse `useTransition` | `NumbersSection.vue` |
| **Magnetic button** | Pointer events + CSS `translate` | `CtaSection.vue` |
| **Theme switch.** The new mode spreads in a circle from the button. The sun icon morphs into a moon. | View Transitions API + SVG mask | `ColorModeToggle.vue` |

### Browser support

- Pin, word reveal, stepper, reveals, and counters work in all modern browsers.
- The hero exit scrub and the progress bar use native scroll timelines. Browsers without them, such as Firefox today, show the static hero and no bar. The `@supports (animation-timeline: …)` guard handles this.

### Accessibility

- `prefers-reduced-motion: reduce` turns off all scrubs, reveals, ambient motion, and count-ups. Content shows in its final state.
- The pinned stepper keeps every step description in the DOM, so screen readers read all 3.
- Animated text has a screen-reader copy, and its visual copy is `aria-hidden`.
- All interactive elements have a visible keyboard focus ring.
- The page renders on the server. Content stays visible without JavaScript.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | [Nuxt 4](https://nuxt.com) + Vue 3 |
| Motion | Native CSS scroll-driven animations + [VueUse](https://vueuse.org) |
| Styling | Scoped CSS with design tokens. No Tailwind and no UI framework. |
| Font | Bricolage Grotesque (variable, 200–800) through `@nuxt/fonts` |
| Color mode | `@nuxtjs/color-mode`: follows the system until the user toggles |
| Shared navigation | `@immx2/portfolio-nav`, the top strip shared with the portfolio site |
| Language | TypeScript |
| Linting | ESLint (`@nuxt/eslint`) and Stylelint |
| Hosting | Vercel, with Analytics and Speed Insights |

## Design system

All files live in `app/assets/styles/`.

- **`tokens.css`** holds space, layout, radius, a perfect-fourth type scale, and motion tokens.
- **`global.css`** holds the colors, base styles, buttons, and reveal CSS.
- **Color modes.** `@nuxtjs/color-mode` sets `data-color-mode` on `<html>`. Light ("polar dawn") is the base. Dark ("polar night") overrides it.
- **Aurora hues.** `--aurora-green`, `--aurora-teal`, `--aurora-violet`, and `--aurora-rose`. Light mode uses darker values for contrast.
- **Radius by hierarchy.** `sm` for handles, `md` for buttons, `lg` for inner panels, and `xl` for top-level tiles.

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3003>.

### Scripts

| Command | Action |
|---|---|
| `npm run dev` | Start the dev server on port 3003 |
| `npm run build` | Create a production build |
| `npm run generate` | Create static output |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run lint:css` | Run Stylelint |
| `npm run lint:all` | Run ESLint and Stylelint |
| `npm run typecheck` | Run the TypeScript check |

## Project structure

```
app/
  app.vue                    App shell and portfolio nav
  pages/
    index.vue                Page order and head tags
  components/
    ColorModeToggle.vue      Light/dark toggle with circular view transition
    BackToTop.vue            Back-to-top button, shown after 400px of scroll
    ScrollProgress.vue       Page progress bar (CSS scroll timeline)
    HeroSection.vue          Wordmark in a selection box, aurora, exit scrub
    StatementSection.vue     Word-by-word scroll reveal
    ProcessSection.vue       Pinned 3-step stepper with CSS-drawn scenes
    FeaturesSection.vue      4 feature tiles with CSS-drawn visuals
    CollaborateSection.vue   Multiplayer board with live cursors
    NumbersSection.vue       Count-up sentence
    CtaSection.vue           Call to action, magnetic button, footer
  composables/
    useScrollProgress.ts     0 → 1 scroll progress ('track' or 'cover')
    useReveal.ts             One-time reveal classes
  assets/styles/
    tokens.css               Space, layout, radius, type, motion
    global.css               Colors, base, buttons, reveal
```

## License

[MIT](LICENSE)

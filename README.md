<div align="center">

# Showcase 03

**A scroll-driven marketing page for a fictional product, "Aurora".**

Motion tied to scroll position. All visual work done in CSS. No heavy images.

![Nuxt 4](https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt&logoColor=white)
![Vue 3](https://img.shields.io/badge/Vue-3-4FC08D?logo=vuedotjs&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?logo=greensock&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-blue)

</div>

---

## Overview

Showcase 03 is a portfolio piece. It shows marketing page design, motion craft, and CSS technique. The design system is built for this project. Gradients, shapes, and type do the visual work.

## What it demonstrates

- **Marketing page design.** The hero, feature sections, bento grid, stats, and call to action form one narrative.
- **Scroll-driven motion.** GSAP ScrollTrigger ties animations to scroll position, not to timers. Content reveals feel earned.
- **CSS craft.** Gradients, shapes, layers, and type carry the look. The page has no image assets.
- **Accessibility.** The page respects `prefers-reduced-motion: reduce`. Animations are skipped and CSS fallbacks apply.
- **Composable animation.** `useSectionAnimations()` gives each section a scoped GSAP context. The context reverts on unmount, so nothing leaks.

## Features

- **Hero section.** A full-viewport opening with entrance animations.
- **Feature sections.** Three sections reveal in a stagger as they enter the view: Design, Collaborate, and Performance. Each has its own gradient.
- **Bento grid.** Four feature cards in a 3-column CSS grid. The cards fade in on scroll.
- **Stats section.** Animated counters and visual indicators.
- **Pinned section.** A tall scroll container with several ScrollTrigger instances. They track progress and set an `activeIndex`. The index swaps the visible content through a Vue `TransitionGroup`.
- **Call to action.** A closing section with motion.
- **Color mode.** Light, dark, or system, with no flash on load.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | [Nuxt 4](https://nuxt.com) + Vue 3 |
| Animation | [GSAP](https://gsap.com) + ScrollTrigger |
| Styling | Scoped CSS with design tokens. No Tailwind and no UI framework. |
| Fonts | Inter and Instrument Serif through `@nuxt/fonts` |
| Color mode | `@nuxtjs/color-mode`: light, dark, or system |
| Utilities | [VueUse](https://vueuse.org) through `@vueuse/nuxt` |
| Shared navigation | `@immx2/portfolio-nav`, the top strip shared with the portfolio site |
| Language | TypeScript |
| Linting | ESLint (`@nuxt/eslint`) and Stylelint |
| Hosting | Vercel, with Analytics and Speed Insights |

## Design system

The design system is built for this project. All files live in `app/assets/styles/`.

- **Tokens.** `_tokens.css` holds spacing, radius, duration, easing, and the `--section-gap` rhythm.
- **Colors.** `_global.css` holds a 3-tier color mode (auto, light, and dark) set through `data-color-mode` on `<html>`. The accent is a gradient from `--color-accent` to `--color-accent-end`.
- **Type.** `--font-body` is Inter. `--font-display` is Instrument Serif.
- **Component styles.** Each component uses `<style scoped>`.
- **Images.** The page uses CSS gradients and shapes for visual blocks.

## Getting started

Install the dependencies and start the dev server:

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

## Architecture

### Animation

`useGsap.ts` registers GSAP and ScrollTrigger once. It also exports `useSectionAnimations(ref)`. That function returns a scoped GSAP context for one section. A section creates its animations inside `onMounted`. The context reverts when the component unmounts. Animated components sit inside `ClientOnly`, because GSAP needs the DOM.

### Adding a section

1. Create a component in `app/components/`.
2. Call `useSectionAnimations(sectionRef)` for the scoped GSAP lifecycle.
3. Create the animations inside the `add(() => { ... })` callback.
4. Add the component to the `sections` div in `index.vue`.

### Project structure

```
app/
  app.vue                  App shell and portfolio nav
  components/
    HeroSection.vue        Full-viewport hero with entrance animation
    FeatureSection.vue     Scroll-triggered feature reveal (props: badge, title, gradient)
    BentoSection.vue       Four-card bento grid with scroll-triggered reveal
    StatsSection.vue       Animated stats
    PinnedSection.vue      Tall pinned section with indexed state transitions
    CtaSection.vue         Closing call to action
  composables/
    useGsap.ts             GSAP registration and useSectionAnimations()
  pages/
    index.vue              Page and color mode pill
  assets/styles/
    main.css               Imports the two files below
    _tokens.css            Spacing, radius, duration, easing
    _global.css            Colors, fonts, base styles
```

## License

[MIT](LICENSE)

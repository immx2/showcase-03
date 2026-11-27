<script setup lang="ts">
// The size tag reads the wordmark's live box, like a design tool does.
// The scroll scrub below changes the font weight, so the numbers change
// as the user scrolls.
const markRef = useTemplateRef<HTMLElement>('mark')
const { width, height } = useElementSize(markRef, undefined, { box: 'border-box' })
const sizeLabel = computed(() => `${Math.round(width.value)} × ${Math.round(height.value)}`)
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <!-- Two layers: .aurora-scrub takes the scroll scrub, .aurora keeps
         the load fade. One element cannot run both animations. -->
    <div class="aurora-scrub" aria-hidden="true">
      <div class="aurora">
        <span class="stars" />
        <span class="curtain curtain-1" />
        <span class="curtain curtain-2" />
        <span class="curtain curtain-3" />
      </div>
    </div>

    <div class="hero-inner container">
      <div class="hero-scrub">
        <div class="selection">
          <h1 id="hero-title" ref="mark" class="wordmark">Aurora</h1>
          <span class="selection-frame" aria-hidden="true" />
          <span class="handle handle-tl" aria-hidden="true" />
          <span class="handle handle-tr" aria-hidden="true" />
          <span class="handle handle-bl" aria-hidden="true" />
          <span class="handle handle-br" aria-hidden="true" />
          <span v-if="width" class="size-tag" aria-hidden="true">{{ sizeLabel }}</span>
        </div>
      </div>

      <p class="tagline">
        The design tool where your team draws, prototypes and ships on one shared canvas.
      </p>

      <div class="actions">
        <a class="btn btn-primary" href="#start">Start designing for free</a>
        <a class="btn btn-ghost" href="#process">See how it works</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100svh;
  display: grid;
  place-items: center;
  padding-block: calc(var(--portfolio-nav-height, 28px) + var(--space-16)) var(--space-16);
  isolation: isolate;
}

.hero-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-8);
}

/* ─── Wordmark in a selection box ─────────────────── */
.selection {
  position: relative;
  display: inline-block;
  padding: 0.02em 0.06em;
  font-size: var(--text-display);
  animation: rise 1.1s var(--ease-out) both;
}

.wordmark {
  display: block;
  font-size: 1em;
  font-weight: 800;
  line-height: 0.92;
  letter-spacing: -0.055em;
}

.selection-frame {
  position: absolute;
  inset: 0;
  border: 1.5px solid var(--aurora-violet);
  animation: frame-draw 0.9s var(--ease-in-out) 0.55s both;
}

.handle {
  position: absolute;
  width: 11px;
  height: 11px;
  margin: -5.5px;
  border: 1.5px solid var(--aurora-violet);
  border-radius: 2px;
  background: var(--color-bg);
  animation: pop 0.4s var(--ease-out) both;
}

.handle-tl { top: 0; left: 0; animation-delay: 1.15s; }
.handle-tr { top: 0; right: 0; animation-delay: 1.2s; }
.handle-br { bottom: 0; right: 0; animation-delay: 1.25s; }
.handle-bl { bottom: 0; left: 0; animation-delay: 1.3s; }

.size-tag {
  position: absolute;
  top: calc(100% + 12px);
  left: 50%;
  translate: -50% 0;
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  background: color-mix(in srgb, var(--aurora-violet) var(--chip-mix), #000);
  color: var(--chip-text);
  font-size: var(--text-xs);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  animation: fade 0.5s var(--ease-out) 1.4s both;
}

.tagline {
  max-width: 34ch;
  margin-top: var(--space-8);
  font-size: clamp(var(--text-base), 2.2vw, var(--text-xl));
  line-height: 1.4;
  letter-spacing: -0.015em;
  color: var(--color-text-muted);
  text-wrap: balance;
  animation: rise 1s var(--ease-out) 0.25s both;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
  animation: rise 1s var(--ease-out) 0.4s both;
}

/* ─── Aurora: blurred gradient curtains ───────────── */
.aurora-scrub {
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}

.aurora {
  position: absolute;
  inset: 0;
  animation: fade 2.4s ease-out both;
}

.stars {
  position: absolute;
  inset: 0;
  opacity: var(--stars-opacity);
  background-image:
    radial-gradient(1.5px 1.5px at 8% 22%, #fff, transparent),
    radial-gradient(1px 1px at 18% 64%, #fff, transparent),
    radial-gradient(1.5px 1.5px at 27% 12%, #fff, transparent),
    radial-gradient(1px 1px at 39% 82%, #fff, transparent),
    radial-gradient(1px 1px at 52% 8%, #fff, transparent),
    radial-gradient(1.5px 1.5px at 63% 71%, #fff, transparent),
    radial-gradient(1px 1px at 74% 19%, #fff, transparent),
    radial-gradient(1px 1px at 83% 58%, #fff, transparent),
    radial-gradient(1.5px 1.5px at 91% 33%, #fff, transparent),
    radial-gradient(1px 1px at 96% 88%, #fff, transparent);
}

.curtain {
  position: absolute;
  top: -15%;
  width: clamp(180px, 26vw, 420px);
  height: 95%;
  border-radius: 50%;
  opacity: var(--aurora-opacity);
  mix-blend-mode: var(--aurora-blend);
  filter: blur(56px);
  transform-origin: top center;
}

.curtain-1 {
  left: 12%;
  background: linear-gradient(180deg, transparent 5%, var(--aurora-green) 45%, var(--aurora-teal) 70%, transparent);
  rotate: 18deg;
  animation: sway-1 19s ease-in-out infinite alternate;
}

.curtain-2 {
  left: 40%;
  width: clamp(220px, 32vw, 520px);
  background: linear-gradient(180deg, transparent, var(--aurora-teal) 35%, var(--aurora-green) 60%, transparent 90%);
  rotate: -8deg;
  animation: sway-2 23s ease-in-out infinite alternate;
}

.curtain-3 {
  right: 8%;
  background: linear-gradient(180deg, transparent 10%, var(--aurora-violet) 45%, var(--aurora-rose) 75%, transparent);
  rotate: -22deg;
  animation: sway-3 27s ease-in-out infinite alternate;
}

/* Fade the hero's lower edge into the page */
.hero::after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  z-index: -1;
  height: 30%;
  background: linear-gradient(to bottom, transparent, var(--color-bg));
  pointer-events: none;
}

/* ─── Load sequence: one orchestrated moment ──────── */
@keyframes rise {
  from { opacity: 0; translate: 0 32px; }
}

@keyframes fade {
  from { opacity: 0; }
}

@keyframes pop {
  from { scale: 0; }
}

@keyframes frame-draw {
  from { clip-path: inset(0 100% 100% 0); }
  to { clip-path: inset(0); }
}

@keyframes sway-1 {
  to { rotate: 8deg; scale: 1.1 0.92; translate: 6vw 0; }
}

@keyframes sway-2 {
  to { rotate: 4deg; scale: 0.9 1.08; translate: -4vw 2vh; }
}

@keyframes sway-3 {
  to { rotate: -12deg; scale: 1.15 1; translate: -8vw 0; }
}

/* ─── Scroll scrub: hero exit (native CSS) ────────────
   A view timeline on the hero drives three animations as the hero
   leaves the viewport. The wordmark thins from 800 to 200, the block
   lifts and fades, and the aurora rises. Browsers without scroll
   timelines show the static hero. */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .hero {
      view-timeline: --hero block;
    }

    .wordmark {
      animation: wordmark-thin linear both;
      animation-timeline: --hero;
      animation-range: exit 0% exit 70%;
    }

    .hero-scrub {
      animation: hero-lift linear both;
      animation-timeline: --hero;
      animation-range: exit 0% exit 100%;
    }

    .aurora-scrub {
      animation: aurora-rise linear both;
      animation-timeline: --hero;
      animation-range: exit 0% exit 100%;
    }
  }
}

@keyframes wordmark-thin {
  to { font-weight: 200; letter-spacing: -0.02em; }
}

@keyframes hero-lift {
  55% { opacity: 1; }
  100% { opacity: 0; translate: 0 -14vh; scale: 0.92; }
}

@keyframes aurora-rise {
  to { translate: 0 -25%; opacity: 0.2; }
}

@media (width <= 640px) {
  .actions {
    flex-direction: column;
    align-self: stretch;
  }
}
</style>

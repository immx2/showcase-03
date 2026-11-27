<script setup lang="ts">
const sectionRef = useTemplateRef<HTMLElement>('section')
const { classes } = useReveal(sectionRef)

const tokens = ['green', 'teal', 'violet', 'rose'] as const
</script>

<template>
  <section ref="section" class="features container" :class="classes" aria-labelledby="features-title">
    <header class="features-header" data-reveal>
      <h2 id="features-title" class="section-title">Everything your team works with, in one file</h2>
      <p class="section-lede">Canvas, components, history and tokens share one source. A change in one place shows up everywhere it is used.</p>
    </header>

    <div class="tiles">
      <article class="tile tile-canvas" data-reveal :style="{ '--reveal-delay': '80ms' }">
        <div class="tile-copy">
          <h3 class="tile-title">Infinite canvas</h3>
          <p class="tile-desc">Zoom from a whole product flow down to one pixel. The canvas grows as the work grows.</p>
        </div>
        <div class="visual-canvas" aria-hidden="true">
          <span class="mini-frame f1" /><span class="mini-frame f2" /><span class="mini-frame f3" />
          <span class="zoom-tag">12%</span>
        </div>
      </article>

      <article class="tile tile-components" data-reveal :style="{ '--reveal-delay': '160ms' }">
        <div class="tile-copy">
          <h3 class="tile-title">Shared components</h3>
          <p class="tile-desc">Edit the main component once. Every copy in every file updates.</p>
        </div>
        <div class="visual-components" aria-hidden="true">
          <span class="comp main">◆ Button</span>
          <span class="comp">Button</span>
          <span class="comp">Button</span>
        </div>
      </article>

      <article class="tile tile-history" data-reveal :style="{ '--reveal-delay': '240ms' }">
        <div class="tile-copy">
          <h3 class="tile-title">Version history</h3>
          <p class="tile-desc">Every save is a version. Compare two versions or restore one in a click.</p>
        </div>
        <ol class="visual-history" aria-hidden="true">
          <li>Final review</li>
          <li class="current">Updated pricing cards</li>
          <li>New onboarding flow</li>
        </ol>
      </article>

      <article class="tile tile-tokens" data-reveal :style="{ '--reveal-delay': '320ms' }">
        <div class="tile-copy">
          <h3 class="tile-title">Design tokens</h3>
          <p class="tile-desc">Store color, type and spacing as named values. Export them to CSS, iOS and Android.</p>
        </div>
        <ul class="visual-tokens" aria-hidden="true">
          <li v-for="t in tokens" :key="t">
            <span class="swatch" :style="{ background: `var(--aurora-${t})` }" />
            <span class="token-name">aurora-{{ t }}</span>
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>

<style scoped>
.features-header {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  align-items: end;
  gap: var(--space-8) var(--space-16);
  margin-bottom: var(--space-16);
}

.tiles {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: var(--space-4);
}

.tile {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-8);
  min-height: 340px;
  padding: var(--space-8);
  border-radius: var(--radius-xl);
  background: var(--color-surface);
  box-shadow: inset 0 0 0 1px var(--color-border-subtle);
  overflow: hidden;
}

.tile-canvas { grid-column: span 4; }
.tile-components { grid-column: span 2; }
.tile-history { grid-column: span 3; }
.tile-tokens { grid-column: span 3; }

.tile-copy {
  position: relative;
  z-index: 1;
  max-width: 36ch;
}

.tile-title {
  font-size: var(--text-xl);
  font-weight: 650;
  letter-spacing: -0.025em;
  line-height: 1.15;
  margin-bottom: var(--space-2);
}

.tile-desc {
  color: var(--color-text-muted);
}

/* ─── Canvas: a zoomed-out board ──────────────────── */
.tile-canvas {
  background-image: radial-gradient(circle, var(--color-border) 1px, transparent 1.5px);
  background-size: 18px 18px;
  background-color: var(--color-surface);
}

.visual-canvas {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.mini-frame {
  position: absolute;
  border-radius: var(--radius-sm);
  background: var(--color-bg);
  box-shadow: 0 0 0 1px var(--color-border);
}

.mini-frame::after {
  content: '';
  position: absolute;
  inset: 10% 10% auto;
  height: 38%;
  border-radius: 3px;
  background: linear-gradient(160deg, var(--aurora-green), var(--aurora-teal));
  opacity: 0.75;
}

.f1 { right: 30%; bottom: 14%; width: 10%; aspect-ratio: 9 / 16; }
.f2 { right: 17%; bottom: 24%; width: 10%; aspect-ratio: 9 / 16; }
.f3 { right: 6%; bottom: 10%; width: 8%; aspect-ratio: 9 / 16; }
.f3::after { background: linear-gradient(160deg, var(--aurora-violet), var(--aurora-rose)); }

.zoom-tag {
  position: absolute;
  top: var(--space-6);
  right: var(--space-6);
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  background: var(--color-surface-2);
  font-size: var(--text-xs);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--color-text-muted);
}

/* ─── Components: one main, linked copies ─────────── */
.visual-components {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.comp {
  display: flex;
  align-items: center;
  height: 40px;
  padding-inline: var(--space-4);
  border-radius: var(--radius-md);
  border: 1px dashed var(--aurora-violet);
  color: var(--aurora-violet);
  font-size: var(--text-sm);
  font-weight: 600;
}

.comp.main {
  border-style: solid;
  background: color-mix(in srgb, var(--aurora-violet) 12%, transparent);
}

/* ─── History: a timeline ─────────────────────────── */
.visual-history {
  list-style: none;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding-left: var(--space-6);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.visual-history::before {
  content: '';
  position: absolute;
  top: 8px;
  bottom: 8px;
  left: 5px;
  width: 1.5px;
  background: var(--color-border);
}

.visual-history li {
  position: relative;
}

.visual-history li::before {
  content: '';
  position: absolute;
  top: 50%;
  left: calc(-1 * var(--space-6));
  width: 11px;
  height: 11px;
  margin-top: -5.5px;
  border-radius: 50%;
  border: 1.5px solid var(--color-border);
  background: var(--color-surface);
}

.visual-history li.current {
  color: var(--color-text);
  font-weight: 600;
}

.visual-history li.current::before {
  border-color: var(--aurora-green);
  background: var(--aurora-green);
}

/* ─── Tokens: named swatches ──────────────────────── */
.visual-tokens {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-3);
}

.visual-tokens li {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-size: var(--text-sm);
}

.swatch {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

.token-name {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

@media (width <= 900px) {
  .features-header {
    grid-template-columns: 1fr;
  }

  .tile-canvas,
  .tile-components,
  .tile-history,
  .tile-tokens {
    grid-column: 1 / -1;
  }

  .tile {
    min-height: 280px;
  }

  .zoom-tag {
    display: none;
  }
}
</style>

<script setup lang="ts">
// Pin + scrub without a library:
// - Pin: the stage is `position: sticky` inside a tall track (CSS only).
// - Scrub: useScrollProgress gives 0 → 1 through the track. CSS reads it
//   as --progress for the rail, and Vue reads it for the active step.
const steps = [
  {
    title: 'Design',
    description: 'Draw on an infinite canvas. Frames, auto layout and shared components keep every screen consistent.',
  },
  {
    title: 'Prototype',
    description: 'Link frames and add transitions. Open the prototype on any device to test the real flow.',
  },
  {
    title: 'Ship',
    description: 'Developers inspect any layer and copy production code and design tokens from the same file.',
  },
] as const

const trackRef = useTemplateRef<HTMLElement>('track')
const progress = useScrollProgress(trackRef, 'track')
const activeIndex = computed(() => Math.min(steps.length - 1, Math.floor(progress.value * steps.length)))
</script>

<template>
  <section id="process" class="process" aria-labelledby="process-title">
    <div ref="track" class="process-track" :style="{ '--steps': steps.length }">
      <!-- --progress goes on the stage: the measured track must not change on scroll -->
      <div class="process-stage container" :style="{ '--progress': progress }">
        <div class="process-copy">
          <h2 id="process-title" class="section-title">From first sketch to shipped code</h2>

          <ol class="steps">
            <li
              v-for="(step, i) in steps"
              :key="step.title"
              class="step"
              :class="{ 'is-active': i === activeIndex, 'is-done': i < activeIndex }"
              :aria-current="i === activeIndex ? 'step' : undefined"
            >
              <span class="step-num" aria-hidden="true">{{ i + 1 }}</span>
              <div class="step-body">
                <h3 class="step-title">{{ step.title }}</h3>
                <div class="step-desc-wrap">
                  <p class="step-desc">{{ step.description }}</p>
                </div>
              </div>
            </li>
          </ol>
        </div>

        <div class="process-visual" aria-hidden="true">
          <div class="rail"><span class="rail-fill" /></div>

          <!-- 1. Design: a frame on the canvas, one layer selected -->
          <div class="scene scene-design" :class="{ 'is-active': activeIndex === 0 }">
            <div class="frame">
              <span class="frame-label">Home</span>
              <div class="mock-nav"><i /><i /><i /></div>
              <div class="mock-image">
                <span class="sel-handle sel-tl" /><span class="sel-handle sel-tr" />
                <span class="sel-handle sel-bl" /><span class="sel-handle sel-br" />
              </div>
              <div class="mock-lines"><i /><i /><i /></div>
              <div class="mock-button" />
            </div>
            <svg class="cursor cursor-design" viewBox="0 0 16 20"><path d="M1 1l13 8-6 1.5L5 17z" /></svg>
          </div>

          <!-- 2. Prototype: two screens linked by an interaction -->
          <div class="scene scene-prototype" :class="{ 'is-active': activeIndex === 1 }">
            <div class="phone">
              <div class="mock-image small" />
              <div class="mock-lines"><i /><i /></div>
              <div class="mock-button hot" />
            </div>
            <svg class="link" viewBox="0 0 120 80" fill="none">
              <path d="M4 64 C 40 64, 60 12, 112 14" />
              <circle cx="4" cy="64" r="4" />
            </svg>
            <div class="phone">
              <div class="mock-nav"><i /><i /></div>
              <div class="mock-card" />
              <div class="mock-card" />
            </div>
          </div>

          <!-- 3. Ship: code a developer copies from the file -->
          <div class="scene scene-ship" :class="{ 'is-active': activeIndex === 2 }">
            <div class="code">
              <div class="code-bar"><i class="dot" /><i class="dot" /><i class="dot" /><span>Button.vue</span></div>
              <pre><code><span class="t-tag">&lt;button</span> <span class="t-attr">class</span>=<span class="t-str">"btn-primary"</span><span class="t-tag">&gt;</span>
  Get started
<span class="t-tag">&lt;/button&gt;</span>

<span class="t-attr">.btn-primary</span> {
  <span class="t-prop">background</span>: <span class="t-str">var(--color-accent)</span>;
  <span class="t-prop">border-radius</span>: <span class="t-str">var(--radius-md)</span>;
}</code></pre>
              <span class="copied">Copied</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ─── Pin ─────────────────────────────────────────── */
.process-track {
  /* One viewport of scroll per step, plus the viewport the stage fills */
  height: calc((var(--steps) + 1) * 100svh);
}

.process-stage {
  position: sticky;
  top: 0;
  height: 100svh;
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  align-items: center;
  gap: clamp(var(--space-8), 6vw, var(--space-24));
}

/* ─── Steps ───────────────────────────────────────── */
.steps {
  list-style: none;
  margin-top: var(--space-12);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.step {
  display: grid;
  grid-template-columns: 2.25rem 1fr;
  gap: var(--space-4);
  padding-block: var(--space-4);
  color: var(--color-text-muted);
  transition: color var(--duration-slow) var(--ease-out);
}

.step.is-active,
.step.is-done {
  color: var(--color-text);
}

.step-num {
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border: 1.5px solid var(--color-border);
  border-radius: 50%;
  font-size: var(--text-sm);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  transition:
    background-color var(--duration-slow) var(--ease-out),
    border-color var(--duration-slow) var(--ease-out),
    color var(--duration-slow) var(--ease-out);
}

.step.is-active .step-num {
  background: var(--color-text);
  border-color: var(--color-text);
  color: var(--color-bg);
}

.step.is-done .step-num {
  border-color: var(--aurora-green);
  color: var(--aurora-green);
}

.step-title {
  font-size: var(--text-xl);
  font-weight: 650;
  line-height: 2.25rem;
  letter-spacing: -0.025em;
}

/* Collapse inactive descriptions with a 0fr → 1fr grid row.
   The text stays in the DOM, so screen readers read every step. */
.step-desc-wrap {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--duration-slow) var(--ease-out);
}

.step.is-active .step-desc-wrap {
  grid-template-rows: 1fr;
}

.step-desc {
  overflow: hidden;
  max-width: 40ch;
  color: var(--color-text-muted);
}

.step.is-active .step-desc {
  padding-top: var(--space-2);
}

/* ─── Visual stage ────────────────────────────────── */
.process-visual {
  position: relative;
  aspect-ratio: 5 / 4;
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-xl);
  background-color: var(--color-surface);
  background-image: radial-gradient(circle, var(--color-border) 1px, transparent 1.5px);
  background-size: 22px 22px;
  overflow: hidden;
}

.rail {
  position: absolute;
  inset: 0 0 auto;
  height: 3px;
  background: var(--color-border-subtle);
  z-index: 2;
}

.rail-fill {
  display: block;
  height: 100%;
  background: var(--gradient-aurora);
  transform-origin: left center;
  scale: var(--progress) 1;
}

.scene {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  opacity: 0;
  scale: 0.96;
  translate: 0 12px;
  transition:
    opacity var(--duration-slow) var(--ease-out),
    scale var(--duration-slow) var(--ease-out),
    translate var(--duration-slow) var(--ease-out);
}

.scene.is-active {
  opacity: 1;
  scale: 1;
  translate: 0 0;
}

/* Shared mock UI pieces */
.mock-nav {
  display: flex;
  gap: 6px;
}

.mock-nav i,
.mock-lines i {
  display: block;
  height: 6px;
  border-radius: 3px;
  background: var(--color-surface-2);
}

.mock-nav i { width: 28px; }
.mock-nav i:first-child { width: 44px; background: var(--color-text); opacity: 0.8; }

.mock-lines {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.mock-lines i:nth-child(1) { width: 90%; }
.mock-lines i:nth-child(2) { width: 75%; }
.mock-lines i:nth-child(3) { width: 55%; }

.mock-image {
  position: relative;
  height: 42%;
  border-radius: var(--radius-md);
  background: linear-gradient(160deg, var(--aurora-teal), var(--aurora-violet));
  opacity: 0.85;
}

.mock-button {
  width: 38%;
  height: 22px;
  border-radius: 6px;
  background: var(--color-text);
}

/* Scene 1: design */
.frame {
  position: relative;
  width: 58%;
  height: 72%;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  border-radius: var(--radius-sm);
  background: var(--color-bg);
  box-shadow: 0 0 0 1px var(--color-border);
}

.frame-label {
  position: absolute;
  bottom: calc(100% + 6px);
  left: 0;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.mock-image {
  outline: 1.5px solid var(--aurora-violet);
  outline-offset: 3px;
}

.sel-handle {
  position: absolute;
  width: 8px;
  height: 8px;
  margin: -7px;
  border: 1.5px solid var(--aurora-violet);
  background: var(--color-bg);
  border-radius: 1px;
}

.sel-tl { top: 0; left: 0; }
.sel-tr { top: 0; right: 0; }
.sel-bl { bottom: 0; left: 0; }
.sel-br { bottom: 0; right: 0; }

.cursor {
  position: absolute;
  width: 18px;
  fill: var(--color-text);
  stroke: var(--color-bg);
  stroke-width: 1.2;
}

.cursor-design {
  right: 24%;
  bottom: 30%;
  transition: translate 1.2s var(--ease-out) 0.2s;
}

.scene-design:not(.is-active) .cursor-design {
  translate: 30px 30px;
}

/* Scene 2: prototype */
.scene-prototype {
  /* Size the phones from the stage height, so they fit a short stage too */
  grid-template-rows: 76%;
  grid-template-columns: auto 22% auto;
  gap: var(--space-2);
  place-content: center;
}

.phone {
  height: 100%;
  aspect-ratio: 9 / 17;
  padding: 12px 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-radius: 18px;
  background: var(--color-bg);
  box-shadow: 0 0 0 1px var(--color-border);
}

.mock-image.small {
  height: 34%;
  outline: none;
}

.mock-button.hot {
  width: 70%;
  margin-top: auto;
  background: var(--aurora-violet);
}

.mock-card {
  height: 26%;
  border-radius: var(--radius-md);
  background: var(--color-surface-2);
}

.link {
  width: 100%;
  overflow: visible;
}

.link path {
  stroke: var(--aurora-violet);
  stroke-width: 2;
  stroke-dasharray: 160;
  stroke-dashoffset: 160;
  transition: stroke-dashoffset 1s var(--ease-in-out) 0.25s;
}

.link circle {
  fill: var(--aurora-violet);
}

.scene-prototype.is-active .link path {
  stroke-dashoffset: 0;
}

/* Scene 3: ship */
.code {
  position: relative;
  width: 78%;
  border-radius: var(--radius-lg);
  background: #0a1120;
  color: #c9d4e3;
  box-shadow: 0 0 0 1px var(--color-border);
  overflow: hidden;
}

.code-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 14px;
  border-bottom: 1px solid #1d2a40;
  font-size: var(--text-xs);
  color: #8695ab;
}

.code-bar .dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #26334d;
}

.code-bar span {
  margin-left: var(--space-2);
}

.code pre {
  padding: 16px 18px;
  font-family: var(--font-mono);
  font-size: clamp(0.66rem, 1vw, 0.8rem);
  line-height: 1.7;
  overflow: hidden;
}

.t-tag { color: #f17bb8; }
.t-attr { color: #9a7bff; }
.t-str { color: #4fe3a0; }
.t-prop { color: #3cc8d8; }

.copied {
  position: absolute;
  top: 8px;
  right: 10px;
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  background: #4fe3a0;
  color: #0a1120;
  font-size: var(--text-xs);
  font-weight: 600;
  opacity: 0;
  transition: opacity var(--duration-base) 0.9s;
}

.scene-ship.is-active .copied {
  opacity: 1;
}

/* ─── Small screens: visual on top, steps below ───── */
@media (width <= 860px) {
  .process-stage {
    grid-template-columns: 1fr;
    align-content: center;
    gap: var(--space-6);
    padding-top: calc(var(--portfolio-nav-height, 28px) + var(--space-6));
  }

  .process-visual {
    order: -1;
    aspect-ratio: 4 / 3;
    max-height: 32svh;
    width: 100%;
  }

  .code {
    width: 86%;
  }

  .code-bar {
    padding: 6px 10px;
  }

  .code pre {
    padding: 8px 12px;
    font-size: 0.6rem;
    line-height: 1.5;
  }

  .steps {
    margin-top: var(--space-4);
    gap: 0;
  }

  .step {
    padding-block: var(--space-2);
  }

  .step-title {
    font-size: var(--text-lg);
  }
}

/* Short phones: shrink the stage so the pinned content fits under the nav */
@media (width <= 860px) and (height <= 720px) {
  .process-stage {
    gap: var(--space-3);
  }

  .process-visual {
    max-height: 24svh;
  }

  .process-copy .section-title {
    font-size: var(--text-xl);
  }

  .steps {
    margin-top: var(--space-2);
  }

  .step {
    padding-block: var(--space-1);
  }

  .step-desc {
    font-size: var(--text-sm);
  }
}
</style>

<script setup lang="ts">
const sectionRef = useTemplateRef<HTMLElement>('section')
const btnRef = useTemplateRef<HTMLElement>('btn')
const { classes } = useReveal(sectionRef)

// Magnetic button: pulls toward the pointer inside a 120px radius.
// Motion that answers the user's own pointer, so it stays on hover only.
const pull = reactive({ x: 0, y: 0 })
const MAX_DIST = 120
const STRENGTH = 12

function onMove(e: PointerEvent) {
  if (!btnRef.value || e.pointerType !== 'mouse') return
  const rect = btnRef.value.getBoundingClientRect()
  const dx = e.clientX - (rect.left + rect.width / 2)
  const dy = e.clientY - (rect.top + rect.height / 2)
  const dist = Math.hypot(dx, dy) || 1
  const force = Math.max(0, 1 - dist / MAX_DIST) * STRENGTH
  pull.x = (dx / dist) * force
  pull.y = (dy / dist) * force
}

function onLeave() {
  pull.x = 0
  pull.y = 0
}

// Aurora is fictional, so the closing button returns to the top of the page
const reducedMotion = usePreferredReducedMotion()

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: reducedMotion.value === 'reduce' ? 'auto' : 'smooth' })
}
</script>

<template>
  <section id="start" ref="section" class="cta" :class="classes" aria-labelledby="cta-title">
    <div class="cta-glow" aria-hidden="true" />

    <div class="cta-inner container">
      <h2 id="cta-title" class="cta-title" data-reveal>Your next project starts on a blank canvas</h2>
      <p class="cta-desc" data-reveal :style="{ '--reveal-delay': '120ms' }">Free for 3 projects. Invite your whole team. No credit card needed.</p>
      <div class="cta-action" data-reveal :style="{ '--reveal-delay': '220ms' }" @pointermove="onMove" @pointerleave="onLeave">
        <button
          ref="btn"
          type="button"
          class="btn btn-primary cta-btn"
          :style="{ translate: `${pull.x}px ${pull.y}px` }"
          @click="scrollToTop"
        >
          Start designing for free
        </button>
      </div>
    </div>

    <footer class="site-footer container">
      <p>Aurora is a fictional product, designed and built as a portfolio piece.</p>
      <p>Built with Nuxt 4, VueUse and native CSS scroll-driven animation.</p>
    </footer>
  </section>
</template>

<style scoped>
.cta {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding-top: var(--space-16);
}

.cta-glow {
  position: absolute;
  inset: auto -10% 0;
  z-index: -1;
  height: 90%;
  background: radial-gradient(50% 60% at 30% 100%, var(--aurora-green), transparent 70%),
    radial-gradient(45% 55% at 70% 100%, var(--aurora-violet), transparent 70%);
  opacity: calc(var(--aurora-opacity) * 0.8);
  filter: blur(40px);
  mix-blend-mode: var(--aurora-blend);
}

.cta-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-6);
  padding-bottom: var(--space-32);
}

.cta-title {
  max-width: 16ch;
  font-size: var(--text-4xl);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.045em;
  text-wrap: balance;
}

.cta-desc {
  font-size: var(--text-lg);
  color: var(--color-text-muted);
}

/* Larger hit area than the button, so the pull starts before contact */
.cta-action {
  padding: var(--space-8);
  margin-top: calc(-1 * var(--space-4));
}

.cta-btn {
  height: 56px;
  padding-inline: var(--space-8);
  font-size: var(--text-lg);
  transition:
    background-color var(--duration-base) var(--ease-out),
    translate var(--duration-slow) var(--ease-out);
}

.site-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-2) var(--space-8);
  padding-block: var(--space-8);

  /* Keep the right-hand line clear of the fixed BackToTop button (44px) */
  padding-right: calc(var(--gutter) + 44px + var(--space-4));
  border-top: 1px solid color-mix(in srgb, var(--color-border) 60%, transparent);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}
</style>

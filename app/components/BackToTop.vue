<script setup lang="ts">
// Matches my-portfolio's AppBackToTop: shows after 400px of scroll and
// smooth-scrolls to the top. This page scrolls the window, not a container.
const { y } = useWindowScroll()
const reducedMotion = usePreferredReducedMotion()
const visible = computed(() => y.value > 400)

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: reducedMotion.value === 'reduce' ? 'auto' : 'smooth' })
}
</script>

<template>
  <Transition name="back-to-top">
    <button
      v-if="visible"
      class="back-to-top"
      type="button"
      aria-label="Back to top"
      title="Back to top"
      @click="scrollToTop"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    </button>
  </Transition>
</template>

<style scoped>
/* Same glass treatment as ColorModeToggle, so the two read as a set */
.back-to-top {
  position: fixed;
  right: var(--gutter);
  bottom: var(--space-8);
  z-index: 100;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid color-mix(in srgb, var(--color-border) 80%, transparent);
  border-radius: 50%;
  background: color-mix(in srgb, var(--color-bg) 65%, transparent);
  backdrop-filter: blur(14px) saturate(1.4);
  color: var(--color-text);
  transition:
    border-color var(--duration-base) var(--ease-out),
    translate var(--duration-base) var(--ease-out),
    scale var(--duration-base) var(--ease-out);
}

.back-to-top:hover {
  border-color: var(--color-text-muted);
  translate: 0 -2px;
}

.back-to-top:active {
  scale: 0.92;
}

.back-to-top:focus-visible {
  border-radius: 50%;
}

.back-to-top-enter-active,
.back-to-top-leave-active {
  transition:
    opacity var(--duration-slow) var(--ease-out),
    translate var(--duration-slow) var(--ease-out);
}

.back-to-top-enter-from,
.back-to-top-leave-to {
  opacity: 0;
  translate: 0 12px;
}

@media (width <= 480px) {
  .back-to-top {
    bottom: var(--space-5);
  }
}
</style>

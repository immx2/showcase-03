<template>
  <div class="scroll-progress" aria-hidden="true" />
</template>

<style scoped>
/* Native CSS scrub: the bar's scale follows the root scroll position.
   No JavaScript runs. Browsers without scroll timelines skip the bar. */
.scroll-progress {
  display: none;
}

@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .scroll-progress {
      display: block;
      position: fixed;
      inset: var(--portfolio-nav-height, 28px) 0 auto;
      z-index: 99;
      height: 2px;
      background: var(--gradient-aurora);
      transform-origin: left center;
      animation: progress-grow linear both;
      animation-timeline: scroll(root);
    }
  }
}

@keyframes progress-grow {
  from { scale: 0 1; }
  to { scale: 1 1; }
}
</style>

<script setup lang="ts">
// Word-by-word scrub in every browser: one progress value from VueUse,
// passed to CSS as --p. Each word computes its own opacity from --p and
// its index, so no per-word JavaScript runs on scroll.
const text = 'Aurora puts design, prototypes and production code in one file. Your team stops passing versions around and starts shipping the work.'
const words = text.split(' ')

const blockRef = useTemplateRef<HTMLElement>('block')
const progress = useScrollProgress(blockRef, 'cover')
const isMounted = useMounted()

// Map the visible band (20%–65% of the cover range) to 0 → 1, so the
// sentence completes while it sits in the middle of the screen.
// Before mount (server HTML, no JavaScript, hydration) the text is fully
// readable: --p is 1, and the server and client agree on it. Reduced
// motion is handled in CSS, so it needs no client-only value.
const p = computed(() => {
  if (!isMounted.value) return 1
  return Math.min(1, Math.max(0, (progress.value - 0.2) / 0.45))
})
</script>

<template>
  <section class="statement container" aria-label="What Aurora is">
    <p ref="block" class="statement-text">
      <span class="sr-only">{{ text }}</span>
      <!-- --p goes on this child: the measured <p> must not change on scroll -->
      <span aria-hidden="true" :style="{ '--p': p, '--n': words.length }">
        <template v-for="(word, i) in words" :key="i">
          <span class="word" :style="{ '--i': i }">{{ word }}</span>{{ ' ' }}
        </template>
      </span>
    </p>
  </section>
</template>

<style scoped>
.statement-text {
  max-width: 22ch;
  font-size: var(--text-4xl);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.035em;
  text-wrap: pretty;
}

/* Each word fades from 0.16 to 1 across its own slice of --p.
   clamp() keeps the value in range without JavaScript. */
.word {
  opacity: clamp(0.16, calc(var(--p) * (var(--n) + 2) - var(--i)), 1);
}

@media (prefers-reduced-motion: reduce) {
  .word {
    opacity: 1;
  }
}
</style>

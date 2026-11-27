<script setup lang="ts">
// Count-up numbers with VueUse useTransition.
// - Server HTML, no JavaScript, and a section already on screen at load:
//   the final numbers show (the section is not "armed").
// - Armed and off screen: the numbers snap to 0 with no animation
//   (disabled), so nothing counts down out of sight.
// - Armed and visible: they count up from 0.
// - Reduced motion: the final numbers always show.
const sectionRef = useTemplateRef<HTMLElement>('section')
const { isArmed, isVisible, classes } = useReveal(sectionRef, '0px 0px -30% 0px')
const reducedMotion = usePreferredReducedMotion()
const skipMotion = computed(() => reducedMotion.value === 'reduce')
const showFinal = computed(() => skipMotion.value || !isArmed.value || isVisible.value)
const snap = computed(() => skipMotion.value || !showFinal.value)

const DESIGNERS = 10_000
const PROJECTS = 52_000

const designers = useTransition(() => (showFinal.value ? DESIGNERS : 0), {
  duration: 1800,
  easing: [0.16, 1, 0.3, 1],
  disabled: snap,
})
const projects = useTransition(() => (showFinal.value ? PROJECTS : 0), {
  duration: 2200,
  delay: 150,
  easing: [0.16, 1, 0.3, 1],
  disabled: snap,
})

const format = (n: number) => Math.round(n).toLocaleString('en-US')
</script>

<template>
  <section ref="section" class="numbers container" :class="classes" aria-label="Aurora in numbers">
    <p class="sr-only">{{ format(DESIGNERS) }} designers have shipped {{ format(PROJECTS) }} projects with Aurora.</p>
    <p class="numbers-text" aria-hidden="true" data-reveal>
      <span class="num">{{ format(designers) }}</span> designers have shipped
      <span class="num">{{ format(projects) }}</span> projects with Aurora.
    </p>
  </section>
</template>

<style scoped>
.numbers-text {
  max-width: 20ch;
  font-size: var(--text-4xl);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.035em;
  color: var(--color-text-muted);
}

.num {
  /* Fixed digit widths stop the line from jumping while counting */
  font-variant-numeric: tabular-nums;
  color: var(--color-text);
  font-weight: 750;
}
</style>

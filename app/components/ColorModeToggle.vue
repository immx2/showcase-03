<script setup lang="ts">
// Two-tier color mode, matching my-portfolio: preference defaults to
// 'system', and the first toggle pins an explicit light or dark.
const colorMode = useColorMode()

let activeReveal: ViewTransition | null = null

function toggle(event: MouseEvent) {
  // Ignore clicks mid-reveal so a fast double click cannot collapse into one toggle
  if (activeReveal) return

  const apply = () => {
    colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reduceMotion) return apply()

  // Circular reveal from the click point. Keyboard activation (detail === 0)
  // has no pointer position, so it uses the button's center.
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  const fromKeyboard = event.detail === 0
  const x = fromKeyboard ? rect.left + rect.width / 2 : event.clientX
  const y = fromKeyboard ? rect.top + rect.height / 2 : event.clientY
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

  const root = document.documentElement
  root.style.setProperty('--reveal-x', `${x}px`)
  root.style.setProperty('--reveal-y', `${y}px`)
  root.style.setProperty('--reveal-radius', `${radius}px`)
  root.classList.add('theme-reveal')

  activeReveal = document.startViewTransition(async () => {
    apply()
    // color-mode sets the html attribute in a watcher: flush it before the snapshot
    await nextTick()
  })
  activeReveal.finished.finally(() => {
    root.classList.remove('theme-reveal')
    root.style.removeProperty('--reveal-x')
    root.style.removeProperty('--reveal-y')
    root.style.removeProperty('--reveal-radius')
    activeReveal = null
  })
}

// colorMode.unknown is true during SSR and hydration (the server cannot know
// the resolved mode), so the label stays neutral until then.
const label = computed(() => {
  if (colorMode.unknown) return 'Toggle color theme'
  return colorMode.value === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
})
</script>

<template>
  <button
    class="mode-toggle"
    type="button"
    :aria-label="label"
    :title="label"
    @click="toggle"
  >
    <!-- One icon that morphs: the sun's core grows and a mask bites
         a crescent out of it while the rays retract. CSS drives the state
         from data-color-mode on <html>, so the icon is right before hydration. -->
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
      <mask id="mode-toggle-mask">
        <rect width="24" height="24" fill="#fff" />
        <circle class="bite" cx="17" cy="7" r="7" fill="#000" />
      </mask>
      <circle class="core" cx="12" cy="12" r="9" fill="currentColor" mask="url(#mode-toggle-mask)" />
      <g class="rays" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <line x1="12" y1="1.5" x2="12" y2="3.5" />
        <line x1="12" y1="20.5" x2="12" y2="22.5" />
        <line x1="1.5" y1="12" x2="3.5" y2="12" />
        <line x1="20.5" y1="12" x2="22.5" y2="12" />
        <line x1="4.6" y1="4.6" x2="6" y2="6" />
        <line x1="18" y1="18" x2="19.4" y2="19.4" />
        <line x1="19.4" y1="4.6" x2="18" y2="6" />
        <line x1="6" y1="18" x2="4.6" y2="19.4" />
      </g>
    </svg>
  </button>
</template>

<style scoped>
.mode-toggle {
  position: fixed;
  top: calc(var(--portfolio-nav-height, 28px) + var(--space-3));
  right: var(--gutter);
  z-index: 100;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid color-mix(in srgb, var(--color-border) 80%, transparent);
  border-radius: 50%;
  background: color-mix(in srgb, var(--color-bg) 65%, transparent);
  backdrop-filter: blur(14px) saturate(1.4);
  color: var(--color-text);
  transition:
    border-color var(--duration-base) var(--ease-out),
    scale var(--duration-base) var(--ease-out);
}

.mode-toggle:hover {
  border-color: var(--color-text-muted);
}

.mode-toggle:active {
  scale: 0.92;
}

.mode-toggle:focus-visible {
  border-radius: 50%;
}

.icon {
  width: 20px;
  height: 20px;
  overflow: visible;
}

/* Light (sun): small core, bite parked off the icon, rays out */
.core {
  transform-origin: 12px 12px;
  scale: 0.5;
  transition: scale 500ms var(--ease-out);
}

.bite {
  translate: 8px -8px;
  transition: translate 500ms var(--ease-out);
}

.rays {
  transform-origin: 12px 12px;
  transition:
    rotate 500ms var(--ease-out),
    scale 500ms var(--ease-out),
    opacity 300ms var(--ease-out);
}

/* Dark (moon): full core, bite moves in, rays retract and spin away */
[data-color-mode="dark"] .core {
  scale: 0.8;
}

[data-color-mode="dark"] .bite {
  translate: 0 0;
}

[data-color-mode="dark"] .rays {
  rotate: -45deg;
  scale: 0.4;
  opacity: 0;
}
</style>

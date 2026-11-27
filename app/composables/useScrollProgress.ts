/**
 * Scroll progress (0 → 1) of an element, for scrub effects that must work
 * in every browser. Pass the result to CSS as a custom property and let CSS
 * do the drawing.
 *
 * - `track`: progress through a tall element whose child is `position: sticky`.
 *   0 when its top reaches the viewport top, 1 when its bottom reaches the
 *   viewport bottom (the "pinned" range).
 * - `cover`: progress while the element crosses the viewport. 0 when its top
 *   enters at the bottom, 1 when its bottom leaves at the top.
 */
export function useScrollProgress(
  target: MaybeRefOrGetter<HTMLElement | null | undefined>,
  mode: 'track' | 'cover' = 'cover',
) {
  // Measure once per frame, not on every scroll event. Callers must bind
  // their output :style to a child of `target`, not to `target` itself:
  // useElementBounding watches the target's style attribute.
  const { top, height } = useElementBounding(target, { updateTiming: 'next-frame' })
  const { height: viewport } = useWindowSize()

  return computed(() => {
    const vh = viewport.value
    const h = height.value
    if (!vh || !h) return 0

    const raw = mode === 'track'
      ? -top.value / Math.max(1, h - vh)
      : (vh - top.value) / (vh + h)

    return Math.min(1, Math.max(0, raw))
  })
}

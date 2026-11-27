/**
 * One-time reveal when an element scrolls into view.
 *
 * Bind the returned classes to the section root and mark children with
 * `data-reveal` (optionally `--reveal-delay` for a stagger). The CSS lives in
 * global.css.
 *
 * Server-rendered HTML stays visible. After mount, the section is "armed"
 * (children hide until it scrolls into view) only if it starts below the
 * viewport. A section already on screen at load (a reload mid-page, a hash
 * link) stays visible, so it never fades out and back in. Reduced motion
 * skips the hide in CSS.
 *
 * `rootMargin` sets the trigger line. The default fires when the element's
 * top crosses 80% of the viewport height.
 */
export function useReveal(
  target: MaybeRefOrGetter<HTMLElement | null | undefined>,
  rootMargin = '0px 0px -20% 0px',
) {
  const isArmed = shallowRef(false)
  const isVisible = useElementVisibility(target, { once: true, rootMargin })

  onMounted(() => {
    const el = toValue(target)
    if (el && el.getBoundingClientRect().top > window.innerHeight) {
      isArmed.value = true
    }
  })

  const classes = computed(() => ({
    'is-armed': isArmed.value,
    'is-revealed': isVisible.value,
  }))

  return { isArmed, isVisible, classes }
}

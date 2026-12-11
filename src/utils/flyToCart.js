/**
 * "Fly to trolley": a copy of the product image arcs from where it was
 * added to the header trolley button, which then gives a little bounce.
 *
 * It uses the Web Animations API (element.animate) on a temporary element,
 * so no React state changes and nothing re-renders. Skipped when the
 * visitor has asked their OS for reduced motion.
 */
export function flyToCart(fromEl) {
  if (typeof window === 'undefined' || !fromEl) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const target = [...document.querySelectorAll('[data-cart-target]')].find((el) => el.getClientRects().length)
  const root = fromEl.closest('[data-fly-root], article, [role="dialog"]')
  const source = root?.querySelector('img') ?? (fromEl.tagName === 'IMG' ? fromEl : null)
  if (!target || !source) return

  const from = source.getBoundingClientRect()
  const to = target.getBoundingClientRect()
  const size = Math.min(from.width, from.height, 160)
  if (!size) return

  const clone = document.createElement('img')
  clone.src = source.currentSrc || source.src
  clone.alt = ''
  clone.setAttribute('aria-hidden', 'true')
  Object.assign(clone.style, {
    position: 'fixed',
    left: `${from.left + from.width / 2 - size / 2}px`,
    top: `${from.top + from.height / 2 - size / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
    objectFit: 'cover',
    borderRadius: '24px',
    background: '#fff',
    boxShadow: '0 12px 30px rgb(15 42 29 / 0.25)',
    zIndex: '120',
    pointerEvents: 'none',
  })
  document.body.appendChild(clone)

  const dx = to.left + to.width / 2 - (from.left + from.width / 2)
  const dy = to.top + to.height / 2 - (from.top + from.height / 2)
  const flight = clone.animate(
    [
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 90}px) scale(0.55)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.12)`, opacity: 0.3 },
    ],
    { duration: 750, easing: 'cubic-bezier(0.45, 0, 0.25, 1)' }
  )
  const finish = () => {
    clone.remove()
    target.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 320, easing: 'ease-out' })
  }
  flight.onfinish = finish
  flight.oncancel = () => clone.remove()
}

import { useEffect, useState } from 'react'

/**
 * scrolled: the page has moved away from the very top (adds header shadow).
 * hidden:   the user is scrolling down past `threshold` (collapses extras).
 * Scrolling up even a little brings things back, like most shopping apps.
 */
export function useScrollDirection(threshold = 160) {
  const [state, setState] = useState({ scrolled: false, hidden: false })

  useEffect(() => {
    let last = window.scrollY
    let ticking = false
    function update() {
      const y = window.scrollY
      const delta = y - last
      setState((prev) => {
        const scrolled = y > 8
        let hidden = prev.hidden
        if (y < threshold) hidden = false
        else if (delta > 6) hidden = true
        else if (delta < -6) hidden = false
        return prev.scrolled === scrolled && prev.hidden === hidden ? prev : { scrolled, hidden }
      })
      last = y
      ticking = false
    }
    function onScroll() {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return state
}

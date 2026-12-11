import { useEffect } from 'react'

// Stops the page behind a modal or drawer from scrolling while it is open.
// The scrollbar width is padded back in so the layout doesn't jump.
export function useLockBodyScroll(active) {
  useEffect(() => {
    if (!active) return
    const { overflow, paddingRight } = document.body.style
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
    return () => {
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
    }
  }, [active])
}

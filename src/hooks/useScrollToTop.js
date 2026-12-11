import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// A single-page app does not reset scroll on navigation like a normal
// website does, so we do it ourselves whenever the path changes.
export function useScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
}

import { Suspense, useEffect } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Header from './Header'
import Footer from './Footer'
import { useToast } from '../../hooks/useStore'
import PageLoader from '../common/PageLoader'

/**
 * The shell every page renders inside.
 * useOutlet() returns the current page element. Wrapping it in a
 * motion.div keyed by the pathname lets AnimatePresence fade the old page
 * out before the new one fades in: our page transition.
 */
export default function Layout() {
  const location = useLocation()
  const outlet = useOutlet()
  const { toast } = useToast()

  // After "Clear all my data" reloads the site, confirm it worked.
  useEffect(() => {
    if (sessionStorage.getItem('fennel:wiped')) {
      sessionStorage.removeItem('fennel:wiped')
      toast({ tone: 'info', title: 'Your data was cleared', description: 'Everything Fennel stored in this browser has been removed.' })
    }
  }, [toast])

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only z-[100] rounded-full bg-forest-900 px-4 py-2 text-cream-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          id="main"
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1"
        >
          <Suspense fallback={<PageLoader />}>{outlet}</Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  )
}

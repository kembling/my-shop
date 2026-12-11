import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '../../hooks/useStore'
import { formatCurrency } from '../../utils/formatCurrency'
import CartDrawer from '../cart/CartDrawer'

/**
 * Trolley button with an animated counter.
 * The badge uses `key={count}`: when the count changes React mounts a new
 * element, so Framer Motion plays the "pop" entrance every time.
 *
 * A plain click opens the mini trolley; it's still a real link to /cart,
 * so middle-click / "open in new tab" and the no-JS fallback still work.
 * On the trolley and checkout pages it simply navigates.
 */
export default function CartButton() {
  const { count, subtotal } = useCart()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  function onClick(e) {
    const plainClick = e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey
    if (plainClick && pathname !== '/cart' && pathname !== '/checkout') {
      e.preventDefault()
      setOpen(true)
    }
  }

  return (
    <>
      <Link
        to="/cart"
        onClick={onClick}
        data-cart-target
        aria-label={`Trolley, ${count} item${count === 1 ? '' : 's'}`}
        className="group relative flex h-11 items-center gap-3.5 rounded-full bg-forest-900 pr-4 pl-3 text-cream-50 transition hover:bg-forest-700 max-sm:w-11 max-sm:justify-center max-sm:p-0"
      >
        <motion.span
          key={`bag-${count}`}
          initial={count ? { rotate: -12 } : false}
          animate={{ rotate: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 12 }}
          className="relative"
        >
          <ShoppingBag className="h-5 w-5" strokeWidth={1.8} />
          <AnimatePresence>
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 1.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-lime-300 px-1 text-[0.65rem] font-bold text-forest-900 ring-2 ring-forest-900"
              >
                {count > 99 ? '99+' : count}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.span>
        <span className="hidden text-left leading-none sm:block">
          <span className="block text-[0.65rem] text-cream-200/60">Trolley</span>
          <span className="mt-0.5 block text-sm font-semibold tabular-nums">{formatCurrency(subtotal)}</span>
        </span>
      </Link>
      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </>
  )
}

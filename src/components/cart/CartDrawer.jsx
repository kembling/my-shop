import { AnimatePresence } from 'framer-motion'
import { ArrowRight, ShoppingBag, X } from 'lucide-react'
import Drawer from '../common/Drawer'
import Button from '../common/Button'
import CartLine from './CartLine'
import FreeDeliveryBar from './FreeDeliveryBar'
import { useCart } from '../../hooks/useStore'
import { formatCurrency } from '../../utils/formatCurrency'

/** Slide-out mini trolley opened from the header button. */
export default function CartDrawer({ open, onClose }) {
  const { items, count, subtotal, savings } = useCart()

  return (
    <Drawer open={open} onClose={onClose} side="right" label="Your trolley" className="sm:max-w-md">
      <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
        <h2 className="font-sans text-lg font-bold">
          Your trolley <span className="font-medium text-ink-400">({count})</span>
        </h2>
        <button type="button" onClick={onClose} aria-label="Close trolley" className="rounded-full bg-white p-2.5 shadow-soft transition hover:rotate-90">
          <X className="h-5 w-5" />
        </button>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-3xl bg-lime-200">
            <ShoppingBag className="h-9 w-9 text-forest-900" strokeWidth={1.6} />
          </span>
          <h3 className="mt-5 text-2xl font-medium">Your trolley is empty</h3>
          <p className="mt-2 text-sm text-ink-500">Fill it with something fresh. We’ll have it at your door in about 60 minutes.</p>
          <Button to="/shop" onClick={onClose} className="mt-6" iconRight={ArrowRight}>
            Start shopping
          </Button>
        </div>
      ) : (
        <>
          <div className="px-5 pt-4">
            <FreeDeliveryBar />
          </div>
          <ul className="flex-1 divide-y divide-ink-100 overflow-y-auto px-5">
            <AnimatePresence initial={false}>
              {items.map((line) => (
                <CartLine key={line.id} line={line} compact onNavigate={onClose} />
              ))}
            </AnimatePresence>
          </ul>
          <div className="border-t border-ink-100 bg-white p-5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-ink-600">Subtotal</span>
              <span className="text-xl font-bold text-forest-900 tabular-nums">{formatCurrency(subtotal)}</span>
            </div>
            {savings > 0 && <p className="mt-1 text-right text-xs font-semibold text-tomato-500">You’re saving {formatCurrency(savings)} on specials</p>}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button to="/cart" variant="outline" onClick={onClose}>
                View trolley
              </Button>
              <Button to="/checkout" onClick={onClose}>
                Checkout
              </Button>
            </div>
          </div>
        </>
      )}
    </Drawer>
  )
}

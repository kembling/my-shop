import { AnimatePresence, motion } from 'framer-motion'
import { BellRing, Plus } from 'lucide-react'
import QuantityStepper from '../common/QuantityStepper'
import { useCart, useToast } from '../../hooks/useStore'
import { cn } from '../../utils/cn'
import { flyToCart } from '../../utils/flyToCart'

/**
 * The card's buy control. Three states:
 *  - out of stock  -> "Notify me" (stores nothing, but confirms with a toast)
 *  - not in trolley -> round + button
 *  - in trolley     -> − qty + stepper that edits the trolley line directly
 * AnimatePresence cross-fades between them.
 */
export default function AddToCartControl({ product, className }) {
  const { getQty, addItem, updateQty } = useCart()
  const { toast } = useToast()
  const qty = getQty(product.id)

  if (product.stock <= 0) {
    return (
      <button
        type="button"
        onClick={() => toast({ tone: 'info', title: 'We’ll let you know', description: `${product.name} is back in stock soon.` })}
        className={cn('inline-flex h-10 items-center gap-1.5 rounded-full border border-ink-200 px-3.5 text-xs font-semibold text-ink-600 transition hover:border-forest-900 hover:text-forest-900', className)}
      >
        <BellRing className="h-3.5 w-3.5" /> Notify me
      </button>
    )
  }

  return (
    <div className={cn('relative', className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        {qty === 0 ? (
          <motion.button
            key="add"
            type="button"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.6, opacity: 0 }}
            whileTap={{ scale: 0.88 }}
            onClick={(e) => {
              flyToCart(e.currentTarget)
              addItem(product)
            }}
            aria-label={`Add ${product.name} to trolley`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-900 text-cream-50 shadow-soft transition-colors hover:bg-lime-300 hover:text-forest-900"
          >
            <Plus className="h-5 w-5" />
          </motion.button>
        ) : (
          <motion.div
            key="stepper"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
          >
            <QuantityStepper size="sm" removable value={qty} max={product.stock} onChange={(n) => updateQty(product.id, n)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

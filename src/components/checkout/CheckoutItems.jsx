import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { isPhoto } from '../../data/products'
import { getCategory } from '../../data/categories'
import { formatCurrency } from '../../utils/formatCurrency'
import { cn } from '../../utils/cn'

// Compact, collapsible list of what's being bought (inside the summary).
export default function CheckoutItems({ items }) {
  const [open, setOpen] = useState(items.length <= 4)
  return (
    <div className="mt-4 border-b border-ink-100 pb-4">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center justify-between text-sm font-semibold text-forest-700">
        {open ? 'Hide' : 'Show'} {items.length} product{items.length === 1 ? '' : 's'}
        <ChevronDown className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            {items.map((i) => (
              <li key={i.id} className="flex items-center gap-3 pt-3">
                <span className="relative shrink-0">
                  <img loading="lazy" decoding="async"
                    src={i.image}
                    alt=""
                    className={cn('h-12 w-12 rounded-xl', isPhoto(i) ? 'object-cover' : 'object-contain p-1')}
                    style={{ background: getCategory(i.category)?.tint }}
                  />
                  <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-forest-900 px-1 text-[0.65rem] font-bold text-cream-50">{i.qty}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-forest-900">{i.name}</span>
                  <span className="block text-xs text-ink-500">{i.weight}</span>
                </span>
                <span className="text-sm font-semibold text-forest-900 tabular-nums">{formatCurrency(i.price * i.qty)}</span>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Package, Receipt, RotateCcw } from 'lucide-react'
import Button from '../common/Button'
import { getProduct, isPhoto } from '../../data/products'
import { getCategory } from '../../data/categories'
import { useCart, useToast } from '../../hooks/useStore'
import { getOrderStatus } from '../../utils/orders'
import { writeStorage } from '../../utils/storage'
import { formatCurrency } from '../../utils/formatCurrency'
import { STORAGE_KEYS } from '../../utils/constants'
import { cn } from '../../utils/cn'

const dateFmt = new Intl.DateTimeFormat('en-ZA', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
const toneClass = { done: 'bg-forest-100 text-forest-800', active: 'bg-lime-200 text-forest-900', pending: 'bg-honey-50 text-ink-700' }

export default function OrderHistory({ orders }) {
  const [open, setOpen] = useState(orders[0]?.id ?? null)
  const { addItem } = useCart()
  const { toast } = useToast()
  const navigate = useNavigate()

  if (!orders.length) {
    return (
      <div className="rounded-[1.75rem] bg-white p-10 text-center shadow-soft">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-lime-200">
          <Package className="h-7 w-7 text-forest-900" />
        </span>
        <h2 className="mt-5 text-2xl font-medium">No orders yet</h2>
        <p className="mt-2 text-sm text-ink-500">Orders you place while signed in with this email will show up here.</p>
        <Button to="/shop" className="mt-6">
          Start shopping
        </Button>
      </div>
    )
  }

  function buyAgain(order) {
    let added = 0
    order.items.forEach((i) => {
      const p = getProduct(i.id)
      if (p && p.stock > 0) {
        addItem(p, i.qty, { silent: true })
        added += 1
      }
    })
    toast({ title: `${added} product${added === 1 ? '' : 's'} added to your trolley`, description: `From order ${order.id}` })
  }

  function viewReceipt(order) {
    writeStorage(STORAGE_KEYS.lastOrder, order)
    navigate('/order-confirmation')
  }

  return (
    <ul className="space-y-3">
      {orders.map((o) => {
        const status = getOrderStatus(o)
        const expanded = open === o.id
        return (
          <li key={o.id} className="overflow-hidden rounded-[1.5rem] bg-white shadow-soft">
            <button
              type="button"
              onClick={() => setOpen(expanded ? null : o.id)}
              aria-expanded={expanded}
              className="flex w-full flex-wrap items-center gap-4 p-5 text-left transition hover:bg-cream-50 sm:flex-nowrap"
            >
              <div className="flex -space-x-3">
                {o.items.slice(0, 3).map((i) => (
                  <img loading="lazy" decoding="async" key={i.id} src={i.image} alt="" className="h-11 w-11 rounded-full bg-cream-100 object-cover ring-4 ring-white" />
                ))}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-forest-900">{o.id}</p>
                <p className="text-xs text-ink-500">
                  {dateFmt.format(new Date(o.placedAt))} · {o.totals.count} items
                </p>
              </div>
              <span className={cn('rounded-full px-3 py-1 text-xs font-semibold', toneClass[status.tone])}>{status.label}</span>
              <span className="w-24 text-right font-bold text-forest-900 tabular-nums">{formatCurrency(o.totals.total)}</span>
              <ChevronDown className={cn('h-5 w-5 text-ink-400 transition-transform', expanded && 'rotate-180')} />
            </button>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                  <div className="grid gap-6 border-t border-ink-100 p-5 md:grid-cols-[1.4fr_1fr]">
                    <ul className="space-y-3">
                      {o.items.map((i) => (
                        <li key={i.id} className="flex items-center gap-3 text-sm">
                          <img loading="lazy" decoding="async"
                            src={i.image}
                            alt=""
                            className={cn('h-10 w-10 rounded-lg', isPhoto(i) ? 'object-cover' : 'object-contain p-0.5')}
                            style={{ background: getCategory(i.category)?.tint }}
                          />
                          <span className="flex-1 text-ink-700">
                            {i.qty} × {i.name}
                          </span>
                          <span className="font-semibold tabular-nums">{formatCurrency(i.price * i.qty)}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="space-y-3 text-sm">
                      <p className="text-ink-600">
                        <span className="block text-xs font-bold tracking-wider text-ink-400 uppercase">Delivery</span>
                        {o.delivery.label}
                        <br />
                        {o.address.street}, {o.address.suburb}
                      </p>
                      <p className="text-ink-600">
                        <span className="block text-xs font-bold tracking-wider text-ink-400 uppercase">Payment</span>
                        {o.payment.label}
                      </p>
                      {(o.totals.savings > 0 || o.totals.discount > 0) && (
                        <p className="font-semibold text-tomato-500">You saved {formatCurrency(o.totals.savings + o.totals.discount)}</p>
                      )}
                      <div className="flex flex-wrap gap-2 pt-2">
                        <Button size="sm" icon={RotateCcw} onClick={() => buyAgain(o)}>
                          Buy again
                        </Button>
                        <Button size="sm" variant="outline" icon={Receipt} onClick={() => viewReceipt(o)}>
                          Receipt & tracking
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}

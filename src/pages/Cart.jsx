import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Clock, Lock, MapPin, ShoppingBag, Trash2 } from 'lucide-react'
import Breadcrumbs from '../components/common/Breadcrumbs'
import Button from '../components/common/Button'
import ConfirmDialog from '../components/common/ConfirmDialog'
import SectionHeading from '../components/common/SectionHeading'
import CartLine from '../components/cart/CartLine'
import FreeDeliveryBar from '../components/cart/FreeDeliveryBar'
import OrderSummary from '../components/cart/OrderSummary'
import ProductRail from '../components/products/ProductRail'
import LocationSelector from '../components/layout/LocationSelector'
import { categories } from '../data/categories'
import { getProduct, products } from '../data/products'
import { useCart, useUser, useWishlist } from '../hooks/useStore'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { getNextSlot } from '../utils/delivery'
import { formatCurrency } from '../utils/formatCurrency'

export default function Cart() {
  const { items, count, total, clearCart } = useCart()
  const { items: wishlist } = useWishlist()
  const { location } = useUser()
  const [confirmClear, setConfirmClear] = useState(false)
  const [locationOpen, setLocationOpen] = useState(false)
  useDocumentTitle('Your trolley')

  // Group lines by aisle, in store order, like a real shopping list.
  const groups = useMemo(
    () =>
      categories
        .map((c) => ({ category: c, lines: items.filter((i) => i.category === c.slug) }))
        .filter((g) => g.lines.length),
    [items]
  )

  // "Don't forget": popular in-stock items that aren't in the trolley yet.
  const suggestions = useMemo(() => {
    const inCart = new Set(items.map((i) => i.id))
    return products
      .filter((p) => !inCart.has(p.id) && p.stock > 0)
      .sort((a, b) => b.featured - a.featured || b.reviews - a.reviews)
      .slice(0, 10)
  }, [items])

  const slot = getNextSlot()

  if (!items.length) {
    const saved = wishlist.map((w) => getProduct(w.id)).filter(Boolean)
    return (
      <div className="container-page pt-6 pb-16 lg:pt-8">
        <Breadcrumbs items={[{ label: 'Trolley' }]} />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grain relative mt-6 overflow-hidden rounded-[2rem] bg-lime-100 px-6 py-16 text-center sm:py-20"
        >
          <motion.span
            initial={{ rotate: -10, scale: 0.8 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 12 }}
            className="mx-auto flex h-24 w-24 items-center justify-center rounded-[2rem] bg-white shadow-soft"
          >
            <ShoppingBag className="h-11 w-11 text-forest-900" strokeWidth={1.5} />
          </motion.span>
          <h1 className="display-md mt-6">Your trolley is empty</h1>
          <p className="mx-auto mt-3 max-w-md text-ink-600">
            Fill it with something fresh. Orders over {formatCurrency(450)} are delivered free, in about 60 minutes.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/shop" size="lg" iconRight={ArrowRight}>
              Start shopping
            </Button>
            <Button to="/shop?filter=deals" size="lg" variant="outline">
              See this week’s specials
            </Button>
          </div>
          <div className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-2">
            {categories.slice(0, 8).map((c) => (
              <Link key={c.slug} to={`/category/${c.slug}`} className="flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-forest-900 shadow-soft transition hover:bg-forest-900 hover:text-cream-50">
                <c.icon className="h-4 w-4" /> {c.short}
              </Link>
            ))}
          </div>
        </motion.div>

        <section className="mt-16">
          <SectionHeading
            eyebrow={saved.length ? 'From your favourites' : 'Popular right now'}
            title={saved.length ? 'Ready when you are' : 'Shoppers are loving these'}
          />
          <ProductRail products={saved.length ? saved : suggestions} label="Suggested products" />
        </section>
      </div>
    )
  }

  return (
    <div className="container-page pt-6 pb-32 lg:pt-8 lg:pb-16">
      <Breadcrumbs items={[{ label: 'Trolley' }]} />

      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display-md">Your trolley</h1>
          <p className="mt-2 text-ink-500">
            {count} item{count === 1 ? '' : 's'} from {groups.length} aisle{groups.length === 1 ? '' : 's'}
          </p>
        </div>
        <button type="button" onClick={() => setConfirmClear(true)} className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-ink-500 transition hover:bg-tomato-50 hover:text-tomato-500">
          <Trash2 className="h-4 w-4" /> Empty trolley
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10">
        <div className="min-w-0 space-y-5">
          <FreeDeliveryBar />

          <AnimatePresence initial={false}>
            {groups.map(({ category, lines }) => (
              <motion.section
                key={category.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="rounded-[1.75rem] bg-white px-5 pt-5 shadow-soft sm:px-6"
                aria-label={category.name}
              >
                <header className="flex items-center gap-3 border-b border-ink-100 pb-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: category.tint }}>
                    <category.icon className="h-4.5 w-4.5 text-forest-800" />
                  </span>
                  <Link to={`/category/${category.slug}`} className="font-semibold text-forest-900 hover:underline">
                    {category.name}
                  </Link>
                  <span className="text-sm text-ink-400">
                    {lines.reduce((s, l) => s + l.qty, 0)} item{lines.reduce((s, l) => s + l.qty, 0) === 1 ? '' : 's'}
                  </span>
                </header>
                <ul className="divide-y divide-ink-100">
                  <AnimatePresence initial={false}>
                    {lines.map((line) => (
                      <CartLine key={line.id} line={line} />
                    ))}
                  </AnimatePresence>
                </ul>
              </motion.section>
            ))}
          </AnimatePresence>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-[150px] lg:self-start">
          <OrderSummary />
          <div className="space-y-3 rounded-[1.75rem] border border-ink-200/70 p-5 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-forest-500" />
              <p className="flex-1 text-ink-600">
                Delivering to <strong className="text-forest-900">{location.suburb}</strong>
              </p>
              <button type="button" onClick={() => setLocationOpen(true)} className="font-semibold text-forest-700 hover:underline">
                Change
              </button>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-forest-500" />
              <p className="text-ink-600">
                Next available slot: <strong className="text-forest-900">{slot.label}</strong>
              </p>
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-16">
        <SectionHeading eyebrow="Before you go" title="Don’t forget" />
        <ProductRail products={suggestions} label="Suggested products" />
      </section>

      {/* Mobile checkout bar (portalled: the page wrapper is transformed). */}
      {createPortal(
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-100 bg-cream-50/95 p-3 shadow-lift backdrop-blur lg:hidden">
          <div className="flex items-center gap-3">
            <div className="flex-1 pl-1">
              <p className="text-xs text-ink-500">Total · {count} items</p>
              <p className="text-lg font-bold text-forest-900 tabular-nums">{formatCurrency(total)}</p>
            </div>
            <Button to="/checkout" icon={Lock}>
              Checkout
            </Button>
          </div>
        </div>,
        document.body
      )}

      <ConfirmDialog
        open={confirmClear}
        onClose={() => setConfirmClear(false)}
        onConfirm={clearCart}
        title="Empty your trolley?"
        description={`This removes all ${count} items and any promo code. This can’t be undone.`}
        confirmLabel="Empty trolley"
        cancelLabel="Keep my items"
      />
      <LocationSelector open={locationOpen} onClose={() => setLocationOpen(false)} />
    </div>
  )
}

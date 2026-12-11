import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ClipboardList, Heart, ShoppingBasket, Trash2 } from 'lucide-react'
import Breadcrumbs from '../components/common/Breadcrumbs'
import Button from '../components/common/Button'
import ConfirmDialog from '../components/common/ConfirmDialog'
import SectionHeading from '../components/common/SectionHeading'
import ProductCard from '../components/products/ProductCard'
import ProductRail from '../components/products/ProductRail'
import { getProduct, products } from '../data/products'
import { useCart, useToast, useWishlist } from '../hooks/useStore'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatCurrency } from '../utils/formatCurrency'
import { cn } from '../utils/cn'

const SORTS = [
  { value: 'recent', label: 'Recently saved' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name A–Z' },
]

export default function Wishlist() {
  const { items, clear } = useWishlist()
  const { addItem, getQty } = useCart()
  const { toast } = useToast()
  const [sort, setSort] = useState('recent')
  const [inStockOnly, setInStockOnly] = useState(false)
  const [confirmClear, setConfirmClear] = useState(false)
  useDocumentTitle('Your favourites')

  // The wishlist stores snapshots; look up the live product for the card
  // (it has ratings, tags and current stock). Fall back to the snapshot.
  const saved = useMemo(() => items.map((w) => getProduct(w.id) ?? w), [items])

  const shown = useMemo(() => {
    const list = saved.filter((p) => !inStockOnly || p.stock > 0)
    if (sort === 'recent') return [...list].reverse()
    if (sort === 'price-asc') return [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return [...list].sort((a, b) => b.price - a.price)
    return [...list].sort((a, b) => a.name.localeCompare(b.name))
  }, [saved, sort, inStockOnly])

  const available = saved.filter((p) => p.stock > 0)
  const toAdd = available.filter((p) => getQty(p.id) === 0)
  const soldOut = saved.length - available.length
  const onSpecial = saved.filter((p) => p.originalPrice && p.originalPrice > p.price).length
  const value = available.reduce((s, p) => s + p.price, 0)

  const popular = useMemo(() => {
    const ids = new Set(items.map((i) => i.id))
    return products.filter((p) => !ids.has(p.id) && p.stock > 0).sort((a, b) => b.reviews - a.reviews).slice(0, 10)
  }, [items])

  function addAll() {
    toAdd.forEach((p) => addItem(p, 1, { silent: true }))
    toast({
      title: `${toAdd.length} item${toAdd.length === 1 ? '' : 's'} added to trolley`,
      description: `Worth ${formatCurrency(toAdd.reduce((s, p) => s + p.price, 0))}`,
    })
  }

  async function copyList() {
    const text = ['My Fennel shopping list', ...saved.map((p) => `• ${p.name} (${p.weight}): ${formatCurrency(p.price)}`)].join('\n')
    try {
      await navigator.clipboard.writeText(text)
      toast({ title: 'Shopping list copied', description: 'Paste it into a message or your notes.' })
    } catch {
      toast({ tone: 'info', title: 'Couldn’t access the clipboard', description: 'Your browser blocked it. Try again from the page.' })
    }
  }

  if (!items.length) {
    return (
      <div className="container-page pt-6 pb-16 lg:pt-8">
        <Breadcrumbs items={[{ label: 'Favourites' }]} />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grain relative mt-6 overflow-hidden rounded-[2rem] bg-tomato-50 px-6 py-16 text-center sm:py-20"
        >
          <motion.span
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="mx-auto flex h-24 w-24 items-center justify-center rounded-[2rem] bg-white shadow-soft"
          >
            <Heart className="h-11 w-11 fill-tomato-500 text-tomato-500" strokeWidth={1.5} />
          </motion.span>
          <h1 className="display-md mt-6">No favourites yet</h1>
          <p className="mx-auto mt-3 max-w-md text-ink-600">
            Tap the heart on any product to save it here. It’s the quickest way to build your weekly shop.
          </p>
          <Button to="/shop" size="lg" iconRight={ArrowRight} className="mt-8">
            Browse products
          </Button>
        </motion.div>
        <section className="mt-16">
          <SectionHeading eyebrow="Need ideas?" title="Most-loved by Fennel shoppers" />
          <ProductRail products={popular} label="Popular products" />
        </section>
      </div>
    )
  }

  return (
    <div className="container-page pt-6 pb-16 lg:pt-8">
      <Breadcrumbs items={[{ label: 'Favourites' }]} />

      <div className="mt-6 flex flex-col gap-6 rounded-[2rem] bg-forest-900 p-6 text-cream-50 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow text-lime-300!">Saved for later</p>
          <h1 className="display-md mt-2 text-cream-50!">Your favourites</h1>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full bg-white/10 px-3 py-1.5">{saved.length} saved</span>
            {onSpecial > 0 && <span className="rounded-full bg-tomato-500 px-3 py-1.5">{onSpecial} on special now</span>}
            {soldOut > 0 && <span className="rounded-full bg-white/10 px-3 py-1.5">{soldOut} sold out</span>}
            <span className="rounded-full bg-white/10 px-3 py-1.5">Worth {formatCurrency(value)}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="lime" icon={ShoppingBasket} onClick={addAll} disabled={!toAdd.length}>
            {toAdd.length ? `Add ${toAdd.length} to trolley` : 'All in your trolley'}
          </Button>
          <Button variant="light" icon={ClipboardList} onClick={copyList}>
            Copy list
          </Button>
          <button type="button" onClick={() => setConfirmClear(true)} aria-label="Clear favourites" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-tomato-500">
            <Trash2 className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>

      <div className="mt-8 mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {SORTS.map((s) => (
            <button
              key={s.value}
              type="button"
              onClick={() => setSort(s.value)}
              aria-pressed={sort === s.value}
              className={cn(
                'shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition',
                sort === s.value ? 'bg-forest-900 text-cream-50' : 'bg-white text-forest-900 shadow-soft hover:bg-lime-200'
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-ink-700">
          <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} className="peer sr-only" />
          <span className="relative h-6 w-11 rounded-full bg-ink-200 transition peer-checked:bg-forest-900 peer-focus-visible:ring-4 peer-focus-visible:ring-forest-500/20 after:absolute after:top-1 after:left-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5" />
          In stock only
        </label>
      </div>

      {shown.length === 0 ? (
        <div className="rounded-[2rem] bg-white p-10 text-center shadow-soft">
          <p className="font-semibold text-forest-900">Everything you’ve saved is sold out right now.</p>
          <button type="button" onClick={() => setInStockOnly(false)} className="mt-2 text-sm font-semibold text-forest-600 hover:underline">
            Show all favourites
          </button>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <section className="mt-16">
        <SectionHeading eyebrow="You might also like" title="More to love" />
        <ProductRail products={popular} label="Popular products" />
      </section>

      <ConfirmDialog
        open={confirmClear}
        onClose={() => setConfirmClear(false)}
        onConfirm={clear}
        title="Clear your favourites?"
        description={`This removes all ${saved.length} saved products.`}
        confirmLabel="Clear favourites"
        cancelLabel="Keep them"
      />
    </div>
  )
}

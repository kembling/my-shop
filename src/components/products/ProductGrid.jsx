import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, SearchX } from 'lucide-react'
import ProductCard from './ProductCard'
import ProductCardSkeleton from './ProductCardSkeleton'
import Button from '../common/Button'

const PAGE = 12

/**
 * Renders a list of products with:
 * - a brief shimmer on first mount (the parent remounts it with a new `key`
 *   whenever the result set changes, which also resets "load more"),
 * - "Load more" paging with a progress bar, like real grocery sites,
 * - a friendly empty state.
 */
export default function ProductGrid({ products, onClear, emptyHint }) {
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(PAGE)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 320)
    return () => clearTimeout(t)
  }, [])

  const grid = 'grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4'

  if (!ready) {
    return (
      <div className={grid} aria-busy="true" aria-label="Loading products">
        {Array.from({ length: Math.min(8, Math.max(products.length, 4)) }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (!products.length) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center rounded-[2rem] bg-white px-6 py-16 text-center shadow-soft"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-lime-200">
          <SearchX className="h-7 w-7 text-forest-900" />
        </span>
        <h3 className="mt-5 text-2xl font-medium">Nothing on this shelf</h3>
        <p className="mt-2 max-w-sm text-sm text-ink-500">{emptyHint ?? 'No products match these filters. Try removing one or widening the price range.'}</p>
        {onClear && (
          <Button onClick={onClear} className="mt-6">
            Clear all filters
          </Button>
        )}
      </motion.div>
    )
  }

  const shown = products.slice(0, visible)
  return (
    <div>
      <div className={grid}>
        <AnimatePresence initial={true}>
          {shown.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: (i % PAGE) * 0.03, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-12 flex flex-col items-center gap-4">
        <p className="text-sm text-ink-500">
          Showing <strong className="text-forest-900">{shown.length}</strong> of {products.length} products
        </p>
        <div className="h-1 w-56 overflow-hidden rounded-full bg-ink-200">
          <motion.div
            className="h-full rounded-full bg-forest-900"
            initial={false}
            animate={{ width: `${(shown.length / products.length) * 100}%` }}
          />
        </div>
        {visible < products.length && (
          <Button variant="outline" iconRight={ChevronDown} onClick={() => setVisible((v) => v + PAGE)}>
            Load {Math.min(PAGE, products.length - visible)} more
          </Button>
        )}
      </div>
    </div>
  )
}

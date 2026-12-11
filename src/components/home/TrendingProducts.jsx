import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeading from '../common/SectionHeading'
import ProductCard from '../products/ProductCard'
import { products } from '../../data/products'
import { categories } from '../../data/categories'
import { cn } from '../../utils/cn'

// Tabs filter the grid without leaving the page. `layout` on each card
// makes Framer Motion animate cards sliding into their new grid positions.
export default function TrendingProducts() {
  const [tab, setTab] = useState('all')

  // Only offer tabs for aisles that actually have products.
  const tabs = useMemo(() => {
    const used = new Set(products.map((p) => p.category))
    return [{ slug: 'all', short: 'All' }, ...categories.filter((c) => used.has(c.slug))]
  }, [])

  const visible = useMemo(() => {
    const list = tab === 'all' ? products : products.filter((p) => p.category === tab)
    // Most-reviewed first: a simple stand-in for "trending".
    return [...list].sort((a, b) => b.reviews - a.reviews).slice(0, 10)
  }, [tab])

  return (
    <section id="trending" className="container-page scroll-mt-40 py-20">
      <SectionHeading
        eyebrow="Trending this week"
        title="What South Africa is adding to the trolley"
        description="Our most-loved products right now, refreshed every Monday."
      />

      <div role="tablist" aria-label="Filter trending products" className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {tabs.map((t) => (
          <button
            key={t.slug}
            role="tab"
            aria-selected={tab === t.slug}
            type="button"
            onClick={() => setTab(t.slug)}
            className={cn(
              'relative h-10 shrink-0 rounded-full px-5 text-sm font-semibold transition-colors',
              tab === t.slug ? 'text-cream-50' : 'bg-white text-forest-900 shadow-soft hover:bg-forest-50'
            )}
          >
            {tab === t.slug && (
              <motion.span layoutId="trending-tab" className="absolute inset-0 rounded-full bg-forest-900" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
            )}
            <span className="relative">{t.short}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

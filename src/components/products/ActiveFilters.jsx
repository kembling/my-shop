import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { categories, subSlug } from '../../data/categories'
import { TAGS } from '../../utils/catalog'
import { formatCurrency } from '../../utils/formatCurrency'

// One removable chip per active filter, plus "Clear all".
export default function ActiveFilters({ filters, category, onChange, onClear }) {
  const chips = []
  if (filters.sub && category) {
    const label = category.subcategories.find((s) => subSlug(s) === filters.sub) ?? filters.sub
    chips.push({ key: 'sub', label, remove: { sub: '' } })
  }
  filters.cats.forEach((c) =>
    chips.push({ key: `cat-${c}`, label: categories.find((x) => x.slug === c)?.short ?? c, remove: { cats: filters.cats.filter((v) => v !== c) } })
  )
  filters.brands.forEach((b) => chips.push({ key: `brand-${b}`, label: b, remove: { brands: filters.brands.filter((v) => v !== b) } }))
  filters.tags.forEach((t) =>
    chips.push({ key: `tag-${t}`, label: TAGS.find((x) => x.value === t)?.label ?? t, remove: { tags: filters.tags.filter((v) => v !== t) } })
  )
  if (filters.min !== null || filters.max !== null) {
    const label =
      filters.min !== null && filters.max !== null
        ? `${formatCurrency(filters.min)} – ${formatCurrency(filters.max)}`
        : filters.min !== null
          ? `From ${formatCurrency(filters.min)}`
          : `Up to ${formatCurrency(filters.max)}`
    chips.push({ key: 'price', label, remove: { min: null, max: null } })
  }
  if (filters.inStock) chips.push({ key: 'stock', label: 'In stock', remove: { inStock: false } })
  if (filters.deals) chips.push({ key: 'deals', label: 'On special', remove: { deals: false } })

  if (!chips.length) return null

  return (
    <div className="flex flex-wrap items-center gap-2">
      <AnimatePresence initial={false}>
        {chips.map((c) => (
          <motion.button
            key={c.key}
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            type="button"
            onClick={() => onChange(c.remove)}
            aria-label={`Remove filter ${c.label}`}
            className="group flex items-center gap-1.5 rounded-full bg-forest-900 py-1.5 pr-2 pl-3.5 text-xs font-semibold text-cream-50 transition hover:bg-forest-700"
          >
            {c.label}
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/15 transition group-hover:bg-lime-300 group-hover:text-forest-900">
              <X className="h-3 w-3" />
            </span>
          </motion.button>
        ))}
      </AnimatePresence>
      <button type="button" onClick={onClear} className="px-2 text-xs font-semibold text-ink-500 underline-offset-2 hover:text-forest-900 hover:underline">
        Clear all
      </button>
    </div>
  )
}

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import PriceRange from './PriceRange'
import { categories, subSlug } from '../../data/categories'
import { getAvailability } from '../../data/products'
import { TAGS, facetCounts, priceBounds } from '../../utils/catalog'
import { cn } from '../../utils/cn'

function Section({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-ink-200/70 py-5 first:pt-0 last:border-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between text-left text-sm font-bold text-forest-900"
      >
        {title}
        <ChevronDown className={cn('h-4 w-4 transition-transform duration-300', open && 'rotate-180')} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function CheckRow({ checked, onChange, label, count, type = 'checkbox' }) {
  return (
    <label className="group flex cursor-pointer items-center gap-3 rounded-xl px-2 py-1.5 text-sm transition hover:bg-white">
      <input type={type} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        className={cn(
          'flex h-5 w-5 shrink-0 items-center justify-center border-2 transition peer-focus-visible:ring-4 peer-focus-visible:ring-forest-500/20',
          type === 'radio' ? 'rounded-full' : 'rounded-md',
          checked ? 'border-forest-900 bg-forest-900 text-lime-300' : 'border-ink-300 bg-white group-hover:border-forest-500'
        )}
      >
        {checked && (type === 'radio' ? <span className="h-2 w-2 rounded-full bg-lime-300" /> : <Check className="h-3 w-3" strokeWidth={3} />)}
      </span>
      <span className={cn('flex-1', checked ? 'font-semibold text-forest-900' : 'text-ink-700')}>{label}</span>
      {count != null && <span className="text-xs text-ink-400 tabular-nums">{count}</span>}
    </label>
  )
}

function Toggle({ checked, onChange, label, hint }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-3 rounded-xl px-2 py-2 text-left text-sm transition hover:bg-white"
    >
      <span>
        <span className="block font-medium text-ink-800">{label}</span>
        {hint && <span className="block text-xs text-ink-400">{hint}</span>}
      </span>
      <span className={cn('relative h-6 w-11 shrink-0 rounded-full transition-colors', checked ? 'bg-forest-900' : 'bg-ink-200')}>
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 600, damping: 32 }}
          className={cn('absolute top-1 h-4 w-4 rounded-full', checked ? 'right-1 bg-lime-300' : 'left-1 bg-white')}
        />
      </span>
    </button>
  )
}

/**
 * The full filter UI, shared by the desktop sidebar and the mobile drawer.
 * `scope` is every product the page could show; counts come from it.
 */
export default function FilterPanel({ scope, filters, category, onChange }) {
  const [showAllBrands, setShowAllBrands] = useState(false)
  const bounds = priceBounds(scope)

  const brandCounts = facetCounts(scope, (p) => p.brand)
  const brands = [...brandCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  const visibleBrands = showAllBrands ? brands : brands.slice(0, 6)
  const tagCounts = facetCounts(scope, (p) => p.tags)
  const catCounts = facetCounts(scope, (p) => p.category)
  const subCounts = facetCounts(scope, (p) => subSlug(p.subcategory))
  const inStockCount = scope.filter((p) => getAvailability(p) !== 'out-of-stock').length
  const dealCount = scope.filter((p) => p.originalPrice && p.originalPrice > p.price).length

  const toggleIn = (arr, value) => (arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value])

  return (
    <div>
      {category ? (
        <Section title="Sub-aisle">
          <div className="space-y-0.5">
            <CheckRow type="radio" checked={!filters.sub} onChange={() => onChange({ sub: '' })} label={`All ${category.short.toLowerCase()}`} count={scope.length} />
            {category.subcategories.map((s) => (
              <CheckRow
                key={s}
                type="radio"
                checked={filters.sub === subSlug(s)}
                onChange={() => onChange({ sub: subSlug(s) })}
                label={s}
                count={subCounts.get(subSlug(s)) ?? 0}
              />
            ))}
          </div>
        </Section>
      ) : (
        <Section title="Aisle">
          <div className="space-y-0.5">
            {categories
              .filter((c) => catCounts.has(c.slug))
              .map((c) => (
                <CheckRow
                  key={c.slug}
                  checked={filters.cats.includes(c.slug)}
                  onChange={() => onChange({ cats: toggleIn(filters.cats, c.slug) })}
                  label={c.name}
                  count={catCounts.get(c.slug)}
                />
              ))}
          </div>
        </Section>
      )}

      <Section title="Price">
        <PriceRange
          key={`${filters.min}-${filters.max}-${bounds.low}-${bounds.high}`}
          low={bounds.low}
          high={bounds.high}
          min={filters.min}
          max={filters.max}
          onCommit={(min, max) => onChange({ min, max })}
        />
      </Section>

      <Section title="Availability">
        <Toggle checked={filters.inStock} onChange={(v) => onChange({ inStock: v })} label="In stock only" hint={`${inStockCount} available now`} />
        <Toggle checked={filters.deals} onChange={(v) => onChange({ deals: v })} label="On special" hint={`${dealCount} products with a discount`} />
      </Section>

      {brands.length > 0 && (
        <Section title="Brand">
          <div className="space-y-0.5">
            {visibleBrands.map(([brand, count]) => (
              <CheckRow
                key={brand}
                checked={filters.brands.includes(brand)}
                onChange={() => onChange({ brands: toggleIn(filters.brands, brand) })}
                label={brand}
                count={count}
              />
            ))}
          </div>
          {brands.length > 6 && (
            <button
              type="button"
              onClick={() => setShowAllBrands((s) => !s)}
              className="mt-2 px-2 text-sm font-semibold text-forest-600 hover:text-forest-900"
            >
              {showAllBrands ? 'Show fewer' : `Show all ${brands.length} brands`}
            </button>
          )}
        </Section>
      )}

      {TAGS.some((t) => tagCounts.has(t.value)) && (
        <Section title="Lifestyle">
          <div className="flex flex-wrap gap-2">
            {TAGS.filter((t) => tagCounts.has(t.value)).map((t) => {
              const on = filters.tags.includes(t.value)
              return (
                <button
                  key={t.value}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onChange({ tags: toggleIn(filters.tags, t.value) })}
                  className={cn(
                    'rounded-full px-3.5 py-1.5 text-xs font-semibold transition',
                    on ? 'bg-forest-900 text-cream-50' : 'bg-white text-forest-900 ring-1 ring-ink-200 hover:ring-forest-500'
                  )}
                >
                  {t.label} <span className={on ? 'text-lime-300' : 'text-ink-400'}>{tagCounts.get(t.value)}</span>
                </button>
              )
            })}
          </div>
        </Section>
      )}
    </div>
  )
}

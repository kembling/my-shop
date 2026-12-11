import { useMemo, useState } from 'react'
import { useLocation, useParams, useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import CategoryBanner from '../components/categories/CategoryBanner'
import FilterPanel from '../components/products/FilterPanel'
import ActiveFilters from '../components/products/ActiveFilters'
import SortSelect from '../components/products/SortSelect'
import ProductGrid from '../components/products/ProductGrid'
import Drawer from '../components/common/Drawer'
import Button from '../components/common/Button'
import NotFound from './NotFound'
import { categories, getCategory, subSlug } from '../data/categories'
import { getProduct, products } from '../data/products'
import { applyFilters, countActive, readFilters, scopeProducts, sortProducts, writeFilters } from '../utils/catalog'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { searchProducts } from '../utils/search'

/**
 * One page component serves two routes:
 *   /shop                -> the whole store (also search results and specials)
 *   /category/:slug      -> a single aisle
 *
 * Data flow: URL -> filters -> scope -> filtered -> sorted -> grid.
 * Each step is a useMemo, so it only recalculates when its inputs change.
 */
export default function Catalog() {
  const { slug } = useParams()
  const { pathname, search } = useLocation()
  const [params, setParams] = useSearchParams()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const category = slug ? getCategory(slug) : null

  const filters = useMemo(() => readFilters(params), [params])
  const scope = useMemo(() => scopeProducts(products, { category: category?.slug, q: filters.q }), [category, filters.q])
  const results = useMemo(() => {
    const filtered = applyFilters(scope, filters)
    // A search with the default sort is ordered by relevance (best match first).
    if (filters.q && filters.sort === 'featured') {
      const ids = new Set(filtered.map((p) => p.id))
      return searchProducts(scope, filters.q).filter((p) => ids.has(p.id))
    }
    return sortProducts(filtered, filters.sort)
  }, [scope, filters])
  const activeCount = countActive(filters)

  const title = category ? category.name : filters.q ? `Results for “${filters.q}”` : filters.deals ? "This week's specials" : 'All products'
  useDocumentTitle(slug && !category ? 'Page not found' : title)

  if (slug && !category) return <NotFound />

  // replace: true keeps filter tweaks out of the back-button history.
  const update = (changes) => setParams(writeFilters(params, changes), { replace: true })
  const clearAll = () => setParams(filters.q ? { q: filters.q } : {}, { replace: true })

  const deals = scope.filter((p) => p.originalPrice && p.originalPrice > p.price).length
  // Banner collage: the aisle's most-reviewed photos, or a hand-picked trio
  // for the whole-store page.
  const collage =
    category || filters.q
      ? [...scope].filter((p) => p.image.endsWith('.jpg')).sort((a, b) => b.reviews - a.reviews)
      : ['p025', 'p045', 'p031'].map(getProduct)

  const banner = category
    ? {
        eyebrow: `Aisle ${String(categories.indexOf(category) + 1).padStart(2, '0')} of ${categories.length}`,
        title: category.name,
        description: category.description,
        crumbs: [{ label: 'Shop', to: '/shop' }, { label: category.name }],
        tint: category.tint,
        image: category.bannerCollage ? null : category.image,
        collage,
        stats: { count: scope.length, deals },
        chips: [
          { label: 'All', to: pathname, active: !filters.sub },
          ...category.subcategories.map((s) => ({ label: s, to: `${pathname}?sub=${subSlug(s)}`, active: filters.sub === subSlug(s) })),
        ],
      }
    : {
        dark: true,
        eyebrow: filters.q ? 'Search' : filters.deals ? 'Specials' : 'The whole store',
        title,
        description: filters.q
          ? `${scope.length} product${scope.length === 1 ? '' : 's'} matched your search.`
          : filters.deals
            ? 'Fresh savings across every aisle, updated every Monday.'
            : 'Every aisle in one place: fresh produce, butchery, bakery, pantry and home.',
        crumbs: filters.q ? [{ label: 'Shop', to: '/shop' }, { label: 'Search' }] : [{ label: filters.deals ? 'Specials' : 'Shop' }],
        collage,
        stats: { count: scope.length, deals },
        chips: filters.q ? [] : categories.map((c) => ({ label: c.short, to: `/category/${c.slug}` })),
      }

  const panel = <FilterPanel scope={scope} filters={filters} category={category} onChange={update} />

  return (
    <div className="container-page pt-6 pb-10 lg:pt-8">
      <CategoryBanner {...banner} />

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[272px_minmax(0,1fr)]">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="no-scrollbar sticky top-[150px] max-h-[calc(100vh-170px)] overflow-y-auto pr-1 pb-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-sans text-lg font-bold">Filters</h2>
              {activeCount > 0 && (
                <button type="button" onClick={clearAll} className="text-xs font-semibold text-ink-500 hover:text-forest-900">
                  Clear ({activeCount})
                </button>
              )}
            </div>
            {panel}
          </div>
        </aside>

        <div className="min-w-0">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="relative flex h-11 items-center gap-2 rounded-full bg-forest-900 px-4 text-sm font-semibold text-cream-50 lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" /> Filters
                {activeCount > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-lime-300 px-1 text-[0.65rem] text-forest-900">{activeCount}</span>
                )}
              </button>
              <p className="hidden text-sm text-ink-500 sm:block">
                <strong className="text-forest-900">{results.length}</strong> {results.length === 1 ? 'product' : 'products'}
              </p>
            </div>
            <SortSelect value={filters.sort} onChange={(sort) => update({ sort })} />
          </div>

          <div className="mb-6">
            <ActiveFilters filters={filters} category={category} onChange={update} onClear={clearAll} />
          </div>

          <ProductGrid
            key={pathname + search}
            products={results}
            onClear={activeCount ? clearAll : undefined}
            emptyHint={filters.q && !scope.length ? `We couldn't find anything for “${filters.q}”. Check the spelling or try a broader word like “milk” or “chicken”.` : undefined}
          />
        </div>
      </div>

      {/* Mobile filter drawer */}
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} side="right" label="Filters">
        <div className="flex items-center justify-between border-b border-ink-100 p-5">
          <h2 className="font-sans text-lg font-bold">Filters</h2>
          <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close filters" className="rounded-full bg-white p-2.5 shadow-soft">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{panel}</div>
        <div className="flex gap-2 border-t border-ink-100 p-4">
          <Button variant="outline" onClick={clearAll} disabled={!activeCount}>
            Clear
          </Button>
          <Button className="flex-1" onClick={() => setDrawerOpen(false)}>
            Show {results.length} {results.length === 1 ? 'product' : 'products'}
          </Button>
        </div>
      </Drawer>
    </div>
  )
}

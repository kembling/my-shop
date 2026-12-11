import { subSlug } from '../data/categories'
import { getAvailability } from '../data/products'
import { discountPercent } from './formatCurrency'

/**
 * Catalogue logic, kept free of React so it is easy to read and test.
 *
 * All filter state lives in the URL query string (?brand=Clover&sort=price-asc),
 * which means filtered pages can be bookmarked or shared, survive a refresh,
 * and work with the browser's back button. These helpers translate between
 * URLSearchParams and a plain `filters` object.
 */

export const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'discount', label: 'Biggest savings' },
  { value: 'rating', label: 'Top rated' },
  { value: 'name', label: 'Name: A to Z' },
]

export const TAGS = [
  { value: 'organic', label: 'Organic' },
  { value: 'local', label: 'Locally grown' },
  { value: 'free-range', label: 'Free-range' },
  { value: 'seasonal', label: 'In season' },
  { value: 'baked-today', label: 'Baked today' },
]

export const PRICE_PRESETS = [
  { label: 'Under R50', min: null, max: 50 },
  { label: 'R50 – R100', min: 50, max: 100 },
  { label: 'R100 – R200', min: 100, max: 200 },
  { label: 'R200+', min: 200, max: null },
]

const list = (v) => (v ? v.split(',').filter(Boolean) : [])
const num = (v) => (v === null || v === '' || Number.isNaN(Number(v)) ? null : Number(v))

export function readFilters(params) {
  return {
    q: params.get('q')?.trim() ?? '',
    deals: params.get('filter') === 'deals',
    sub: params.get('sub') ?? '',
    cats: list(params.get('cat')),
    brands: list(params.get('brand')),
    tags: list(params.get('tag')),
    inStock: params.get('stock') === 'in',
    min: num(params.get('min')),
    max: num(params.get('max')),
    sort: SORTS.some((s) => s.value === params.get('sort')) ? params.get('sort') : 'featured',
  }
}

/** Returns new URLSearchParams with `changes` applied; empty values are removed. */
export function writeFilters(params, changes) {
  const next = new URLSearchParams(params)
  const keys = { deals: 'filter', cats: 'cat', brands: 'brand', tags: 'tag', inStock: 'stock' }
  for (const [key, value] of Object.entries(changes)) {
    const name = keys[key] ?? key
    let out = value
    if (key === 'deals') out = value ? 'deals' : ''
    if (key === 'inStock') out = value ? 'in' : ''
    if (Array.isArray(value)) out = value.join(',')
    if (key === 'sort' && value === 'featured') out = ''
    if (out === null || out === undefined || out === '' || out === false) next.delete(name)
    else next.set(name, String(out))
  }
  return next
}

export function countActive(f) {
  return (
    f.brands.length + f.tags.length + f.cats.length + (f.sub ? 1 : 0) + (f.inStock ? 1 : 0) + (f.deals ? 1 : 0) +
    (f.min !== null || f.max !== null ? 1 : 0)
  )
}

/** Simple relevance search: every word must appear somewhere in the product. */
export function matchesQuery(product, q) {
  if (!q) return true
  const haystack = `${product.name} ${product.brand} ${product.category} ${product.subcategory} ${product.tags.join(' ')} ${product.description}`.toLowerCase()
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    // Each word must match the *start* of a word, so "avo" finds avocados
    // but not "flavour". A trailing s is dropped so plurals still match.
    .every((word) => new RegExp(`(^|[^a-z])${word.replace(/s$/, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(haystack))
}

/**
 * "Scope" = what the page is about (an aisle or a search).
 * Facet counts and the price range are taken from the scope, so the sidebar
 * never offers a brand that this page doesn't stock.
 */
export function scopeProducts(products, { category, q }) {
  return products.filter((p) => (!category || p.category === category) && matchesQuery(p, q))
}

export function applyFilters(scope, f) {
  return scope.filter((p) => {
    if (f.sub && subSlug(p.subcategory) !== f.sub) return false
    if (f.cats.length && !f.cats.includes(p.category)) return false
    if (f.brands.length && !f.brands.includes(p.brand)) return false
    if (f.tags.length && !f.tags.some((t) => p.tags.includes(t))) return false
    if (f.inStock && getAvailability(p) === 'out-of-stock') return false
    if (f.deals && !(p.originalPrice && p.originalPrice > p.price)) return false
    if (f.min !== null && p.price < f.min) return false
    if (f.max !== null && p.price > f.max) return false
    return true
  })
}

export function sortProducts(items, sort) {
  const out = [...items]
  const soldOutLast = (a, b) => (a.stock === 0) - (b.stock === 0)
  const by = {
    featured: (a, b) => soldOutLast(a, b) || b.featured - a.featured || b.reviews - a.reviews,
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    discount: (a, b) => discountPercent(b.price, b.originalPrice) - discountPercent(a.price, a.originalPrice),
    rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
    name: (a, b) => a.name.localeCompare(b.name),
  }
  return out.sort(by[sort] ?? by.featured)
}

/** value -> number of scope products having it, for "Clover (3)" style counts. */
export function facetCounts(scope, getValues) {
  const counts = new Map()
  for (const p of scope) {
    for (const v of [].concat(getValues(p))) counts.set(v, (counts.get(v) ?? 0) + 1)
  }
  return counts
}

export function priceBounds(scope) {
  if (!scope.length) return { low: 0, high: 0 }
  const prices = scope.map((p) => p.price)
  return { low: Math.floor(Math.min(...prices)), high: Math.ceil(Math.max(...prices)) }
}

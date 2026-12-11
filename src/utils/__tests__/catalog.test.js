import { describe, expect, it } from 'vitest'
import { products } from '../../data/products'
import { applyFilters, matchesQuery, readFilters, scopeProducts, sortProducts, writeFilters } from '../catalog'
import { highlightParts, searchCategories, searchProducts } from '../search'

const filters = (query) => readFilters(new URLSearchParams(query))

describe('URL filters', () => {
  it('reads defaults from an empty URL', () => {
    expect(filters('')).toMatchObject({ q: '', sort: 'featured', brands: [], min: null, max: null, inStock: false })
  })

  it('ignores an unknown sort', () => {
    expect(filters('sort=hacker').sort).toBe('featured')
  })

  it('round-trips through the URL', () => {
    const params = writeFilters(new URLSearchParams(), { brands: ['Clover', 'Fairview'], inStock: true, max: 100, sort: 'price-asc' })
    expect(params.toString()).toBe('brand=Clover%2CFairview&stock=in&max=100&sort=price-asc')
    expect(filters(params)).toMatchObject({ brands: ['Clover', 'Fairview'], inStock: true, max: 100, sort: 'price-asc' })
  })

  it('drops empty values and the default sort', () => {
    const params = writeFilters(new URLSearchParams('brand=Clover&sort=rating'), { brands: [], sort: 'featured' })
    expect(params.toString()).toBe('')
  })
})

describe('catalogue', () => {
  it('has unique product ids', () => {
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length)
  })

  it('filters by price range and stock', () => {
    const out = applyFilters(products, filters('min=50&max=100&stock=in'))
    expect(out.length).toBeGreaterThan(0)
    expect(out.every((p) => p.price >= 50 && p.price <= 100 && p.stock > 0)).toBe(true)
  })

  it('deals filter keeps only discounted products', () => {
    const out = applyFilters(products, filters('filter=deals'))
    expect(out.every((p) => p.originalPrice > p.price)).toBe(true)
  })

  it('sorts by price both ways', () => {
    const asc = sortProducts(products, 'price-asc').map((p) => p.price)
    expect(asc).toEqual([...asc].sort((a, b) => a - b))
    expect(sortProducts(products, 'price-desc')[0].price).toBe(Math.max(...asc))
  })

  it('puts sold-out products last on "featured"', () => {
    const sorted = sortProducts(products, 'featured')
    const firstSoldOut = sorted.findIndex((p) => p.stock === 0)
    if (firstSoldOut !== -1) expect(sorted.slice(firstSoldOut).every((p) => p.stock === 0)).toBe(true)
  })

  it('scopes to a category', () => {
    expect(scopeProducts(products, { category: 'dairy-eggs', q: '' }).every((p) => p.category === 'dairy-eggs')).toBe(true)
  })
})

describe('search', () => {
  it('matches the start of words only ("avo" ≠ "flavour")', () => {
    const avo = searchProducts(products, 'avo')
    expect(avo.length).toBeGreaterThan(0)
    expect(avo.every((p) => /\bavo/i.test(`${p.name} ${p.description} ${p.tags} ${p.subcategory} ${p.brand} ${p.category}`))).toBe(true)
  })

  it('handles plurals', () => {
    expect(matchesQuery(products.find((p) => /banana/i.test(p.name)), 'bananas')).toBe(true)
  })

  it('ranks name matches first', () => {
    expect(searchProducts(products, 'milk')[0].name).toMatch(/milk/i)
  })

  it('is safe with regex characters', () => {
    expect(() => searchProducts(products, '(*+?[')).not.toThrow()
  })

  it('returns nothing for an empty query', () => {
    expect(searchProducts(products, '   ')).toEqual([])
    expect(searchCategories('')).toEqual([])
  })

  it('finds aisles', () => {
    expect(searchCategories('dairy').map((c) => c.slug)).toContain('dairy-eggs')
  })

  it('splits text for <mark> highlighting', () => {
    expect(highlightParts('Fresh Full Cream Milk', 'milk')).toEqual([
      { text: 'Fresh Full Cream ', match: false },
      { text: 'Milk', match: true },
    ])
  })
})

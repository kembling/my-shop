import { categories } from '../data/categories'
import { matchesQuery } from './catalog'

/**
 * Relevance scoring for search. A product must contain every word
 * somewhere (matchesQuery); the score then ranks *where* it matched:
 * a name that starts with the query beats a word buried in the description.
 */
export function scoreProduct(p, q) {
  const query = q.trim().toLowerCase()
  const name = p.name.toLowerCase()
  const words = query.split(/\s+/).filter(Boolean)
  let score = 0
  if (name.startsWith(query)) score += 100
  else if (name.includes(query)) score += 60
  for (const w of words) {
    const stem = w.replace(/s$/, '')
    if (new RegExp(`\\b${escapeRegExp(stem)}`).test(name)) score += 25
    if (p.brand.toLowerCase().includes(stem)) score += 15
    if (`${p.category} ${p.subcategory}`.toLowerCase().includes(stem)) score += 10
    if (p.tags.some((t) => t.includes(stem))) score += 8
  }
  return score + p.rating // tiny tie-breaker toward better-rated products
}

export function searchProducts(products, q) {
  if (!q.trim()) return []
  return products
    .filter((p) => matchesQuery(p, q))
    .map((p) => ({ p, s: scoreProduct(p, q) }))
    .sort((a, b) => b.s - a.s || b.p.reviews - a.p.reviews)
    .map(({ p }) => p)
}

export function searchCategories(q) {
  const query = q.trim().toLowerCase()
  if (!query) return []
  return categories.filter(
    (c) =>
      c.name.toLowerCase().includes(query) ||
      c.short.toLowerCase().includes(query) ||
      c.subcategories.some((s) => s.toLowerCase().includes(query))
  )
}

export function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * Splits text into [{ text, match }] parts so the matching words can be
 * wrapped in <mark>, without ever using dangerouslySetInnerHTML.
 */
export function highlightParts(text, q) {
  const words = q.trim().split(/\s+/).filter(Boolean).map((w) => escapeRegExp(w.replace(/s$/i, '')))
  if (!words.length) return [{ text, match: false }]
  const re = new RegExp(`(${words.join('|')})`, 'gi')
  return text
    .split(re)
    .filter(Boolean)
    .map((part) => ({ text: part, match: words.some((w) => new RegExp(`^${w}$`, 'i').test(part)) }))
}

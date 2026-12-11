import { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Clock, Search, TrendingUp, X } from 'lucide-react'
import { categories, popularSearches } from '../../data/categories'
import { isPhoto, products } from '../../data/products'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { highlightParts, searchCategories, searchProducts } from '../../utils/search'
import { formatCurrency } from '../../utils/formatCurrency'
import { STORAGE_KEYS } from '../../utils/constants'
import { cn } from '../../utils/cn'

function Highlight({ text, query }) {
  return highlightParts(text, query).map((part, i) =>
    part.match ? (
      <mark key={i} className="rounded-sm bg-lime-200 text-forest-900">
        {part.text}
      </mark>
    ) : (
      <span key={i}>{part.text}</span>
    )
  )
}

/**
 * Header search with live suggestions.
 *
 * - Empty field: recent searches, popular searches and aisles.
 * - While typing: matching aisles, the top 6 products (with the matched
 *   words highlighted) and "See all N results".
 * - Keyboard: Up/Down move through suggestions, Enter opens one (or runs
 *   the search), Escape closes. ARIA combobox roles describe this to
 *   screen readers.
 *
 * useDeferredValue lets React render the keystroke in the input first and
 * the (heavier) suggestion list a moment later, keeping typing smooth.
 */
export default function SearchBar({ className }) {
  const navigate = useNavigate()
  const { pathname, search } = useLocation()
  const urlQuery = pathname === '/shop' ? (new URLSearchParams(search).get('q') ?? '') : ''
  return <SearchBox key={urlQuery} initialQuery={urlQuery} navigate={navigate} className={className} />
}

// Remounted (via key) whenever the URL's ?q= changes, so the field always
// shows the search the results page is displaying.
function SearchBox({ initialQuery, navigate, className }) {
  const [query, setQuery] = useState(initialQuery)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const [recent, setRecent] = useLocalStorage(STORAGE_KEYS.recentSearches, [])
  const deferred = useDeferredValue(query)
  const wrapperRef = useRef(null)
  const inputRef = useRef(null)
  const listId = useId()

  const term = deferred.trim()
  const productHits = useMemo(() => searchProducts(products, term), [term])
  const aisleHits = useMemo(() => searchCategories(term).slice(0, 3), [term])

  // Flat list of selectable options, in on-screen order, for keyboard use.
  const options = useMemo(() => {
    if (!term) {
      return [
        ...recent.map((r) => ({ type: 'term', value: r })),
        ...popularSearches.map((r) => ({ type: 'term', value: r })),
      ]
    }
    return [
      ...aisleHits.map((c) => ({ type: 'aisle', value: c })),
      ...productHits.slice(0, 6).map((p) => ({ type: 'product', value: p })),
      ...(productHits.length ? [{ type: 'all', value: term }] : []),
    ]
  }, [term, recent, aisleHits, productHits])

  useEffect(() => {
    if (!open) return
    function onPointerDown(e) {
      if (!wrapperRef.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  function remember(q) {
    setRecent((list) => [q, ...list.filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, 5))
  }

  function close() {
    setOpen(false)
    setActive(-1)
    inputRef.current?.blur()
  }

  function runSearch(raw) {
    const q = raw.trim()
    if (!q) {
      inputRef.current?.focus()
      return
    }
    remember(q)
    setQuery(q)
    close()
    navigate(`/shop?q=${encodeURIComponent(q)}`)
  }

  function choose(option) {
    if (option.type === 'term' || option.type === 'all') return runSearch(option.value)
    if (term) remember(term)
    setQuery('')
    close()
    if (option.type === 'aisle') navigate(`/category/${option.value.slug}`)
    if (option.type === 'product') navigate(`/product/${option.value.id}`)
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') return close()
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setOpen(true)
      setActive((i) => (i + 1) % Math.max(options.length, 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => (i <= 0 ? options.length - 1 : i - 1))
    } else if (e.key === 'Enter' && open && active >= 0 && options[active]) {
      e.preventDefault()
      choose(options[active])
    }
  }

  const optionProps = (index) => ({
    id: `${listId}-${index}`,
    role: 'option',
    'aria-selected': active === index,
    onMouseEnter: () => setActive(index),
    onMouseDown: (e) => e.preventDefault(), // keep focus in the input
    onClick: () => choose(options[index]),
  })

  let index = 0 // running option index while rendering groups

  return (
    <div ref={wrapperRef} className={cn('relative', className)}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          if (active >= 0 && options[active] && open) choose(options[active])
          else runSearch(query)
        }}
        className={cn(
          'flex h-12 items-center rounded-full border bg-white pr-1.5 pl-5 transition-all duration-300',
          open ? 'border-forest-500 shadow-lift ring-4 ring-forest-500/10' : 'border-ink-200 shadow-soft hover:border-ink-300'
        )}
      >
        <Search className="h-4.5 w-4.5 shrink-0 text-ink-400" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setActive(-1)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="Search avocados, rooibos, salmon…"
          aria-label="Search products"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          autoComplete="off"
          className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery('')
              setActive(-1)
              inputRef.current?.focus()
            }}
            className="mr-1 rounded-full p-1.5 text-ink-400 hover:bg-ink-100 hover:text-ink-700"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        <button type="submit" className="h-9 rounded-full bg-forest-900 px-5 text-sm font-semibold text-cream-50 transition hover:bg-forest-700">
          Search
        </button>
      </form>

      <AnimatePresence>
        {open && (
          <motion.div
            id={listId}
            role="listbox"
            aria-label="Search suggestions"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-[calc(100%+0.5rem)] z-50 max-h-[70vh] overflow-y-auto rounded-3xl border border-ink-100 bg-white p-3 shadow-lift sm:p-4"
          >
            {!term ? (
              <>
                {recent.length > 0 && (
                  <div className="mb-4 px-1">
                    <div className="mb-2 flex items-center justify-between">
                      <p className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-400 uppercase">
                        <Clock className="h-3.5 w-3.5" /> Recent searches
                      </p>
                      <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => setRecent([])} className="text-xs font-semibold text-ink-400 hover:text-forest-900">
                        Clear
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {recent.map((r) => {
                        const i = index++
                        return (
                          <button key={`r-${r}`} type="button" {...optionProps(i)} className={cn('rounded-full px-3.5 py-1.5 text-sm text-forest-900 ring-1 ring-ink-200 transition', active === i ? 'bg-lime-200 ring-lime-300' : 'bg-white')}>
                            {r}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}
                <div className="px-1">
                  <p className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-400 uppercase">
                    <TrendingUp className="h-3.5 w-3.5" /> Popular right now
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {popularSearches.map((r) => {
                      const i = index++
                      return (
                        <button key={`p-${r}`} type="button" {...optionProps(i)} className={cn('rounded-full px-3.5 py-1.5 text-sm text-forest-900 transition', active === i ? 'bg-lime-200' : 'bg-cream-100')}>
                          {r}
                        </button>
                      )
                    })}
                  </div>
                </div>
                <p className="mt-5 mb-1 px-1 text-xs font-semibold tracking-wider text-ink-400 uppercase">Jump to an aisle</p>
                <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
                  {categories.slice(0, 6).map((c) => (
                    <Link
                      key={c.slug}
                      to={`/category/${c.slug}`}
                      onClick={close}
                      className="group flex items-center gap-2.5 rounded-xl p-2 transition hover:bg-cream-100"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: c.tint }}>
                        <c.icon className="h-4 w-4 text-forest-800" />
                      </span>
                      <span className="flex-1 truncate text-sm text-ink-700">{c.short}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-ink-300 transition group-hover:text-forest-700" />
                    </Link>
                  ))}
                </div>
              </>
            ) : options.length === 0 ? (
              <div className="px-3 py-8 text-center">
                <p className="text-sm font-semibold text-forest-900">No matches for “{term}”</p>
                <p className="mt-1 text-xs text-ink-500">Try a broader word, like “milk”, “bread” or “chicken”.</p>
              </div>
            ) : (
              <>
                {aisleHits.length > 0 && (
                  <div className="mb-2">
                    <p className="mb-1 px-2 text-xs font-semibold tracking-wider text-ink-400 uppercase">Aisles</p>
                    {aisleHits.map((c) => {
                      const i = index++
                      return (
                        <div key={c.slug} {...optionProps(i)} className={cn('flex cursor-pointer items-center gap-3 rounded-2xl p-2', active === i && 'bg-cream-100')}>
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: c.tint }}>
                            <c.icon className="h-4 w-4 text-forest-800" />
                          </span>
                          <span className="flex-1 text-sm text-ink-800">
                            <Highlight text={c.name} query={term} />
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-ink-300" />
                        </div>
                      )
                    })}
                  </div>
                )}

                <p className="mb-1 px-2 text-xs font-semibold tracking-wider text-ink-400 uppercase">Products</p>
                {productHits.slice(0, 6).map((p) => {
                  const i = index++
                  return (
                    <div key={p.id} {...optionProps(i)} className={cn('flex cursor-pointer items-center gap-3 rounded-2xl p-2 transition', active === i && 'bg-cream-100')}>
                      <img loading="lazy" decoding="async"
                        src={p.image}
                        alt=""
                        className={cn('h-12 w-12 shrink-0 rounded-xl bg-cream-100', isPhoto(p) ? 'object-cover' : 'object-contain p-1 mix-blend-multiply')}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-forest-900">
                          <Highlight text={p.name} query={term} />
                        </span>
                        <span className="block truncate text-xs text-ink-500">
                          {p.brand} · {p.weight}
                          {p.stock === 0 && <span className="ml-1 font-semibold text-tomato-500">· Sold out</span>}
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block text-sm font-bold text-forest-900 tabular-nums">{formatCurrency(p.price)}</span>
                        {p.originalPrice > p.price && (
                          <span className="block text-xs text-ink-400 tabular-nums line-through">{formatCurrency(p.originalPrice)}</span>
                        )}
                      </span>
                    </div>
                  )
                })}

                {productHits.length > 0 &&
                  (() => {
                    const i = index++
                    return (
                      <div
                        {...optionProps(i)}
                        className={cn(
                          'mt-2 flex cursor-pointer items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition',
                          active === i ? 'bg-forest-900 text-cream-50' : 'bg-forest-50 text-forest-900'
                        )}
                      >
                        See all {productHits.length} result{productHits.length === 1 ? '' : 's'} for “{term}”
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    )
                  })()}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

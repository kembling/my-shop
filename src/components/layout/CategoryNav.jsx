import { useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BadgePercent, ChevronDown, ChevronRight, LayoutGrid } from 'lucide-react'
import { categories, subSlug } from '../../data/categories'
import { cn } from '../../utils/cn'

/**
 * Desktop aisle navigation.
 * - "All aisles" opens a department mega menu on hover (after a short
 *   pause, so sweeping past it doesn't flash it open) or on click.
 * - The chip row links straight to each category page.
 * - `collapsed` (scrolling down) slides the row away to give products room.
 *
 * The nav is absolutely positioned under the sticky header and hides with
 * transform + opacity only. Animating its height instead would change the
 * header's height, shift the page, nudge the scroll position and re-trigger
 * the collapse: a feedback loop that made the header shake.
 */
export default function CategoryNav({ collapsed, scrolled }) {
  const [open, setOpen] = useState(false)
  const [activeSlug, setActiveSlug] = useState(categories[0].slug)
  const closeTimer = useRef(null)
  const openTimer = useRef(null)
  const active = categories.find((c) => c.slug === activeSlug)
  const hidden = collapsed && !open

  const show = () => {
    clearTimeout(closeTimer.current)
    clearTimeout(openTimer.current)
    setOpen(true)
  }
  // Hover intent: only open if the pointer rests on the button briefly,
  // so sweeping past it on the way to the header doesn't flash the menu.
  const showSoon = () => {
    clearTimeout(closeTimer.current)
    clearTimeout(openTimer.current)
    openTimer.current = setTimeout(() => setOpen(true), 140)
  }
  const hide = () => {
    clearTimeout(openTimer.current)
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpen(false), 160)
  }
  const close = () => {
    clearTimeout(openTimer.current)
    clearTimeout(closeTimer.current)
    setOpen(false)
  }

  return (
    <nav
      aria-label="Aisles"
      className={cn('absolute inset-x-0 top-full -z-10 hidden lg:block', hidden && 'pointer-events-none')}
      onMouseLeave={hide}
    >
      <motion.div
        initial={false}
        animate={{ y: hidden ? '-100%' : '0%', opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden={hidden}
        className={cn(
          'border-t border-ink-100 bg-cream-50/90 backdrop-blur-xl transition-shadow duration-300',
          scrolled && 'shadow-[0_8px_30px_-12px_rgb(15_42_29/0.18)]'
        )}
      >
        <div className="container-page flex h-14 items-center gap-3">
          <button
            type="button"
            onMouseEnter={showSoon}
            onClick={() => (open ? close() : show())}
            aria-expanded={open}
            className={cn(
              'flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition',
              open ? 'bg-forest-900 text-cream-50' : 'bg-lime-300 text-forest-900 hover:bg-lime-400'
            )}
          >
            <LayoutGrid className="h-4 w-4" />
            All aisles
            <ChevronDown className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} />
          </button>

          <div className="relative min-w-0 flex-1">
            <ul className="no-scrollbar flex items-center gap-1 overflow-x-auto pr-8">
              {categories.map((c) => (
                <li key={c.slug} className="shrink-0">
                  <NavLink
                    to={`/category/${c.slug}`}
                    onClick={close}
                    className={({ isActive }) =>
                      cn(
                        'flex h-10 items-center gap-2 rounded-full px-3.5 text-sm font-medium transition',
                        isActive ? 'bg-forest-900 text-cream-50' : 'text-ink-700 hover:bg-forest-50 hover:text-forest-900'
                      )
                    }
                  >
                    <c.icon className="h-4 w-4 opacity-80" strokeWidth={1.8} />
                    {c.short}
                  </NavLink>
                </li>
              ))}
            </ul>
            {/* fade hint that the row scrolls */}
            <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-cream-50 to-transparent" />
          </div>

          <Link
            to="/shop?filter=deals"
            className="flex h-10 shrink-0 items-center gap-2 rounded-full bg-tomato-50 px-4 text-sm font-semibold text-tomato-500 transition hover:bg-tomato-500 hover:text-white"
          >
            <BadgePercent className="h-4 w-4" />
            Specials
          </Link>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            onMouseEnter={show}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full z-40 border-t border-ink-100 bg-cream-50 shadow-lift"
          >
            <div className="container-page grid grid-cols-[280px_1fr_340px] gap-8 py-8">
              {/* Departments */}
              <ul className="space-y-0.5 border-r border-ink-100 pr-6">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      to={`/category/${c.slug}`}
                      onMouseEnter={() => setActiveSlug(c.slug)}
                      onFocus={() => setActiveSlug(c.slug)}
                      onClick={close}
                      className={cn(
                        'flex items-center gap-3 rounded-xl px-3 py-1.5 text-sm transition',
                        c.slug === activeSlug ? 'bg-white font-semibold text-forest-900 shadow-soft' : 'text-ink-600 hover:text-forest-900'
                      )}
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg" style={{ background: c.tint }}>
                        <c.icon className="h-3.5 w-3.5 text-forest-800" />
                      </span>
                      <span className="flex-1">{c.name}</span>
                      <ChevronRight className={cn('h-4 w-4 transition', c.slug === activeSlug ? 'text-forest-700' : 'text-transparent')} />
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Sub-aisles of the highlighted department */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.18 }}
                  className="py-2"
                >
                  <p className="eyebrow">Department</p>
                  <h3 className="mt-2 text-3xl font-medium">{active.name}</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-500">{active.description}</p>
                  <ul className="mt-6 grid max-w-md grid-cols-2 gap-x-6 gap-y-1">
                    {active.subcategories.map((sub) => (
                      <li key={sub}>
                        <Link
                          to={`/category/${active.slug}?sub=${subSlug(sub)}`}
                          onClick={close}
                          className="group flex items-center justify-between border-b border-ink-100 py-2.5 text-sm text-ink-700 transition hover:text-forest-900"
                        >
                          {sub}
                          <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/category/${active.slug}`}
                    onClick={close}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest-700 hover:text-forest-900"
                  >
                    Shop all {active.short.toLowerCase()} <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              </AnimatePresence>

              {/* Visual tile */}
              <Link
                to={`/category/${active.slug}`}
                onClick={close}
                className="group relative flex h-[360px] flex-col justify-end self-start overflow-hidden rounded-[1.75rem] p-6"
                style={{ background: active.tint }}
              >
                {active.image ? (
                  <img loading="lazy" decoding="async"
                    src={active.image}
                    alt=""
                    className="absolute top-6 left-1/2 h-52 w-[85%] -translate-x-1/2 object-contain drop-shadow-xl transition duration-700 ease-[var(--ease-premium)] group-hover:scale-105"
                  />
                ) : (
                  <active.icon className="absolute top-8 right-8 h-32 w-32 text-forest-900/10" strokeWidth={1.2} />
                )}
                <span className="relative inline-flex w-fit rounded-full bg-forest-900 px-3 py-1 text-xs font-semibold text-lime-300">
                  This week
                </span>
                <span className="relative mt-3 font-display text-2xl leading-tight text-forest-900">
                  Fresh {active.short.toLowerCase()} deals, picked for you
                </span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

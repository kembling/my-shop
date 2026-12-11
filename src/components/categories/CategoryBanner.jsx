import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BadgePercent, Clock, Package } from 'lucide-react'
import Breadcrumbs from '../common/Breadcrumbs'
import { isPhoto } from '../../data/products'
import { cn } from '../../utils/cn'

const ease = [0.22, 1, 0.36, 1]

/**
 * Editorial header for an aisle or for the whole shop.
 * - Aisles with a cut-out show it floating on the aisle's tint.
 * - Otherwise a fanned collage of the aisle's best product photos.
 * `chips` are quick links (sub-aisles or aisles) under the copy.
 */
export default function CategoryBanner({ eyebrow, title, description, crumbs, tint, image, collage = [], stats, chips = [], dark = false }) {
  return (
    <section
      className={cn('grain relative overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-12', dark ? 'bg-forest-900 text-cream-50' : 'text-forest-900')}
      style={dark ? undefined : { background: tint }}
    >
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/30 blur-3xl" />

      <div className="relative grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
          <Breadcrumbs items={crumbs} className={cn(dark && '[&_a]:text-cream-200/70 [&_a:hover]:text-cream-50 [&_ol]:text-cream-200/70 [&_span[aria-current]]:text-cream-50')} />
          {eyebrow && <p className={cn('eyebrow mt-6', dark && 'text-lime-300!')}>{eyebrow}</p>}
          <h1 className={cn('display-lg mt-3', dark && 'text-cream-50!')}>{title}</h1>
          {description && <p className={cn('mt-4 max-w-xl text-base leading-relaxed', dark ? 'text-cream-200/80' : 'text-ink-600')}>{description}</p>}

          {stats && (
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { icon: Package, text: `${stats.count} products` },
                stats.deals > 0 && { icon: BadgePercent, text: `${stats.deals} on special` },
                { icon: Clock, text: 'Delivered in 60 min' },
              ]
                .filter(Boolean)
                .map(({ icon: Icon, text }) => (
                  <span
                    key={text}
                    className={cn('inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold', dark ? 'bg-white/10 text-cream-50' : 'bg-white/70 text-forest-900')}
                  >
                    <Icon className={cn('h-3.5 w-3.5', dark ? 'text-lime-300' : 'text-forest-500')} /> {text}
                  </span>
                ))}
            </div>
          )}

          {chips.length > 0 && (
            <div className="no-scrollbar -mx-6 mt-7 flex gap-2 overflow-x-auto px-6 sm:mx-0 sm:flex-wrap sm:px-0">
              {chips.map((c) => (
                <Link
                  key={c.to}
                  to={c.to}
                  className={cn(
                    'shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition',
                    c.active
                      ? dark ? 'bg-lime-300 text-forest-900' : 'bg-forest-900 text-cream-50'
                      : dark ? 'bg-white/10 text-cream-50 hover:bg-white/20' : 'bg-white text-forest-900 shadow-soft hover:bg-forest-50'
                  )}
                >
                  {c.label}
                </Link>
              ))}
            </div>
          )}
        </motion.div>

        <div className="relative hidden h-72 lg:block">
          {image ? (
            <motion.img
              src={image}
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, -10, 0] }}
              transition={{ opacity: { duration: 0.8 }, scale: { duration: 0.8, ease }, rotate: { duration: 0.8, ease }, y: { duration: 6, repeat: Infinity, ease: 'easeInOut' } }}
              className="absolute inset-0 m-auto h-full w-full object-contain drop-shadow-2xl"
            />
          ) : (
            collage.slice(0, 3).map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30, rotate: 0 }}
                animate={{ opacity: 1, y: 0, rotate: [-8, 4, -2][i] }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.1, ease }}
                className={cn(
                  'absolute h-48 w-48 overflow-hidden rounded-[1.75rem] bg-white shadow-lift ring-4',
                  dark ? 'ring-forest-800' : 'ring-white',
                  ['top-6 left-[4%]', 'top-0 left-[34%] z-10', 'top-16 right-[2%]'][i]
                )}
              >
                <img
                  src={p.image}
                  alt=""
                  className={isPhoto(p) ? 'h-full w-full object-cover' : 'h-full w-full object-contain p-4'}
                />
              </motion.div>
            ))
          )}
        </div>
      </div>
    </section>
  )
}

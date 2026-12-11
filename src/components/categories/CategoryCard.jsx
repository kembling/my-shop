import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '../../utils/cn'

/**
 * Category tile: tinted panel, editorial name, short line, and the aisle's
 * cut-out drifting in from the corner. `size="lg"` is the hero tile of the
 * bento grid and shows the description and sub-aisles.
 */
export default function CategoryCard({ category, size = 'md', index = 0, className }) {
  const large = size === 'lg'
  const wide = size === 'wide'
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className={cn('h-full', className)}
    >
      <Link
        to={`/category/${category.slug}`}
        className="group relative flex h-full min-h-44 flex-col overflow-hidden rounded-[1.75rem] p-5 transition-shadow duration-500 hover:shadow-lift sm:p-6"
        style={{ background: category.tint }}
      >
        <div className={cn('relative z-10', wide ? 'max-w-[48%]' : 'max-w-[70%]')}>
          <h3 className={cn('leading-tight font-medium', large ? 'text-3xl sm:text-4xl' : 'text-lg sm:text-xl')}>{category.name}</h3>
          <p className={cn('mt-1.5 text-ink-600', large ? 'max-w-xs text-sm leading-relaxed sm:text-base' : 'line-clamp-2 hidden text-xs sm:block')}>
            {category.description}
          </p>
          {large && (
            <div className="mt-4 hidden flex-wrap gap-1.5 sm:flex">
              {category.subcategories.map((s) => (
                <span key={s} className="rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-forest-900">
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>

        <span
          className={cn(
            'relative z-10 mt-auto flex items-center justify-center rounded-full bg-white text-forest-900 shadow-soft transition-all duration-500 ease-[var(--ease-premium)] group-hover:bg-forest-900 group-hover:text-lime-300',
            large ? 'h-12 w-12' : 'h-10 w-10'
          )}
        >
          <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
        </span>

        {category.image ? (
          <img
            src={category.image}
            alt=""
            loading="lazy"
            className={cn(
              'pointer-events-none absolute object-contain drop-shadow-xl transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-110 group-hover:-rotate-3',
              large ? '-right-6 -bottom-6 w-[68%] sm:w-[62%]' : wide ? 'right-0 -bottom-4 h-[115%] max-w-[55%] w-auto' : '-right-3 -bottom-3 w-[58%] mix-blend-multiply'
            )}
          />
        ) : (
          <category.icon
            className="absolute -right-4 -bottom-4 h-32 w-32 text-forest-900/10 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6"
            strokeWidth={1.2}
          />
        )}
      </Link>
    </motion.div>
  )
}

import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

// Editorial section title used across the site: eyebrow, headline, intro
// and an optional action (e.g. a "View all" button) on the right.
export default function SectionHeading({ eyebrow, title, description, action, align = 'left', className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between',
        align === 'center' && 'items-center text-center md:flex-col md:items-center',
        className
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="display-md">{title}</h2>
        {description && <p className="mt-3 text-base leading-relaxed text-ink-500">{description}</p>}
      </div>
      {action}
    </motion.div>
  )
}

import { AnimatePresence, motion } from 'framer-motion'
import { Check, Pencil } from 'lucide-react'
import { cn } from '../../utils/cn'

/**
 * One collapsible checkout step.
 * status: 'active' shows the form, 'done' shows a summary with Edit,
 * 'upcoming' shows just the greyed-out title.
 */
export default function CheckoutStep({ number, title, status, summary, onEdit, children }) {
  const done = status === 'done'
  const active = status === 'active'
  return (
    <section
      aria-current={active ? 'step' : undefined}
      className={cn('rounded-[1.75rem] bg-white p-5 transition-shadow sm:p-7', active ? 'shadow-lift ring-1 ring-forest-500/20' : 'shadow-soft')}
    >
      <header className="flex items-center gap-4">
        <span
          className={cn(
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors',
            done ? 'bg-forest-900 text-lime-300' : active ? 'bg-lime-300 text-forest-900' : 'bg-ink-100 text-ink-400'
          )}
        >
          {done ? <Check className="h-4.5 w-4.5" strokeWidth={3} /> : number}
        </span>
        <h2 className={cn('flex-1 font-sans text-lg font-bold', status === 'upcoming' ? 'text-ink-400' : 'text-forest-900')}>{title}</h2>
        {done && onEdit && (
          <button type="button" onClick={onEdit} className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-forest-700 transition hover:bg-cream-100">
            <Pencil className="h-3.5 w-3.5" /> Edit
          </button>
        )}
      </header>
      <AnimatePresence initial={false} mode="wait">
        {active && (
          <motion.div
            key="form"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-6">{children}</div>
          </motion.div>
        )}
        {done && summary && (
          <motion.div key="summary" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-3 pl-13 text-sm text-ink-600">
            {summary}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

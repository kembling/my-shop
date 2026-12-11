import { motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import { Check, Loader2 } from 'lucide-react'
import { cn } from '../../utils/cn'

const STAGES = ['Checking your trolley', 'Confirming your slot', 'Processing payment']

// Full-screen "please wait" while the simulated payment runs.
export default function PlacingOrder({ stage }) {
  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="alertdialog"
      aria-modal="true"
      aria-label="Placing your order"
      className="fixed inset-0 z-[95] flex items-center justify-center bg-forest-950/70 p-6 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.92, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="w-full max-w-sm rounded-[2rem] bg-cream-50 p-8 text-center shadow-lift"
      >
        <div className="relative mx-auto h-16 w-16">
          <span className="absolute inset-0 animate-ping rounded-full bg-lime-300/60" />
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-forest-900">
            <Loader2 className="h-7 w-7 animate-spin text-lime-300" />
          </span>
        </div>
        <h2 className="mt-6 text-2xl font-medium">Placing your order</h2>
        <p className="mt-1 text-sm text-ink-500">Please don’t close this page.</p>
        <ol className="mt-6 space-y-3 text-left text-sm" aria-live="polite">
          {STAGES.map((label, i) => (
            <li key={label} className={cn('flex items-center gap-3 transition-colors', i <= stage ? 'text-forest-900' : 'text-ink-300')}>
              <span className={cn('flex h-6 w-6 items-center justify-center rounded-full', i < stage ? 'bg-forest-900 text-lime-300' : i === stage ? 'bg-lime-300' : 'bg-ink-100')}>
                {i < stage ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i === stage ? <Loader2 className="h-3.5 w-3.5 animate-spin text-forest-900" /> : null}
              </span>
              {label}
            </li>
          ))}
        </ol>
      </motion.div>
    </motion.div>,
    document.body
  )
}

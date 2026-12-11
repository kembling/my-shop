import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { cn } from '../../utils/cn'

/**
 * − qty + control. At quantity 1 the minus becomes a bin icon when
 * `removable` is set, which is how most grocery apps signal "this removes it".
 */
export default function QuantityStepper({ value, onChange, max = 99, min = 1, removable = false, size = 'md', tone = 'lime', className }) {
  const sizes = {
    sm: { wrap: 'h-9', btn: 'w-9', icon: 'h-3.5 w-3.5', text: 'text-sm min-w-6' },
    md: { wrap: 'h-11', btn: 'w-11', icon: 'h-4 w-4', text: 'text-base min-w-8' },
    lg: { wrap: 'h-14', btn: 'w-14', icon: 'h-4.5 w-4.5', text: 'text-lg min-w-10' },
  }[size]
  const tones = {
    lime: 'bg-lime-300 text-forest-900',
    white: 'bg-white text-forest-900 ring-1 ring-ink-200',
  }
  const showBin = removable && value <= 1
  const atMax = value >= max

  return (
    <div className={cn('inline-flex items-center rounded-full font-semibold', sizes.wrap, tones[tone], className)}>
      <motion.button
        type="button"
        whileTap={{ scale: 0.85 }}
        onClick={() => onChange(value - 1)}
        disabled={!removable && value <= min}
        aria-label={showBin ? 'Remove from trolley' : 'Decrease quantity'}
        className={cn('flex h-full items-center justify-center rounded-full transition hover:bg-black/5 disabled:opacity-40', sizes.btn)}
      >
        {showBin ? <Trash2 className={sizes.icon} /> : <Minus className={sizes.icon} />}
      </motion.button>
      <span className={cn('relative overflow-hidden text-center tabular-nums', sizes.text)} aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="block"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </span>
      <motion.button
        type="button"
        whileTap={{ scale: 0.85 }}
        onClick={() => onChange(value + 1)}
        disabled={atMax}
        aria-label="Increase quantity"
        title={atMax ? 'No more stock available' : undefined}
        className={cn('flex h-full items-center justify-center rounded-full transition hover:bg-black/5 disabled:opacity-40', sizes.btn)}
      >
        <Plus className={sizes.icon} />
      </motion.button>
    </div>
  )
}

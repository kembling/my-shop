import { AnimatePresence, motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useEscapeKey } from '../../hooks/useEscapeKey'
import { cn } from '../../utils/cn'

/**
 * Centered dialog on desktop, bottom sheet on mobile.
 * createPortal renders it into <body>, outside the header's stacking
 * context, so it always sits above everything else on the page.
 */
export default function Modal({ open, onClose, title, description, children, className }) {
  useLockBodyScroll(open)
  useEscapeKey(open, onClose)

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            className="absolute inset-0 bg-forest-950/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className={cn(
              'relative max-h-[90vh] w-full overflow-y-auto rounded-t-[2rem] bg-cream-50 p-6 shadow-lift sm:max-w-lg sm:rounded-[2rem] sm:p-8',
              className
            )}
          >
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-ink-200 sm:hidden" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-5 right-5 rounded-full bg-white p-2 text-ink-600 shadow-soft transition hover:rotate-90 hover:text-forest-900"
            >
              <X className="h-4 w-4" />
            </button>
            {title && <h2 className="pr-10 text-2xl font-medium">{title}</h2>}
            {description && <p className="mt-1.5 text-sm text-ink-500">{description}</p>}
            <div className={cn(title && 'mt-6')}>{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  )
}

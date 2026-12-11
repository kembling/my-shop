import { AnimatePresence, motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useEscapeKey } from '../../hooks/useEscapeKey'
import { cn } from '../../utils/cn'

// Slide-in panel used for the mobile menu, the cart and mobile filters.
export default function Drawer({ open, onClose, side = 'left', label, children, className }) {
  useLockBodyScroll(open)
  useEscapeKey(open, onClose)
  const offset = side === 'left' ? '-100%' : '100%'

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80]">
          <motion.div
            className="absolute inset-0 bg-forest-950/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={label}
            initial={{ x: offset }}
            animate={{ x: 0 }}
            exit={{ x: offset }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className={cn(
              'absolute top-0 flex h-full w-[88%] max-w-sm flex-col bg-cream-50 shadow-lift',
              side === 'left' ? 'left-0 rounded-r-[2rem]' : 'right-0 rounded-l-[2rem]',
              className
            )}
          >
            {children}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body
  )
}

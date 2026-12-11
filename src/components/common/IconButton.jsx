import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

// Round icon-only button. `label` is required: screen readers need it
// because there is no visible text.
export default function IconButton({ icon: Icon, label, className, iconClassName, children, ...props }) {
  return (
    <motion.button
      type="button"
      aria-label={label}
      title={label}
      whileTap={{ scale: 0.9 }}
      className={cn(
        'relative inline-flex h-11 w-11 items-center justify-center rounded-full text-forest-900 transition-colors hover:bg-forest-900/5',
        className
      )}
      {...props}
    >
      <Icon className={cn('h-5 w-5', iconClassName)} strokeWidth={1.8} />
      {children}
    </motion.button>
  )
}

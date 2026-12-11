import { motion } from 'framer-motion'
import { PartyPopper, Truck } from 'lucide-react'
import { useCart } from '../../hooks/useStore'
import { formatCurrency } from '../../utils/formatCurrency'
import { cn } from '../../utils/cn'

// "Add R120 more for free delivery" with an animated progress bar.
export default function FreeDeliveryBar({ className }) {
  const { subtotal, freeDeliveryRemaining, freeDeliveryProgress, deliveryFee, count } = useCart()
  const free = freeDeliveryRemaining === 0 || (count > 0 && deliveryFee === 0)
  const Icon = free ? PartyPopper : Truck

  return (
    <div className={cn('rounded-2xl p-4', free ? 'bg-lime-200' : 'bg-white shadow-soft', className)}>
      <div className="flex items-center gap-3 text-sm">
        <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-full', free ? 'bg-forest-900 text-lime-300' : 'bg-lime-200 text-forest-900')}>
          <Icon className="h-4.5 w-4.5" />
        </span>
        <p className="text-ink-700">
          {free ? (
            <strong className="text-forest-900">You’ve unlocked free delivery!</strong>
          ) : (
            <>
              You’re <strong className="text-forest-900">{formatCurrency(freeDeliveryRemaining)}</strong> away from free delivery
            </>
          )}
        </p>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-forest-900/10">
        <motion.div
          className="h-full rounded-full bg-forest-900"
          initial={false}
          animate={{ width: `${free ? 100 : freeDeliveryProgress * 100}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          aria-hidden="true"
        />
      </div>
      <span className="sr-only">{Math.round(Math.min(1, subtotal / 450) * 100)}% of the way to free delivery</span>
    </div>
  )
}

import { formatCurrency } from '../../utils/formatCurrency'
import { cn } from '../../utils/cn'

// Shows the current price and, when discounted, the struck-through original.
export default function Price({ price, originalPrice, size = 'md', className }) {
  const onSale = originalPrice && originalPrice > price
  const sizes = { sm: 'text-base', md: 'text-lg', lg: 'text-3xl' }
  return (
    <div className={cn('flex items-baseline gap-2', className)}>
      <span className={cn('font-bold text-forest-900 tabular-nums', sizes[size])}>{formatCurrency(price)}</span>
      {onSale && <span className="text-sm text-ink-400 tabular-nums line-through">{formatCurrency(originalPrice)}</span>}
    </div>
  )
}

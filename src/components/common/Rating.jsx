import { Star } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function Rating({ value, count, size = 'sm', className }) {
  return (
    <div className={cn('flex items-center gap-1 text-ink-500', size === 'sm' ? 'text-xs' : 'text-sm', className)}>
      <Star className={cn('fill-honey-400 text-honey-400', size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4')} />
      <span className="font-semibold text-ink-800">{value.toFixed(1)}</span>
      {count != null && <span>({count.toLocaleString('en-ZA')})</span>}
    </div>
  )
}

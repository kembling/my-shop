import { cn } from '../../utils/cn'

const tones = {
  sale: 'bg-tomato-500 text-white',
  fresh: 'bg-lime-300 text-forest-900',
  dark: 'bg-forest-900 text-cream-50',
  soft: 'bg-forest-50 text-forest-700',
  honey: 'bg-honey-50 text-[#8a5a00]',
  muted: 'bg-ink-100 text-ink-600',
}

export default function Badge({ tone = 'soft', className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.7rem] font-bold tracking-wide',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  )
}

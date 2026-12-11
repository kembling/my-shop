import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn'

// Original brand mark: a stylised fennel frond inside a rounded tile.
export function LogoMark({ className }) {
  return (
    <svg viewBox="0 0 40 40" className={cn('h-9 w-9', className)} aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="var(--color-forest-900)" />
      <path
        d="M20 31V17m0 0c0-5 3-8 8-9-1 5-3.5 8-8 9Zm0 0c0-5-3-8-8-9 1 5 3.5 8 8 9Zm0 6c3-.4 5.5 1 7 4m-7-4c-3-.4-5.5 1-7 4"
        stroke="var(--color-lime-300)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}

export default function Logo({ inverted = false, className, to = '/' }) {
  return (
    <Link to={to} aria-label="Fennel home" className={cn('group inline-flex items-center gap-2.5', className)}>
      <LogoMark className="transition-transform duration-500 ease-[var(--ease-premium)] group-hover:-rotate-6" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[1.65rem] font-semibold tracking-tight',
            inverted ? 'text-cream-50' : 'text-forest-900'
          )}
        >
          fennel
        </span>
        <span
          className={cn(
            'mt-0.5 text-[0.6rem] font-semibold tracking-[0.28em] uppercase',
            inverted ? 'text-lime-300' : 'text-forest-500'
          )}
        >
          fresh market
        </span>
      </span>
    </Link>
  )
}

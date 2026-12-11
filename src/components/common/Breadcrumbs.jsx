import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'
import { cn } from '../../utils/cn'

/** items: [{ label, to? }]. The last item is the current page (no link). */
export default function Breadcrumbs({ items, className }) {
  return (
    <nav aria-label="Breadcrumb" className={cn('text-sm', className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-ink-500">
        <li>
          <Link to="/" className="flex items-center gap-1 transition hover:text-forest-900" aria-label="Home">
            <Home className="h-3.5 w-3.5" />
          </Link>
        </li>
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-ink-300" />
              {last || !item.to ? (
                <span aria-current={last ? 'page' : undefined} className={cn(last && 'font-semibold text-forest-900')}>
                  {item.label}
                </span>
              ) : (
                <Link to={item.to} className="transition hover:text-forest-900">
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

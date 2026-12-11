import { useMemo, useState } from 'react'
import { Check, MapPin, Search } from 'lucide-react'
import Modal from '../common/Modal'
import { deliveryAreas } from '../../data/deliveryAreas'
import { useToast, useUser } from '../../hooks/useStore'
import { cn } from '../../utils/cn'

// Modal listing the suburbs we deliver to, with a quick filter.
export default function LocationSelector({ open, onClose }) {
  const { location, setLocation } = useUser()
  const { toast } = useToast()
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return deliveryAreas
    return deliveryAreas.filter((a) => `${a.suburb} ${a.city} ${a.code}`.toLowerCase().includes(q))
  }, [query])

  function choose(area) {
    setLocation(area)
    toast({ title: `Delivering to ${area.suburb}`, description: `Express delivery in about ${area.eta} minutes` })
    setQuery('')
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Where should we deliver?"
      description="Prices and delivery slots are shown for your area."
    >
      <label className="relative block">
        <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-400" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search suburb, city or postal code"
          className="input pl-11"
        />
      </label>

      <ul className="mt-4 max-h-72 space-y-1.5 overflow-y-auto pr-1">
        {results.map((area) => {
          const active = area.suburb === location?.suburb
          return (
            <li key={area.suburb}>
              <button
                type="button"
                onClick={() => choose(area)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition',
                  active ? 'border-forest-900 bg-forest-900 text-cream-50' : 'border-transparent bg-white hover:border-forest-200'
                )}
              >
                <span
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-xl',
                    active ? 'bg-lime-300 text-forest-900' : 'bg-forest-50 text-forest-700'
                  )}
                >
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-semibold">{area.suburb}</span>
                  <span className={cn('block text-xs', active ? 'text-cream-200/70' : 'text-ink-500')}>
                    {area.city} · {area.code}
                  </span>
                </span>
                <span className={cn('text-xs font-medium', active ? 'text-lime-300' : 'text-forest-500')}>
                  {active ? <Check className="h-4 w-4" /> : `~${area.eta} min`}
                </span>
              </button>
            </li>
          )
        })}
        {results.length === 0 && (
          <li className="rounded-2xl bg-white p-6 text-center text-sm text-ink-500">
            We don&apos;t deliver to “{query}” yet. We&apos;re expanding fast, so check back soon.
          </li>
        )}
      </ul>
    </Modal>
  )
}

import { useState } from 'react'
import { formatCurrency } from '../../utils/formatCurrency'
import { PRICE_PRESETS } from '../../utils/catalog'
import { cn } from '../../utils/cn'

/**
 * Two-handle price slider with number inputs and quick presets.
 * While dragging, the values live in local "draft" state; the URL (the real
 * filter) only updates when the handle is released, so the grid doesn't
 * re-filter on every pixel. The parent remounts this component with a new
 * `key` when the committed range changes, which resets the draft.
 */
export default function PriceRange({ low, high, min, max, onCommit }) {
  const [draft, setDraft] = useState([min ?? low, max ?? high])
  const [from, to] = draft
  const span = Math.max(1, high - low)
  const pct = (v) => ((v - low) / span) * 100

  const commit = (a = from, b = to) => {
    const nextMin = a <= low ? null : a
    const nextMax = b >= high ? null : b
    if (nextMin !== min || nextMax !== max) onCommit(nextMin, nextMax)
  }

  const setFrom = (v) => setDraft(([, b]) => [Math.min(Number(v), b - 1), b])
  const setTo = (v) => setDraft(([a]) => [a, Math.max(Number(v), a + 1)])

  if (high <= low) return <p className="text-sm text-ink-500">All products are {formatCurrency(low)}.</p>

  return (
    <div>
      <div className="relative mx-2.5 mt-2 h-6">
        <div className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-ink-200" />
        <div
          className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-forest-900"
          style={{ left: `${pct(from)}%`, right: `${100 - pct(to)}%` }}
        />
        <input
          type="range" min={low} max={high} step={1} value={from}
          onChange={(e) => setFrom(e.target.value)}
          onPointerUp={() => commit()} onKeyUp={() => commit()}
          aria-label="Minimum price" className="range-dual"
        />
        <input
          type="range" min={low} max={high} step={1} value={to}
          onChange={(e) => setTo(e.target.value)}
          onPointerUp={() => commit()} onKeyUp={() => commit()}
          aria-label="Maximum price" className="range-dual"
        />
      </div>

      <div className="mt-4 flex items-center gap-2">
        {[
          ['Min', from, setFrom],
          ['Max', to, setTo],
        ].map(([label, value, set]) => (
          <label key={label} className="flex-1">
            <span className="mb-1 block text-[0.7rem] font-semibold text-ink-400 uppercase">{label}</span>
            <span className="flex h-10 items-center rounded-xl border border-ink-200 bg-white px-3 text-sm focus-within:border-forest-500">
              <span className="mr-1 text-ink-400">R</span>
              <input
                type="number" inputMode="numeric" min={low} max={high} value={Math.round(value)}
                onChange={(e) => set(e.target.value)}
                onBlur={() => commit()}
                onKeyDown={(e) => e.key === 'Enter' && commit()}
                className="w-full min-w-0 bg-transparent text-ink-900 tabular-nums focus:outline-none"
              />
            </span>
          </label>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {PRICE_PRESETS.map((p) => {
          const active = (p.min ?? null) === min && (p.max ?? null) === max
          return (
            <button
              key={p.label}
              type="button"
              onClick={() => (active ? onCommit(null, null) : onCommit(p.min, p.max))}
              className={cn(
                'rounded-full px-3 py-1.5 text-xs font-semibold transition',
                active ? 'bg-forest-900 text-cream-50' : 'bg-white text-forest-900 ring-1 ring-ink-200 hover:ring-forest-500'
              )}
            >
              {p.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

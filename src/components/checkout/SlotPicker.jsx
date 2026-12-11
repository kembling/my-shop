import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CalendarDays, DoorOpen, Zap } from 'lucide-react'
import Button from '../common/Button'
import { getSlotDays, getSlotsFor } from '../../utils/delivery'
import { formatCurrency } from '../../utils/formatCurrency'
import { DELIVERY } from '../../utils/constants'
import { cn } from '../../utils/cn'

/**
 * Express (about 60 min) or a scheduled one-hour slot over the next week.
 * `standardFee` is what scheduled delivery costs for this trolley (it may
 * be free); express always costs DELIVERY.expressFee.
 */
export default function SlotPicker({ initial, standardFee, eta, onSubmit }) {
  const now = new Date()
  const expressOpen = now.getHours() >= 8 && now.getHours() < 19
  const days = useMemo(() => getSlotDays(), [])
  const [type, setType] = useState(initial?.type ?? (expressOpen ? 'express' : 'scheduled'))
  const [dayKey, setDayKey] = useState(initial?.dayKey ?? days.find((d) => getSlotsFor(d).some((s) => s.available)).key)
  const [slotId, setSlotId] = useState(initial?.slotId ?? null)
  const [leaveAtDoor, setLeaveAtDoor] = useState(initial?.leaveAtDoor ?? false)
  const [error, setError] = useState(null)

  const day = days.find((d) => d.key === dayKey)
  const slots = getSlotsFor(day)

  function submit() {
    if (type === 'scheduled') {
      const slot = slots.find((s) => s.id === slotId)
      if (!slot) return setError('Choose a delivery slot.')
      return onSubmit({
        type,
        dayKey,
        slotId,
        leaveAtDoor,
        fee: standardFee,
        label: `${day.label}${day.label === 'Today' || day.label === 'Tomorrow' ? '' : ` ${day.sub}`}, ${slot.label}`,
      })
    }
    onSubmit({ type, leaveAtDoor, fee: DELIVERY.expressFee, label: `Express, about ${eta} minutes` })
  }

  const option = (value, Icon, title, text, price, disabled) => (
    <button
      type="button"
      role="radio"
      aria-checked={type === value}
      disabled={disabled}
      onClick={() => {
        setType(value)
        setError(null)
      }}
      className={cn(
        'relative flex flex-1 items-start gap-3 rounded-2xl border-2 p-4 text-left transition disabled:cursor-not-allowed disabled:opacity-50',
        type === value ? 'border-forest-900 bg-forest-50' : 'border-ink-200 bg-white hover:border-forest-500'
      )}
    >
      <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl', type === value ? 'bg-forest-900 text-lime-300' : 'bg-cream-100 text-forest-900')}>
        <Icon className="h-5 w-5" />
      </span>
      <span className="flex-1">
        <span className="flex items-center justify-between gap-2 font-semibold text-forest-900">
          {title}
          <span className="text-sm tabular-nums">{price}</span>
        </span>
        <span className="mt-0.5 block text-xs text-ink-500">{text}</span>
      </span>
    </button>
  )

  return (
    <div className="space-y-6">
      <div role="radiogroup" aria-label="Delivery type" className="flex flex-col gap-3 sm:flex-row">
        {option('express', Zap, 'Express', expressOpen ? `At your door in about ${eta} min` : 'Available 08:00–19:00', formatCurrency(DELIVERY.expressFee), !expressOpen)}
        {option('scheduled', CalendarDays, 'Choose a slot', 'Pick a one-hour window this week', standardFee === 0 ? 'Free' : formatCurrency(standardFee), false)}
      </div>

      {type === 'scheduled' && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
            {days.map((d) => {
              const open = getSlotsFor(d).filter((s) => s.available).length
              return (
                <button
                  key={d.key}
                  type="button"
                  onClick={() => {
                    setDayKey(d.key)
                    setSlotId(null)
                  }}
                  disabled={!open}
                  aria-pressed={dayKey === d.key}
                  className={cn(
                    'flex w-20 shrink-0 flex-col items-center rounded-2xl px-2 py-3 text-center transition disabled:opacity-40',
                    dayKey === d.key ? 'bg-forest-900 text-cream-50' : 'bg-cream-100 text-forest-900 hover:bg-lime-200'
                  )}
                >
                  <span className="text-sm font-bold">{d.label}</span>
                  <span className={cn('text-xs', dayKey === d.key ? 'text-cream-200/70' : 'text-ink-500')}>{d.sub}</span>
                  <span className={cn('mt-1 text-[0.65rem] font-semibold', dayKey === d.key ? 'text-lime-300' : 'text-forest-600')}>{open ? `${open} slots` : 'Full'}</span>
                </button>
              )
            })}
          </div>

          <div role="radiogroup" aria-label={`Slots for ${day.label}`} className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {slots.map((s) => (
              <button
                key={s.id}
                type="button"
                role="radio"
                aria-checked={slotId === s.id}
                disabled={!s.available}
                onClick={() => {
                  setSlotId(s.id)
                  setError(null)
                }}
                className={cn(
                  'rounded-xl border px-3 py-2.5 text-sm font-semibold tabular-nums transition',
                  !s.available && 'cursor-not-allowed border-transparent bg-ink-50 text-ink-300 line-through',
                  s.available && (slotId === s.id ? 'border-forest-900 bg-forest-900 text-cream-50' : 'border-ink-200 bg-white text-forest-900 hover:border-forest-500')
                )}
              >
                {s.label}
                {s.reason === 'full' && <span className="ml-1 text-[0.65rem] no-underline">full</span>}
              </button>
            ))}
          </div>
          {error && <p className="mt-3 text-sm font-medium text-tomato-500">{error}</p>}
        </motion.div>
      )}

      <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-cream-100 p-4 text-sm">
        <input type="checkbox" checked={leaveAtDoor} onChange={(e) => setLeaveAtDoor(e.target.checked)} className="mt-0.5 h-4.5 w-4.5 accent-forest-900" />
        <span>
          <span className="flex items-center gap-1.5 font-semibold text-forest-900">
            <DoorOpen className="h-4 w-4" /> Contact-free delivery
          </span>
          <span className="text-ink-500">Your driver will leave the bags at your door and send a photo.</span>
        </span>
      </label>

      <Button size="lg" iconRight={ArrowRight} onClick={submit} className="w-full sm:w-auto">
        Continue to payment
      </Button>
    </div>
  )
}

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Tag, X } from 'lucide-react'
import { useCart } from '../../hooks/useStore'
import { promoHints } from '../../data/promos'
import { formatCurrency } from '../../utils/formatCurrency'
import { cn } from '../../utils/cn'

export default function PromoCodeForm() {
  const { promo, promoActive, promoShortfall, discount, applyPromo, removePromo } = useCart()
  const [code, setCode] = useState('')
  const [feedback, setFeedback] = useState(null)
  const [showHints, setShowHints] = useState(false)

  function submit(e, value = code) {
    e?.preventDefault()
    const result = applyPromo(value)
    setFeedback(result)
    if (result.ok) {
      setCode('')
      setShowHints(false)
    }
  }

  if (promo) {
    return (
      <div className={cn('rounded-2xl border border-dashed p-3.5', promoActive ? 'border-forest-500 bg-lime-100' : 'border-honey-400 bg-honey-50')}>
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest-900 text-lime-300">
            <Tag className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1 text-sm">
            <p className="font-bold text-forest-900">{promo.code}</p>
            <p className="text-xs text-ink-600">
              {promoActive
                ? promo.freeDelivery
                  ? 'Free delivery applied'
                  : `${promo.label}: −${formatCurrency(discount)}`
                : `Spend ${formatCurrency(promoShortfall)} more to use this code`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              removePromo()
              setFeedback(null)
            }}
            aria-label={`Remove code ${promo.code}`}
            className="rounded-full p-1.5 text-ink-500 transition hover:bg-white hover:text-tomato-500"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <form onSubmit={submit} className="flex gap-2">
        <label className="sr-only" htmlFor="promo">
          Promo code
        </label>
        <input
          id="promo"
          value={code}
          onChange={(e) => {
            setCode(e.target.value.toUpperCase())
            setFeedback(null)
          }}
          placeholder="Promo code"
          autoComplete="off"
          className={cn('input h-11 flex-1 uppercase placeholder:normal-case', feedback && !feedback.ok && 'border-tomato-500')}
        />
        <button type="submit" className="h-11 rounded-2xl bg-forest-900 px-4 text-sm font-semibold text-cream-50 transition hover:bg-forest-700">
          Apply
        </button>
      </form>
      <AnimatePresence initial={false}>
        {feedback && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={cn('mt-2 flex items-center gap-1.5 text-xs font-semibold', feedback.ok ? 'text-forest-600' : 'text-tomato-500')}
            role="status"
          >
            {feedback.ok && <Check className="h-3.5 w-3.5" />} {feedback.message}
          </motion.p>
        )}
      </AnimatePresence>
      <button type="button" onClick={() => setShowHints((s) => !s)} aria-expanded={showHints} className="mt-2 text-xs font-semibold text-forest-600 hover:text-forest-900 hover:underline">
        {showHints ? 'Hide demo codes' : 'Try a demo code'}
      </button>
      <AnimatePresence initial={false}>
        {showHints && (
          <motion.ul initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            {promoHints.map((h) => (
              <li key={h.code} className="mt-2">
                <button type="button" onClick={() => submit(null, h.code)} className="flex w-full items-start gap-2 rounded-xl bg-cream-100 p-2.5 text-left text-xs transition hover:bg-lime-200">
                  <span className="rounded-md bg-white px-1.5 py-0.5 font-mono font-bold text-forest-900">{h.code}</span>
                  <span className="text-ink-600">{h.description}</span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

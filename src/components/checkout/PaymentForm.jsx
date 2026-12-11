import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Banknote, CreditCard, Info, Landmark, Lock } from 'lucide-react'
import Field from './Field'
import Button from '../common/Button'
import { cardBrand, formatCardNumber, formatExpiry, isValidCardNumber, isValidCvv, isValidExpiry } from '../../utils/validation'
import { formatCurrency } from '../../utils/formatCurrency'
import { cn } from '../../utils/cn'

const METHODS = [
  { id: 'card', label: 'Card', icon: CreditCard, text: 'Visa, Mastercard, Amex' },
  { id: 'eft', label: 'Instant EFT', icon: Landmark, text: 'Pay from your bank app' },
  { id: 'cod', label: 'Pay on delivery', icon: Banknote, text: 'Card machine at your door' },
]

const BANKS = ['Absa', 'Capitec', 'FNB', 'Nedbank', 'Standard Bank', 'TymeBank']

/**
 * Simulated payment. Card details are validated (Luhn, expiry, CVV) but
 * never stored or sent anywhere: the order keeps only the brand and the
 * last four digits, like a real receipt.
 */
export default function PaymentForm({ total, placing, onSubmit }) {
  const [method, setMethod] = useState('card')
  const [card, setCard] = useState({ name: '', number: '', expiry: '', cvv: '' })
  const [bank, setBank] = useState('')
  const [errors, setErrors] = useState({})
  const [agree, setAgree] = useState(false)
  const brand = cardBrand(card.number)

  function validate() {
    const e = {}
    if (method === 'card') {
      if (!card.name.trim()) e.name = 'Enter the name on the card.'
      if (!isValidCardNumber(card.number)) e.number = 'Check the card number.'
      if (!isValidExpiry(card.expiry)) e.expiry = 'Use a future date, MM/YY.'
      if (!isValidCvv(card.cvv, brand)) e.cvv = brand === 'Amex' ? '4 digits on the front.' : '3 digits on the back.'
    }
    if (method === 'eft' && !bank) e.bank = 'Choose your bank.'
    if (!agree) e.agree = 'Please accept the terms to continue.'
    return e
  }

  function submit(e) {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length) return
    const digits = card.number.replace(/\D/g, '')
    onSubmit(
      method === 'card'
        ? { method, label: `${brand ?? 'Card'} ending ${digits.slice(-4)}` }
        : method === 'eft'
          ? { method, label: `Instant EFT · ${bank}` }
          : { method, label: 'Card on delivery' }
    )
  }

  const setField = (key, value) => {
    setCard((c) => ({ ...c, [key]: value }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <div role="radiogroup" aria-label="Payment method" className="grid gap-2 sm:grid-cols-3">
        {METHODS.map((m) => (
          <button
            key={m.id}
            type="button"
            role="radio"
            aria-checked={method === m.id}
            onClick={() => {
              setMethod(m.id)
              setErrors({})
            }}
            className={cn(
              'flex items-center gap-3 rounded-2xl border-2 p-3.5 text-left transition sm:flex-col sm:items-start',
              method === m.id ? 'border-forest-900 bg-forest-50' : 'border-ink-200 bg-white hover:border-forest-500'
            )}
          >
            <m.icon className={cn('h-5 w-5', method === m.id ? 'text-forest-900' : 'text-ink-400')} />
            <span>
              <span className="block text-sm font-semibold text-forest-900">{m.label}</span>
              <span className="block text-xs text-ink-500">{m.text}</span>
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={method} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
          {method === 'card' && (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Card number"
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="1234 5678 9012 3456"
                className="sm:col-span-2"
                value={card.number}
                onChange={(e) => setField('number', formatCardNumber(e.target.value))}
                error={errors.number}
                right={brand && <span className="rounded-md bg-forest-900 px-2 py-0.5 text-[0.65rem] font-bold text-cream-50">{brand}</span>}
                hint="Demo: try 4242 4242 4242 4242 with any future date."
              />
              <Field label="Name on card" autoComplete="cc-name" className="sm:col-span-2" value={card.name} onChange={(e) => setField('name', e.target.value)} error={errors.name} />
              <Field label="Expiry" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={card.expiry} onChange={(e) => setField('expiry', formatExpiry(e.target.value))} error={errors.expiry} />
              <Field
                label="CVV"
                inputMode="numeric"
                autoComplete="cc-csc"
                placeholder={brand === 'Amex' ? '4 digits' : '3 digits'}
                maxLength={brand === 'Amex' ? 4 : 3}
                value={card.cvv}
                onChange={(e) => setField('cvv', e.target.value.replace(/\D/g, ''))}
                error={errors.cvv}
              />
            </div>
          )}
          {method === 'eft' && (
            <div>
              <p className="mb-3 text-sm text-ink-600">Choose your bank. You’ll approve the payment in your banking app.</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {BANKS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    aria-pressed={bank === b}
                    onClick={() => {
                      setBank(b)
                      setErrors((er) => ({ ...er, bank: undefined }))
                    }}
                    className={cn(
                      'rounded-xl border px-3 py-3 text-sm font-semibold transition',
                      bank === b ? 'border-forest-900 bg-forest-900 text-cream-50' : 'border-ink-200 bg-white text-forest-900 hover:border-forest-500'
                    )}
                  >
                    {b}
                  </button>
                ))}
              </div>
              {errors.bank && <p className="mt-2 text-xs font-medium text-tomato-500">{errors.bank}</p>}
            </div>
          )}
          {method === 'cod' && (
            <p className="flex gap-3 rounded-2xl bg-cream-100 p-4 text-sm text-ink-600">
              <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-forest-600" />
              Your driver carries a card machine (tap, chip or phone). Exact cash is also accepted. You’ll pay {formatCurrency(total)} on delivery.
            </p>
          )}
        </motion.div>
      </AnimatePresence>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-700">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => {
              setAgree(e.target.checked)
              setErrors((er) => ({ ...er, agree: undefined }))
            }}
            className="mt-0.5 h-4.5 w-4.5 accent-forest-900"
          />
          <span>I accept the terms of sale and understand this is a demo store: no real payment is made and nothing will be delivered.</span>
        </label>
        {errors.agree && <p className="mt-1.5 ml-7.5 text-xs font-medium text-tomato-500">{errors.agree}</p>}
      </div>

      <Button type="submit" size="lg" icon={Lock} loading={placing} className="w-full">
        {method === 'cod' ? `Place order · ${formatCurrency(total)}` : `Pay ${formatCurrency(total)}`}
      </Button>
    </form>
  )
}

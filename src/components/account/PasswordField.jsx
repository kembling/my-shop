import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Eye, EyeOff } from 'lucide-react'
import Field from '../checkout/Field'
import { cn } from '../../utils/cn'
import { passwordRules } from '../../utils/validation'

const LEVELS = [
  { label: 'Too weak', color: 'bg-tomato-500' },
  { label: 'Weak', color: 'bg-tomato-500' },
  { label: 'Fair', color: 'bg-honey-400' },
  { label: 'Good', color: 'bg-lime-400' },
  { label: 'Strong', color: 'bg-forest-600' },
]

/** Password input with show/hide and, optionally, a strength meter. */
export default function PasswordField({ value, onChange, meter = false, ...props }) {
  const [visible, setVisible] = useState(false)
  const passed = passwordRules.filter((r) => r.test(value)).length
  const level = LEVELS[value ? passed : 0]

  return (
    <div>
      <div className="relative">
        <Field type={visible ? 'text' : 'password'} value={value} onChange={onChange} inputClassName="pr-12" {...props} />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          className="absolute top-[1.85rem] right-2 flex h-9 w-9 items-center justify-center rounded-full text-ink-400 transition hover:bg-cream-100 hover:text-forest-900"
        >
          {visible ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
        </button>
      </div>
      {meter && value && (
        <div className="mt-3">
          <div className="flex gap-1.5" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-100">
                <motion.span className={cn('block h-full', level.color)} initial={false} animate={{ width: i < passed ? '100%' : '0%' }} transition={{ duration: 0.3 }} />
              </span>
            ))}
          </div>
          <p className="mt-1.5 text-xs font-semibold text-ink-600" aria-live="polite">
            Password strength: {level.label}
          </p>
          <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
            {passwordRules.map((r) => {
              const ok = r.test(value)
              return (
                <li key={r.label} className={cn('flex items-center gap-1.5 text-xs transition-colors', ok ? 'text-forest-600' : 'text-ink-400')}>
                  <Check className={cn('h-3.5 w-3.5', !ok && 'opacity-30')} /> {r.label}
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import Button from './Button'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { useToast } from '../../hooks/useStore'
import { STORAGE_KEYS } from '../../utils/constants'
import { cn } from '../../utils/cn'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * Frontend-only newsletter signup: validates the address, "sends" it
 * (a short delay standing in for a network request), remembers the
 * subscription in localStorage and confirms with a toast.
 * `tone="dark"` styles it for dark backgrounds.
 */
export default function NewsletterForm({ tone = 'light', className }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [subscribed, setSubscribed] = useLocalStorage(STORAGE_KEYS.newsletter, null)
  const { toast } = useToast()
  const dark = tone === 'dark'

  function handleSubmit(e) {
    e.preventDefault()
    const value = email.trim()
    if (!value) return setError('Please enter your email address.')
    if (!EMAIL_RE.test(value)) return setError('That email address doesn’t look quite right.')
    setError('')
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubscribed(value)
      setEmail('')
      toast({ title: 'You’re on the list!', description: `Weekly specials will go to ${value}` })
    }, 900)
  }

  return (
    <div className={className}>
      <AnimatePresence mode="wait" initial={false}>
        {subscribed ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={cn('flex items-center gap-3 rounded-2xl p-4', dark ? 'bg-white/10 text-cream-50' : 'bg-white text-forest-900')}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime-300 text-forest-900">
              <Check className="h-4 w-4" />
            </span>
            <p className="flex-1 text-sm">
              Subscribed as <strong className="break-all">{subscribed}</strong>
            </p>
            <button
              type="button"
              onClick={() => {
                setSubscribed(null)
                toast({ tone: 'info', title: 'Unsubscribed', description: 'You won’t receive our emails any more.' })
              }}
              className={cn('text-xs underline underline-offset-2', dark ? 'text-cream-200/70 hover:text-cream-50' : 'text-ink-500 hover:text-forest-900')}
            >
              Unsubscribe
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" noValidate onSubmit={handleSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div
              className={cn(
                'flex flex-col gap-2 rounded-[1.75rem] p-1.5 sm:flex-row sm:rounded-full',
                dark ? 'bg-white/10 ring-1 ring-white/15' : 'bg-white shadow-soft ring-1 ring-ink-100',
                error && 'ring-2 ring-tomato-500'
              )}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError('')
                }}
                placeholder="Your email address"
                aria-label="Email address"
                aria-invalid={Boolean(error)}
                className={cn(
                  'h-11 min-w-0 flex-1 bg-transparent px-4 text-sm focus:outline-none',
                  dark ? 'text-cream-50 placeholder:text-cream-200/50' : 'text-ink-900 placeholder:text-ink-400'
                )}
              />
              <Button type="submit" variant="lime" loading={loading} iconRight={loading ? undefined : ArrowRight}>
                {loading ? 'Subscribing' : 'Subscribe'}
              </Button>
            </div>
            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-2 pl-4 text-xs font-medium text-tomato-500"
                  role="alert"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

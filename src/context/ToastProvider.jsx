import { useCallback, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CircleAlert, CircleCheck, Info, X } from 'lucide-react'
import { ToastContext } from './contexts'
import { cn } from '../utils/cn'

const toneStyles = {
  success: { icon: CircleCheck, className: 'text-lime-300' },
  error: { icon: CircleAlert, className: 'text-tomato-500' },
  info: { icon: Info, className: 'text-cream-200' },
}

/**
 * toast({ title, description, tone, image, action }) from anywhere in the app.
 * Toasts stack bottom-right on desktop and bottom-centre on mobile, and
 * dismiss themselves after 3.5s.
 */
export default function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const nextId = useRef(0)

  const dismiss = useCallback((id) => setToasts((list) => list.filter((t) => t.id !== id)), [])

  const toast = useCallback(
    ({ tone = 'success', duration = 3500, ...rest }) => {
      const id = ++nextId.current
      setToasts((list) => [...list.slice(-2), { id, tone, ...rest }])
      setTimeout(() => dismiss(id), duration)
      return id
    },
    [dismiss]
  )

  // useMemo keeps the context value stable, so components that only call
  // toast() don't re-render every time the toast list changes.
  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:items-end"
      >
        <AnimatePresence initial={false}>
          {toasts.map((t) => {
            const tone = toneStyles[t.tone] ?? toneStyles.info
            const Icon = tone.icon
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl bg-forest-950/95 p-3 pr-2 text-cream-50 shadow-lift backdrop-blur"
              >
                {t.image ? (
                  <img loading="lazy" decoding="async" src={t.image} alt="" className={cn('h-12 w-12 shrink-0 rounded-xl bg-cream-50', t.image.endsWith('.jpg') ? 'object-cover' : 'object-contain p-1')} />
                ) : (
                  <Icon className={cn('ml-1 h-5 w-5 shrink-0', tone.className)} />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{t.title}</p>
                  {t.description && <p className="truncate text-xs text-cream-200/70">{t.description}</p>}
                </div>
                {t.action && (
                  <button
                    type="button"
                    onClick={() => {
                      t.action.onClick()
                      dismiss(t.id)
                    }}
                    className="rounded-full bg-lime-300 px-3 py-1.5 text-xs font-bold text-forest-900 transition hover:bg-lime-200"
                  >
                    {t.action.label}
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Dismiss notification"
                  onClick={() => dismiss(t.id)}
                  className="rounded-full p-1.5 text-cream-200/60 transition hover:bg-white/10 hover:text-cream-50"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

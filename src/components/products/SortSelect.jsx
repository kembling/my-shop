import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpDown, Check, ChevronDown } from 'lucide-react'
import { SORTS } from '../../utils/catalog'
import { cn } from '../../utils/cn'

// A styled listbox replacing <select>, with keyboard support:
// Up/Down move, Enter selects, Escape closes.
export default function SortSelect({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const [focus, setFocus] = useState(0)
  const ref = useRef(null)
  const current = SORTS.find((s) => s.value === value) ?? SORTS[0]

  useEffect(() => {
    if (!open) return
    const onDown = (e) => !ref.current?.contains(e.target) && setOpen(false)
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  function choose(v) {
    onChange(v)
    setOpen(false)
  }

  function onKeyDown(e) {
    if (!open && (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      setFocus(SORTS.findIndex((s) => s.value === value))
      setOpen(true)
      return
    }
    if (!open) return
    if (e.key === 'Escape') setOpen(false)
    if (e.key === 'ArrowDown') { e.preventDefault(); setFocus((f) => (f + 1) % SORTS.length) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setFocus((f) => (f - 1 + SORTS.length) % SORTS.length) }
    if (e.key === 'Enter') { e.preventDefault(); choose(SORTS[focus].value) }
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => { setFocus(SORTS.findIndex((s) => s.value === value)); setOpen((o) => !o) }}
        onKeyDown={onKeyDown}
        className="flex h-11 items-center gap-2 rounded-full bg-white px-4 text-sm shadow-soft ring-1 ring-ink-100 transition hover:ring-forest-500"
      >
        <ArrowUpDown className="h-4 w-4 text-ink-400" />
        <span className="hidden text-ink-500 sm:inline">Sort:</span>
        <span className="font-semibold text-forest-900">{current.label}</span>
        <ChevronDown className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label="Sort products"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 z-30 mt-2 w-60 origin-top-right rounded-2xl bg-white p-1.5 shadow-lift ring-1 ring-ink-100"
          >
            {SORTS.map((s, i) => (
              <li
                key={s.value}
                role="option"
                aria-selected={s.value === value}
                onClick={() => choose(s.value)}
                onMouseEnter={() => setFocus(i)}
                className={cn(
                  'flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm',
                  focus === i && 'bg-cream-100',
                  s.value === value ? 'font-semibold text-forest-900' : 'text-ink-700'
                )}
              >
                {s.label}
                {s.value === value && <Check className="h-4 w-4 text-forest-600" />}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

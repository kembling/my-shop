import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, DoorOpen, Mail, MessageCircle, RefreshCw, Smartphone, Trash2 } from 'lucide-react'
import Button from '../common/Button'
import ConfirmDialog from '../common/ConfirmDialog'
import { useUser } from '../../hooks/useStore'
import { TAGS } from '../../utils/catalog'
import { cn } from '../../utils/cn'

function Switch({ checked, onChange, icon: Icon, label, hint }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center gap-4 rounded-2xl p-3 text-left transition hover:bg-cream-50"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cream-100">
        <Icon className="h-4.5 w-4.5 text-forest-700" />
      </span>
      <span className="flex-1">
        <span className="block text-sm font-semibold text-forest-900">{label}</span>
        <span className="block text-xs text-ink-500">{hint}</span>
      </span>
      <span className={cn('relative h-6 w-11 shrink-0 rounded-full transition-colors', checked ? 'bg-forest-900' : 'bg-ink-200')}>
        <motion.span layout transition={{ type: 'spring', stiffness: 600, damping: 32 }} className={cn('absolute top-1 h-4 w-4 rounded-full', checked ? 'right-1 bg-lime-300' : 'left-1 bg-white')} />
      </span>
    </button>
  )
}

/**
 * Preferences save as soon as they change (no Save button), with a small
 * "Saved" confirmation. They're used elsewhere on the site.
 */
export default function PreferencesPanel() {
  const { preferences, updatePreferences } = useUser()
  const [savedTick, setSavedTick] = useState(0)
  const [confirmWipe, setConfirmWipe] = useState(false)

  function update(changes) {
    updatePreferences(changes)
    setSavedTick((t) => t + 1)
  }

  function toggleInterest(tag) {
    const list = preferences.interests
    update({ interests: list.includes(tag) ? list.filter((t) => t !== tag) : [...list, tag] })
  }

  function wipe() {
    // Remove every key this site stored, then reload the homepage so every
    // provider starts from scratch (otherwise state still in memory, like
    // the trolley, would be written straight back to storage).
    Object.keys(localStorage)
      .filter((k) => k.startsWith('fennel:'))
      .forEach((k) => localStorage.removeItem(k))
    sessionStorage.setItem('fennel:wiped', '1')
    window.location.assign('/')
  }

  return (
    <div className="space-y-6">
      <div className="flex h-6 items-center justify-end">
        <AnimatePresence mode="wait">
          {savedTick > 0 && (
            <motion.span key={savedTick} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-1 text-xs font-semibold text-forest-600" role="status">
              <Check className="h-3.5 w-3.5" /> Saved
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <section className="rounded-[1.75rem] bg-white p-4 shadow-soft sm:p-6">
        <h2 className="px-3 pb-2 font-sans text-lg font-bold">Shopping</h2>
        <Switch
          icon={RefreshCw}
          checked={preferences.substitutions}
          onChange={(v) => update({ substitutions: v })}
          label="Allow substitutes by default"
          hint="New trolley items start with substitutes on. You can still change each item."
        />
        <Switch
          icon={DoorOpen}
          checked={preferences.leaveAtDoor}
          onChange={(v) => update({ leaveAtDoor: v })}
          label="Contact-free delivery"
          hint="Pre-select ‘leave at my door’ at checkout."
        />
      </section>

      <section className="rounded-[1.75rem] bg-white p-6 shadow-soft">
        <h2 className="font-sans text-lg font-bold">What do you like?</h2>
        <p className="mt-1 text-sm text-ink-500">We use this to pick products for you on your account page.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {TAGS.map((t) => {
            const on = preferences.interests.includes(t.value)
            return (
              <button
                key={t.value}
                type="button"
                aria-pressed={on}
                onClick={() => toggleInterest(t.value)}
                className={cn(
                  'flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition',
                  on ? 'bg-forest-900 text-cream-50' : 'bg-cream-100 text-forest-900 hover:bg-lime-200'
                )}
              >
                {on && <Check className="h-3.5 w-3.5 text-lime-300" />} {t.label}
              </button>
            )
          })}
        </div>
      </section>

      <section className="rounded-[1.75rem] bg-white p-4 shadow-soft sm:p-6">
        <h2 className="px-3 pb-2 font-sans text-lg font-bold">Communication</h2>
        <Switch icon={Mail} checked={preferences.emailOffers} onChange={(v) => update({ emailOffers: v })} label="Email specials & recipes" hint="The Thursday List, once a week." />
        <Switch icon={Smartphone} checked={preferences.smsUpdates} onChange={(v) => update({ smsUpdates: v })} label="SMS delivery updates" hint="When your driver is on the way." />
        <Switch icon={MessageCircle} checked={preferences.whatsapp} onChange={(v) => update({ whatsapp: v })} label="WhatsApp order updates" hint="Order tracking in your chats." />
      </section>

      <section className="rounded-[1.75rem] border border-tomato-500/30 bg-tomato-50/50 p-6">
        <h2 className="font-sans text-lg font-bold text-tomato-500">Your data</h2>
        <p className="mt-1 text-sm text-ink-600">Everything Fennel knows about you lives in this browser. You can remove it all at once.</p>
        <Button variant="danger" icon={Trash2} className="mt-4" onClick={() => setConfirmWipe(true)}>
          Clear all my data
        </Button>
      </section>

      <ConfirmDialog
        open={confirmWipe}
        onClose={() => setConfirmWipe(false)}
        onConfirm={wipe}
        title="Clear all your data?"
        description="This signs you out and removes your trolley, favourites, orders, addresses, reviews and preferences from this browser."
        confirmLabel="Clear everything"
      />
    </div>
  )
}

import { useState } from 'react'
import { KeyRound, Save } from 'lucide-react'
import Field from '../checkout/Field'
import PasswordField from './PasswordField'
import Button from '../common/Button'
import { useToast, useUser } from '../../hooks/useStore'
import { formatSaPhone, isEmail, isSaPhone, isStrongEnough } from '../../utils/validation'

export default function ProfileForm() {
  const { user, updateProfile } = useUser()
  const { toast } = useToast()
  const initial = { firstName: user.firstName, lastName: user.lastName, email: user.email, phone: user.phone }
  const [f, setF] = useState(initial)
  const [submitted, setSubmitted] = useState(false)
  const dirty = Object.keys(initial).some((k) => initial[k] !== f[k])

  const errors = submitted
    ? Object.fromEntries(
        Object.entries({
          firstName: f.firstName.trim() ? null : 'Enter your first name.',
          email: isEmail(f.email) ? null : 'Enter a valid email address.',
          phone: !f.phone || isSaPhone(f.phone) ? null : 'Use a South African number, e.g. 082 123 4567.',
        }).filter(([, v]) => v)
      )
    : {}

  function save(e) {
    e.preventDefault()
    setSubmitted(true)
    if (!f.firstName.trim() || !isEmail(f.email) || (f.phone && !isSaPhone(f.phone))) return
    updateProfile({ ...f, email: f.email.trim().toLowerCase() })
    setSubmitted(false)
    toast({ title: 'Profile updated', description: 'Your changes are saved on this device.' })
  }

  const set = (k) => (e) => setF((p) => ({ ...p, [k]: k === 'phone' ? formatSaPhone(e.target.value) : e.target.value }))

  return (
    <div className="space-y-6">
      <form onSubmit={save} noValidate className="rounded-[1.75rem] bg-white p-6 shadow-soft sm:p-8">
        <h2 className="font-sans text-lg font-bold">Personal details</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field label="First name" autoComplete="given-name" value={f.firstName} onChange={set('firstName')} error={errors.firstName} />
          <Field label="Last name" optional autoComplete="family-name" value={f.lastName} onChange={set('lastName')} />
          <Field label="Email" type="email" autoComplete="email" value={f.email} onChange={set('email')} error={errors.email} />
          <Field label="Mobile number" optional type="tel" autoComplete="tel" placeholder="082 123 4567" value={f.phone} onChange={set('phone')} error={errors.phone} />
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button type="submit" icon={Save} disabled={!dirty}>
            Save changes
          </Button>
          {dirty && (
            <button type="button" onClick={() => setF(initial)} className="text-sm font-semibold text-ink-500 hover:text-forest-900">
              Discard
            </button>
          )}
        </div>
      </form>
      <ChangePassword />
    </div>
  )
}

function ChangePassword() {
  const { toast } = useToast()
  const blank = { current: '', next: '', confirm: '' }
  const [f, setF] = useState(blank)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const errors = submitted
    ? {
        current: f.current.length >= 8 ? null : 'Enter your current password.',
        next: isStrongEnough(f.next) ? (f.next === f.current ? 'Choose a different password.' : null) : 'Use 8+ characters with at least two of: uppercase, number, symbol.',
        confirm: f.confirm && f.confirm === f.next ? null : 'Passwords don’t match.',
      }
    : {}

  async function submit(e) {
    e.preventDefault()
    setSubmitted(true)
    if (f.current.length < 8 || !isStrongEnough(f.next) || f.next === f.current || f.confirm !== f.next) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    setLoading(false)
    setF(blank)
    setSubmitted(false)
    toast({ title: 'Password changed', description: 'Demo only: passwords are never stored.' })
  }

  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }))
  return (
    <form onSubmit={submit} noValidate className="rounded-[1.75rem] bg-white p-6 shadow-soft sm:p-8">
      <h2 className="flex items-center gap-2 font-sans text-lg font-bold">
        <KeyRound className="h-5 w-5 text-forest-500" /> Change password
      </h2>
      <div className="mt-6 grid gap-4 sm:max-w-md">
        <PasswordField label="Current password" autoComplete="current-password" value={f.current} onChange={set('current')} error={errors.current} />
        <PasswordField label="New password" autoComplete="new-password" meter value={f.next} onChange={set('next')} error={errors.next} />
        <PasswordField label="Confirm new password" autoComplete="new-password" value={f.confirm} onChange={set('confirm')} error={errors.confirm} />
      </div>
      <Button type="submit" variant="outline" loading={loading} className="mt-6">
        Update password
      </Button>
    </form>
  )
}

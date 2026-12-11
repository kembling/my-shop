import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { AlertCircle, ArrowRight } from 'lucide-react'
import AuthLayout from '../components/account/AuthLayout'
import PasswordField from '../components/account/PasswordField'
import Field from '../components/checkout/Field'
import Button from '../components/common/Button'
import { useToast, useUser } from '../hooks/useStore'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatSaPhone, isEmail, isSaPhone, isStrongEnough } from '../utils/validation'

function validate(f) {
  const e = {
    firstName: f.firstName.trim() ? null : 'Enter your first name.',
    lastName: f.lastName.trim() ? null : 'Enter your last name.',
    email: !f.email.trim() ? 'Enter your email address.' : !isEmail(f.email) ? 'That email doesn’t look right.' : null,
    phone: !f.phone.trim() ? 'We use this to contact you about deliveries.' : !isSaPhone(f.phone) ? 'Use a South African number, e.g. 082 123 4567.' : null,
    password: !isStrongEnough(f.password) ? 'Use 8+ characters with at least two of: uppercase, number, symbol.' : null,
    confirm: f.confirm !== f.password || !f.confirm ? 'Passwords don’t match.' : null,
    terms: f.terms ? null : 'Please accept the terms to create an account.',
  }
  return Object.fromEntries(Object.entries(e).filter(([, v]) => v))
}

const ORDER = ['firstName', 'lastName', 'email', 'phone', 'password', 'confirm', 'terms']

export default function Register() {
  const { user, register, updatePreferences } = useUser()
  const { toast } = useToast()
  const navigate = useNavigate()
  const { state } = useLocation()
  const [f, setF] = useState({ firstName: '', lastName: '', email: '', phone: '', password: '', confirm: '', offers: true, terms: false })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formError, setFormError] = useState(null)
  useDocumentTitle('Create an account')

  const errors = submitted ? validate(f) : {}
  if (user && !loading) return <Navigate to={state?.from ?? '/account'} replace />

  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : key === 'phone' ? formatSaPhone(e.target.value) : e.target.value
    setF((prev) => ({ ...prev, [key]: value }))
    setFormError(null)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    const errs = validate(f)
    if (Object.keys(errs).length) {
      e.currentTarget.elements.namedItem(ORDER.find((k) => errs[k]))?.focus()
      return
    }
    setLoading(true)
    await new Promise((r) => setTimeout(r, 900))
    const result = register(f)
    if (!result.ok) {
      setLoading(false)
      setFormError(result.message)
      return
    }
    updatePreferences({ emailOffers: f.offers })
    toast({ title: `Welcome to Fennel, ${result.profile.firstName}!`, description: 'We’ve added 250 bonus Rewards points to your account.' })
    navigate(state?.from ?? '/account', { replace: true })
  }

  return (
    <AuthLayout eyebrow="Join Fennel" title="Create your account" subtitle="It takes a minute, and you’ll get 250 Rewards points to start.">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {formError && (
          <p role="alert" className="flex gap-2 rounded-2xl bg-tomato-50 p-4 text-sm text-tomato-500">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {formError}{' '}
              <Link to="/login" state={state} className="font-semibold underline">
                Sign in
              </Link>
            </span>
          </p>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="First name" name="firstName" autoComplete="given-name" value={f.firstName} onChange={set('firstName')} error={errors.firstName} />
          <Field label="Last name" name="lastName" autoComplete="family-name" value={f.lastName} onChange={set('lastName')} error={errors.lastName} />
        </div>
        <Field label="Email" type="email" name="email" autoComplete="email" value={f.email} onChange={set('email')} error={errors.email} />
        <Field label="Mobile number" type="tel" name="phone" autoComplete="tel" placeholder="082 123 4567" value={f.phone} onChange={set('phone')} error={errors.phone} />
        <PasswordField label="Password" name="password" autoComplete="new-password" meter value={f.password} onChange={set('password')} error={errors.password} />
        <PasswordField label="Confirm password" name="confirm" autoComplete="new-password" value={f.confirm} onChange={set('confirm')} error={errors.confirm} />

        <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-700">
          <input type="checkbox" name="offers" checked={f.offers} onChange={set('offers')} className="mt-0.5 h-4.5 w-4.5 accent-forest-900" />
          Email me weekly specials and recipes (you can change this any time)
        </label>
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-700">
            <input type="checkbox" name="terms" checked={f.terms} onChange={set('terms')} aria-invalid={Boolean(errors.terms)} className="mt-0.5 h-4.5 w-4.5 accent-forest-900" />
            I agree to the terms of use and privacy policy. I understand this is a demo store.
          </label>
          {errors.terms && <p className="mt-1.5 ml-7.5 text-xs font-medium text-tomato-500">{errors.terms}</p>}
        </div>

        <Button type="submit" size="lg" loading={loading} iconRight={loading ? undefined : ArrowRight} className="w-full">
          {loading ? 'Creating your account…' : 'Create account'}
        </Button>
      </form>
      <p className="mt-8 text-center text-sm text-ink-600">
        Already shop with us?{' '}
        <Link to="/login" state={state} className="font-semibold text-forest-700 hover:underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  )
}

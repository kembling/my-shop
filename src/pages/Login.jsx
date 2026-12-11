import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Info, MailCheck, UserRound } from 'lucide-react'
import AuthLayout from '../components/account/AuthLayout'
import PasswordField from '../components/account/PasswordField'
import Field from '../components/checkout/Field'
import Button from '../components/common/Button'
import Modal from '../components/common/Modal'
import { useToast, useUser } from '../hooks/useStore'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { isEmail } from '../utils/validation'

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

export default function Login() {
  const { user, login } = useUser()
  const { toast } = useToast()
  const navigate = useNavigate()
  const { state } = useLocation()
  const from = state?.from ?? '/account'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [forgotOpen, setForgotOpen] = useState(false)
  useDocumentTitle('Sign in')

  const errors = submitted
    ? {
        email: !email.trim() ? 'Enter your email address.' : !isEmail(email) ? 'That email doesn’t look right.' : null,
        password: !password ? 'Enter your password.' : password.length < 8 ? 'Passwords are at least 8 characters.' : null,
      }
    : {}

  // Already signed in (e.g. opened /login from a bookmark): skip the form.
  // `loading` keeps the form on screen while we navigate after signing in.
  if (user && !loading) return <Navigate to={from} replace />

  async function signIn(creds) {
    setLoading(true)
    await wait(800) // simulated network round trip
    const profile = login(creds)
    toast({ title: `Welcome back, ${profile.firstName}!`, description: 'You’re signed in on this device.' })
    navigate(from, { replace: true })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    if (!isEmail(email) || password.length < 8) return
    signIn({ email })
  }

  return (
    <AuthLayout eyebrow="Welcome back" title="Sign in to Fennel" subtitle={state?.from ? 'Sign in to continue to your account.' : 'Pick up where you left off.'}>
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Field label="Email" type="email" name="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
        <div>
          <PasswordField label="Password" name="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} />
          <button type="button" onClick={() => setForgotOpen(true)} className="mt-2 text-sm font-semibold text-forest-600 hover:text-forest-900 hover:underline">
            Forgot your password?
          </button>
        </div>
        <Button type="submit" size="lg" loading={loading} iconRight={loading ? undefined : ArrowRight} className="w-full">
          {loading ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-ink-400">
        <span className="h-px flex-1 bg-ink-100" /> or <span className="h-px flex-1 bg-ink-100" />
      </div>

      <Button variant="outline" size="lg" icon={UserRound} className="w-full" disabled={loading} onClick={() => signIn({ email: 'thandi.mokoena@example.co.za' })}>
        Try the demo account
      </Button>

      <p className="mt-6 flex gap-2 rounded-2xl bg-cream-100 p-4 text-xs leading-relaxed text-ink-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
        This is a demo: there’s no server. Any email with a password of 8+ characters signs you in, and your profile is kept in this browser only.
      </p>

      <p className="mt-8 text-center text-sm text-ink-600">
        New to Fennel?{' '}
        <Link to="/register" state={state} className="font-semibold text-forest-700 hover:underline">
          Create an account
        </Link>
      </p>

      <Modal open={forgotOpen} onClose={() => setForgotOpen(false)} title="Reset your password" description="We’ll email you a link to choose a new one.">
        <ForgotPassword key={String(forgotOpen)} initialEmail={email} onDone={() => setForgotOpen(false)} />
      </Modal>
    </AuthLayout>
  )
}

function ForgotPassword({ initialEmail, onDone }) {
  const [email, setEmail] = useState(initialEmail)
  const [error, setError] = useState(null)
  const [status, setStatus] = useState('idle') // idle | sending | sent

  async function submit(e) {
    e.preventDefault()
    if (!isEmail(email)) return setError('Enter the email you signed up with.')
    setStatus('sending')
    await wait(900)
    setStatus('sent')
  }

  if (status === 'sent') {
    return (
      <div className="text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-200">
          <MailCheck className="h-6 w-6 text-forest-900" />
        </span>
        <p className="mt-4 text-sm text-ink-600">
          If an account exists for <strong className="text-forest-900">{email}</strong>, a reset link is on its way. (Demo: no email is actually sent.)
        </p>
        <Button className="mt-6 w-full" onClick={onDone}>
          Back to sign in
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <Field
        label="Email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value)
          setError(null)
        }}
        error={error}
      />
      <Button type="submit" loading={status === 'sending'} className="w-full">
        Send reset link
      </Button>
    </form>
  )
}

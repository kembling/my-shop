import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useIsPresent } from 'framer-motion'
import { useUser } from '../../hooks/useStore'

/**
 * Route guard. Guests are sent to /login, and the page they wanted is
 * passed along in router state so login can send them back afterwards.
 *
 * Two details matter because pages animate out (AnimatePresence keeps the
 * old page mounted for its exit, and it keeps re-rendering):
 * - the "from" address is captured once, so a re-render on the next page
 *   can't overwrite it with "/login";
 * - a page that is leaving (useIsPresent() === false) never redirects.
 *
 * Someone who signs out *while on* a protected page goes home; only a
 * guest who arrives signed out is sent to sign in.
 */
export default function RequireAuth({ children }) {
  const { user } = useUser()
  const location = useLocation()
  const isPresent = useIsPresent()
  const [state] = useState(() => ({ from: location.pathname + location.search }))
  const [arrivedSignedIn] = useState(() => Boolean(user))

  if (user) return children
  if (!isPresent) return null
  return arrivedSignedIn ? <Navigate to="/" replace /> : <Navigate to="/login" replace state={state} />
}

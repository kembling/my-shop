import { useCallback, useMemo } from 'react'
import { UserContext } from './contexts'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { DEFAULT_PREFERENCES as defaultPreferences, STORAGE_KEYS } from '../utils/constants'
import { defaultArea } from '../data/deliveryAreas'

function titleCase(s) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

/**
 * A simulated customer account. Nothing leaves the browser.
 *
 * - `accounts`: profiles registered on this device (never passwords), so
 *   signing in again with the same email restores your name and points.
 * - `user`: the signed-in profile, or null for a guest.
 * - `preferences`: shopping preferences that other parts of the site use
 *   (substitutions in the trolley, contact-free delivery at checkout,
 *   interests for "Picked for you").
 */
export default function UserProvider({ children }) {
  const [user, setUser] = useLocalStorage(STORAGE_KEYS.user, null)
  const [accounts, setAccounts] = useLocalStorage(STORAGE_KEYS.accounts, [])
  const [location, setLocation] = useLocalStorage(STORAGE_KEYS.location, defaultArea)
  const [storedPrefs, setStoredPrefs] = useLocalStorage(STORAGE_KEYS.preferences, defaultPreferences)
  const preferences = useMemo(() => ({ ...defaultPreferences, ...storedPrefs }), [storedPrefs])

  // Keep the device's account list in step with the signed-in profile.
  const saveAccount = useCallback(
    (profile) => setAccounts((list) => [profile, ...list.filter((a) => a.email !== profile.email)].slice(0, 10)),
    [setAccounts]
  )

  /** Returns the profile, so the page can greet the shopper by name. */
  const login = useCallback(
    ({ email }) => {
      const key = email.trim().toLowerCase()
      const existing = accounts.find((a) => a.email === key)
      const profile = existing ?? {
        firstName: titleCase(key.split('@')[0].split(/[._-]+/)[0]),
        lastName: '',
        email: key,
        phone: '',
        memberSince: new Date().toISOString(),
        rewardsPoints: 1240,
      }
      setUser(profile)
      saveAccount(profile)
      return profile
    },
    [accounts, setUser, saveAccount]
  )

  /** Returns { ok, message }; refuses an email already registered here. */
  const register = useCallback(
    ({ firstName, lastName, email, phone }) => {
      const key = email.trim().toLowerCase()
      if (accounts.some((a) => a.email === key)) {
        return { ok: false, message: 'An account with this email already exists on this device. Sign in instead.' }
      }
      const profile = {
        firstName: titleCase(firstName.trim()),
        lastName: titleCase(lastName.trim()),
        email: key,
        phone,
        memberSince: new Date().toISOString(),
        rewardsPoints: 250, // welcome bonus
      }
      setUser(profile)
      saveAccount(profile)
      return { ok: true, profile }
    },
    [accounts, setUser, saveAccount]
  )

  const updateProfile = useCallback(
    (changes) => {
      if (!user) return
      const next = { ...user, ...changes }
      setUser(next)
      saveAccount(next)
    },
    [user, setUser, saveAccount]
  )

  const logout = useCallback(() => setUser(null), [setUser])

  const updatePreferences = useCallback((changes) => setStoredPrefs((p) => ({ ...defaultPreferences, ...p, ...changes })), [setStoredPrefs])

  const value = useMemo(
    () => ({ user, isLoggedIn: Boolean(user), login, register, logout, updateProfile, location, setLocation, preferences, updatePreferences }),
    [user, login, register, logout, updateProfile, location, setLocation, preferences, updatePreferences]
  )

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

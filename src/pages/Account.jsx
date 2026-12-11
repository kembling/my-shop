import { useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { LayoutDashboard, LogOut, MapPin, Package, SlidersHorizontal, UserRound } from 'lucide-react'
import AccountOverview from '../components/account/AccountOverview'
import OrderHistory from '../components/account/OrderHistory'
import ProfileForm from '../components/account/ProfileForm'
import AddressBook from '../components/account/AddressBook'
import PreferencesPanel from '../components/account/PreferencesPanel'
import Breadcrumbs from '../components/common/Breadcrumbs'
import { useToast, useUser } from '../hooks/useStore'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { getTier } from '../utils/rewards'
import { STORAGE_KEYS } from '../utils/constants'
import { cn } from '../utils/cn'

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'profile', label: 'Profile', icon: UserRound },
  { id: 'addresses', label: 'Addresses', icon: MapPin },
  { id: 'preferences', label: 'Preferences', icon: SlidersHorizontal },
]

const greeting = () => {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
}

/**
 * The active tab lives in the URL (?tab=orders), so tabs can be linked to
 * (the footer's "Order history"), bookmarked, and the back button works.
 * The route is wrapped in <RequireAuth> in App.jsx.
 */
export default function Account() {
  const { user, logout } = useUser()
  const { toast } = useToast()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const [allOrders] = useLocalStorage(STORAGE_KEYS.orders, [])
  const tab = TABS.some((t) => t.id === params.get('tab')) ? params.get('tab') : 'overview'
  const current = TABS.find((t) => t.id === tab)
  useDocumentTitle(`My account · ${current.label}`)

  // Orders on this device that belong to this account's email.
  const orders = useMemo(() => allOrders.filter((o) => o.customer.email.toLowerCase() === user.email), [allOrders, user.email])
  const { tier } = getTier(user.rewardsPoints)

  function signOut() {
    navigate('/', { replace: true })
    logout()
    toast({ tone: 'info', title: 'You’ve signed out', description: 'Your trolley and favourites are still here.' })
  }

  return (
    <div className="container-page pt-6 pb-16 lg:pt-8">
      <Breadcrumbs items={[{ label: 'My account', to: '/account' }, { label: current.label }]} />

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-900 font-display text-2xl text-lime-300">
          {user.firstName[0]}
          {user.lastName?.[0]}
        </span>
        <div>
          <p className="text-sm text-ink-500">{greeting()},</p>
          <h1 className="display-md">
            {user.firstName} {user.lastName}
          </h1>
        </div>
        <span className="rounded-full bg-lime-200 px-3 py-1 text-xs font-bold text-forest-900">{tier.name} member</span>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
        <nav aria-label="Account sections" className="min-w-0 lg:sticky lg:top-[150px] lg:self-start">
          <ul className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0 lg:flex-col lg:gap-1">
            {TABS.map((t) => (
              <li key={t.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setParams(t.id === 'overview' ? {} : { tab: t.id })}
                  aria-current={tab === t.id ? 'page' : undefined}
                  className={cn(
                    'relative flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition',
                    tab === t.id ? 'text-cream-50' : 'bg-white text-forest-900 shadow-soft hover:bg-lime-100 lg:bg-transparent lg:shadow-none'
                  )}
                >
                  {tab === t.id && <motion.span layoutId="account-tab" className="absolute inset-0 rounded-2xl bg-forest-900" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <t.icon className="relative h-4.5 w-4.5" />
                  <span className="relative">{t.label}</span>
                  {t.id === 'orders' && orders.length > 0 && (
                    <span className={cn('relative ml-auto rounded-full px-2 text-xs', tab === t.id ? 'bg-lime-300 text-forest-900' : 'bg-cream-200 text-forest-900')}>{orders.length}</span>
                  )}
                </button>
              </li>
            ))}
            <li className="shrink-0 lg:mt-4 lg:border-t lg:border-ink-200 lg:pt-4">
              <button type="button" onClick={signOut} className="flex w-full items-center gap-3 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-ink-500 shadow-soft transition hover:text-tomato-500 lg:bg-transparent lg:shadow-none">
                <LogOut className="h-4.5 w-4.5" /> Sign out
              </button>
            </li>
          </ul>
        </nav>

        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
              {tab === 'overview' && <AccountOverview orders={orders} />}
              {tab === 'orders' && <OrderHistory orders={orders} />}
              {tab === 'profile' && <ProfileForm />}
              {tab === 'addresses' && <AddressBook />}
              {tab === 'preferences' && <PreferencesPanel />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

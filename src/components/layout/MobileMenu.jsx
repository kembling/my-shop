import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BadgePercent, ChevronRight, Heart, LayoutGrid, LogOut, Mail, MapPin, Phone, ShoppingBag, UserRound, X } from 'lucide-react'
import Drawer from '../common/Drawer'
import Logo from '../common/Logo'
import Button from '../common/Button'
import { categories } from '../../data/categories'
import { useCart, useToast, useUser, useWishlist } from '../../hooks/useStore'
import { getNextSlot } from '../../utils/delivery'
import { STORE } from '../../utils/constants'

// Every link calls onClose, so the drawer shuts as soon as you navigate.
export default function MobileMenu({ open, onClose, onChangeLocation }) {
  const { user, logout } = useUser()
  const { location } = useUser()
  const { count } = useCart()
  const { count: wishCount } = useWishlist()
  const { toast } = useToast()
  const slot = getNextSlot()

  const quickLinks = [
    { to: '/shop?filter=deals', label: 'Specials', icon: BadgePercent, accent: true },
    { to: '/shop', label: 'All products', icon: LayoutGrid },
    { to: '/wishlist', label: 'Favourites', icon: Heart, badge: wishCount },
    { to: '/cart', label: 'Trolley', icon: ShoppingBag, badge: count },
  ]

  return (
    <Drawer open={open} onClose={onClose} label="Menu">
      <div className="flex items-center justify-between border-b border-ink-100 p-5">
        <Logo to="/" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="rounded-full bg-white p-2.5 text-forest-900 shadow-soft"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5">
        {/* Account card */}
        <div className="rounded-3xl bg-forest-900 p-5 text-cream-50">
          {user ? (
            <>
              <p className="text-xs text-cream-200/60">Welcome back</p>
              <p className="font-display text-2xl">{user.firstName}</p>
              <p className="mt-1 text-xs text-lime-300">{user.rewardsPoints.toLocaleString('en-ZA')} Rewards points</p>
              <div className="mt-4 flex gap-2">
                <Button to="/account" onClick={onClose} variant="lime" size="sm" icon={UserRound}>
                  My account
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  icon={LogOut}
                  className="text-cream-100 hover:bg-white/10"
                  onClick={() => {
                    logout()
                    toast({ tone: 'info', title: 'Signed out', description: 'See you again soon.' })
                    onClose()
                  }}
                >
                  Sign out
                </Button>
              </div>
            </>
          ) : (
            <>
              <p className="font-display text-xl leading-snug">Sign in for faster checkout and Rewards</p>
              <div className="mt-4 flex gap-2">
                <Button to="/login" onClick={onClose} variant="lime" size="sm">
                  Sign in
                </Button>
                <Button to="/register" onClick={onClose} variant="ghost" size="sm" className="text-cream-100 hover:bg-white/10">
                  Create account
                </Button>
              </div>
            </>
          )}
        </div>

        {/* Delivery */}
        <button
          type="button"
          onClick={() => {
            onClose()
            onChangeLocation()
          }}
          className="mt-3 flex w-full items-center gap-3 rounded-2xl bg-white p-4 text-left shadow-soft"
        >
          <MapPin className="h-5 w-5 text-forest-500" />
          <span className="flex-1">
            <span className="block text-sm font-semibold text-forest-900">Deliver to {location.suburb}</span>
            <span className="block text-xs text-ink-500">Next slot: {slot.label}</span>
          </span>
          <span className="text-xs font-semibold text-forest-500">Change</span>
        </button>

        {/* Quick links */}
        <div className="mt-6 grid grid-cols-2 gap-2">
          {quickLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={onClose}
              className={
                'relative flex items-center gap-2.5 rounded-2xl p-3.5 text-sm font-semibold ' +
                (l.accent ? 'bg-tomato-50 text-tomato-500' : 'bg-white text-forest-900 shadow-soft')
              }
            >
              <l.icon className="h-4 w-4" />
              {l.label}
              {l.badge > 0 && (
                <span className="ml-auto rounded-full bg-lime-300 px-2 py-0.5 text-[0.65rem] text-forest-900">{l.badge}</span>
              )}
            </Link>
          ))}
        </div>

        {/* Aisles */}
        <p className="eyebrow mt-8 mb-3">Shop by aisle</p>
        <ul className="space-y-1">
          {categories.map((c, i) => (
            <motion.li
              key={c.slug}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.025 }}
            >
              <Link
                to={`/category/${c.slug}`}
                onClick={onClose}
                className="flex items-center gap-3 rounded-2xl p-2 transition active:bg-white"
              >
                <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl" style={{ background: c.tint }}>
                  {c.image ? (
                    <img loading="lazy" decoding="async" src={c.image} alt="" className="h-10 w-10 object-contain" />
                  ) : (
                    <c.icon className="h-5 w-5 text-forest-800" />
                  )}
                </span>
                <span className="flex-1 text-sm font-medium text-ink-800">{c.name}</span>
                <ChevronRight className="h-4 w-4 text-ink-300" />
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="space-y-2 border-t border-ink-100 p-5 text-sm text-ink-600">
        <a href={`tel:${STORE.supportPhone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-forest-900">
          <Phone className="h-4 w-4" /> {STORE.supportPhone}
        </a>
        <a href={`mailto:${STORE.supportEmail}`} className="flex items-center gap-2 hover:text-forest-900">
          <Mail className="h-4 w-4" /> {STORE.supportEmail}
        </a>
      </div>
    </Drawer>
  )
}

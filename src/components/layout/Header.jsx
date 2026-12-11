import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, Clock, Heart, MapPin, Menu, UserRound } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from '../common/Logo'
import IconButton from '../common/IconButton'
import AnnouncementBar from './AnnouncementBar'
import SearchBar from './SearchBar'
import CategoryNav from './CategoryNav'
import CartButton from './CartButton'
import MobileMenu from './MobileMenu'
import LocationSelector from './LocationSelector'
import { useScrollDirection } from '../../hooks/useScrollDirection'
import { useUser, useWishlist } from '../../hooks/useStore'
import { getNextSlot } from '../../utils/delivery'
import { cn } from '../../utils/cn'

function CountBadge({ count }) {
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.span
          key={count}
          initial={{ scale: 1.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 18 }}
          className="absolute top-1 right-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-tomato-500 px-1 text-[0.6rem] font-bold text-white ring-2 ring-cream-50"
        >
          {count}
        </motion.span>
      )}
    </AnimatePresence>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [locationOpen, setLocationOpen] = useState(false)
  const { scrolled, hidden } = useScrollDirection()
  const { user, location } = useUser()
  const { count: wishCount } = useWishlist()
  const slot = getNextSlot()

  // useCallback gives the modal/drawer a stable function, so their
  // Escape-key effect isn't torn down and re-added on every render.
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const closeLocation = useCallback(() => setLocationOpen(false), [])
  const openLocation = useCallback(() => setLocationOpen(true), [])

  return (
    <>
      <AnnouncementBar />

      <header
        className={cn(
          'sticky top-0 z-50 bg-cream-50/90 backdrop-blur-xl transition-shadow duration-300',
          // the aisle row carries the shadow while it's visible (desktop)
          scrolled && (hidden ? 'shadow-[0_8px_30px_-12px_rgb(15_42_29/0.18)]' : 'max-lg:shadow-[0_8px_30px_-12px_rgb(15_42_29/0.18)]')
        )}
      >
        <div className="container-page flex h-[72px] items-center gap-2 sm:gap-4 lg:gap-6">
          <IconButton icon={Menu} label="Open menu" onClick={() => setMenuOpen(true)} className="-ml-2 lg:hidden" />

          <Logo className="shrink-0" />

          {/* Delivery location (desktop) */}
          <button
            type="button"
            onClick={openLocation}
            className="group hidden shrink-0 items-center gap-2.5 rounded-2xl px-3 py-2 text-left transition hover:bg-forest-50 lg:flex"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lime-200 text-forest-900">
              <MapPin className="h-4 w-4" />
            </span>
            <span className="leading-tight">
              <span className="block text-[0.7rem] text-ink-500">Deliver to</span>
              <span className="flex items-center gap-1 text-sm font-semibold text-forest-900">
                {location.suburb}
                <ChevronDown className="h-3.5 w-3.5 transition group-hover:translate-y-0.5" />
              </span>
            </span>
          </button>

          <SearchBar className="hidden min-w-0 flex-1 md:block" />

          <div className="ml-auto flex items-center gap-0.5 sm:gap-1 md:ml-0">
            <Link
              to={user ? '/account' : '/login'}
              className="flex h-11 items-center gap-2 rounded-full px-2.5 text-forest-900 transition hover:bg-forest-900/5 xl:px-3"
              aria-label={user ? 'My account' : 'Sign in'}
            >
              <UserRound className="h-5 w-5" strokeWidth={1.8} />
              <span className="hidden text-left leading-tight xl:block">
                <span className="block text-[0.7rem] text-ink-500">{user ? `Hi, ${user.firstName}` : 'Hello, sign in'}</span>
                <span className="block text-sm font-semibold">{user ? 'My account' : 'Account'}</span>
              </span>
            </Link>

            <Link
              to="/wishlist"
              aria-label={`Favourites, ${wishCount} items`}
              className="relative flex h-11 w-11 items-center justify-center rounded-full text-forest-900 transition hover:bg-forest-900/5"
            >
              <Heart className="h-5 w-5" strokeWidth={1.8} />
              <CountBadge count={wishCount} />
            </Link>

            <div className="ml-1">
              <CartButton />
            </div>
          </div>
        </div>

        {/* Mobile: search + delivery row */}
        <div className="container-page space-y-2 pb-3 md:hidden">
          <SearchBar />
        </div>
        <button
          type="button"
          onClick={openLocation}
          className="flex w-full items-center gap-2 border-t border-ink-100 bg-lime-100/60 px-4 py-2 text-xs text-forest-900 sm:px-6 lg:hidden"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">
            Deliver to <strong>{location.suburb}</strong>
          </span>
          <span className="ml-auto flex shrink-0 items-center gap-1 text-forest-600">
            <Clock className="h-3.5 w-3.5" /> {slot.label}
          </span>
        </button>

        <CategoryNav collapsed={hidden} scrolled={scrolled} />
      </header>
      {/* Reserves the aisle row's 57px in the page flow (desktop). It never
          changes size, so hiding the row can't shift the page. */}
      <div aria-hidden="true" className="hidden h-[57px] lg:block" />

      <MobileMenu open={menuOpen} onClose={closeMenu} onChangeLocation={openLocation} />
      <LocationSelector open={locationOpen} onClose={closeLocation} />
    </>
  )
}

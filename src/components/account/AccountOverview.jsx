import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Heart, Package, PiggyBank, Sparkles, Wallet } from 'lucide-react'
import ProductRail from '../products/ProductRail'
import SectionHeading from '../common/SectionHeading'
import { products } from '../../data/products'
import { useUser, useWishlist } from '../../hooks/useStore'
import { getTier, pointsValue, TIERS } from '../../utils/rewards'
import { getOrderStatus } from '../../utils/orders'
import { formatCurrency } from '../../utils/formatCurrency'
import { TAGS } from '../../utils/catalog'
import { cn } from '../../utils/cn'

const dateFmt = new Intl.DateTimeFormat('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' })

export default function AccountOverview({ orders }) {
  const { user, preferences } = useUser()
  const { count: favourites } = useWishlist()
  const { tier, next, progress, toNext } = getTier(user.rewardsPoints)
  const spent = orders.reduce((s, o) => s + o.totals.total, 0)
  const saved = orders.reduce((s, o) => s + o.totals.savings + o.totals.discount, 0)
  const latest = orders[0]

  // "Picked for you": products matching the shopper's interests (set in
  // Preferences), otherwise the best-loved products.
  const interests = preferences.interests
  const picks = products
    .filter((p) => p.stock > 0 && (!interests.length || p.tags.some((t) => interests.includes(t))))
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, 10)

  const stats = [
    { icon: Package, label: 'Orders', value: orders.length, to: '?tab=orders' },
    { icon: Wallet, label: 'Total spent', value: formatCurrency(spent) },
    { icon: PiggyBank, label: 'Saved on specials', value: formatCurrency(saved) },
    { icon: Heart, label: 'Favourites', value: favourites, to: '/wishlist' },
  ]

  return (
    <div className="space-y-6">
      {/* Rewards card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="grain relative overflow-hidden rounded-[1.75rem] bg-forest-900 p-6 text-cream-50 sm:p-8"
      >
        <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-lime-300/15 blur-3xl" />
        <div className="relative flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold tracking-widest text-lime-300 uppercase">
              <Sparkles className="h-4 w-4" /> Fennel Rewards · {tier.name}
            </p>
            <p className="mt-3 font-display text-5xl tabular-nums">{user.rewardsPoints.toLocaleString('en-ZA')}</p>
            <p className="text-sm text-cream-200/70">points · worth {formatCurrency(pointsValue(user.rewardsPoints))} off a future shop</p>
          </div>
          <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm">
            <p className="text-cream-200/70">Your perk</p>
            <p className="font-semibold">{tier.perk}</p>
          </div>
        </div>
        <div className="relative mt-8">
          <div className="flex justify-between text-xs text-cream-200/70">
            {TIERS.map((t) => (
              <span key={t.name} className={cn(t.name === tier.name && 'font-bold text-lime-300')}>
                {t.name}
              </span>
            ))}
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-lime-300"
              initial={{ width: 0 }}
              animate={{ width: `${((TIERS.indexOf(tier) + progress) / (TIERS.length - 1)) * 100}%` }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <p className="mt-3 text-sm text-cream-200/80">
            {next ? (
              <>
                <strong className="text-cream-50">{toNext.toLocaleString('en-ZA')} points</strong> to {next.name}: {next.perk.toLowerCase()}.
              </>
            ) : (
              'You’re at our top tier. Thank you for shopping with us!'
            )}
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(({ icon: Icon, label, value, to }) => {
          const body = (
            <>
              <Icon className="h-5 w-5 text-forest-500" />
              <p className="mt-3 text-xl font-bold text-forest-900 tabular-nums">{value}</p>
              <p className="text-xs text-ink-500">{label}</p>
            </>
          )
          return to ? (
            <Link key={label} to={to} className="rounded-2xl bg-white p-4 shadow-soft transition hover:ring-2 hover:ring-lime-300">
              {body}
            </Link>
          ) : (
            <div key={label} className="rounded-2xl bg-white p-4 shadow-soft">
              {body}
            </div>
          )
        })}
      </div>

      <div className="rounded-[1.75rem] bg-white p-6 shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-sans text-lg font-bold">Latest order</h2>
          {latest && (
            <Link to="?tab=orders" className="flex items-center gap-1 text-sm font-semibold text-forest-700 hover:underline">
              All orders <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
        {latest ? (
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <div className="flex -space-x-3">
              {latest.items.slice(0, 4).map((i) => (
                <img loading="lazy" decoding="async" key={i.id} src={i.image} alt="" className="h-12 w-12 rounded-full bg-cream-100 object-cover ring-4 ring-white" />
              ))}
            </div>
            <div className="min-w-0 flex-1 text-sm">
              <p className="font-semibold text-forest-900">
                {latest.id} · {formatCurrency(latest.totals.total)}
              </p>
              <p className="text-ink-500">
                {latest.totals.count} items · {latest.delivery.label}
              </p>
            </div>
            <span className="rounded-full bg-lime-200 px-3 py-1 text-xs font-semibold text-forest-900">{getOrderStatus(latest).label}</span>
          </div>
        ) : (
          <p className="mt-3 text-sm text-ink-500">
            No orders yet.{' '}
            <Link to="/shop" className="font-semibold text-forest-700 hover:underline">
              Start your first shop
            </Link>
            . Every R1 earns 2 points.
          </p>
        )}
        <p className="mt-5 text-xs text-ink-400">Member since {dateFmt.format(new Date(user.memberSince))}</p>
      </div>

      <section>
        <SectionHeading
          eyebrow={interests.length ? `Because you like ${interests.map((t) => TAGS.find((x) => x.value === t)?.label.toLowerCase()).join(', ')}` : 'Picked for you'}
          title="Your shortlist"
          description={interests.length ? undefined : 'Tell us what you like in Preferences and we’ll tailor this.'}
        />
        <ProductRail products={picks} label="Recommended products" />
      </section>
    </div>
  )
}

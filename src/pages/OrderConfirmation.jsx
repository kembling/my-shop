import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Copy, CreditCard, MapPin, PackageCheck, Printer, RotateCcw, ShoppingBag, Sparkles, Truck, Clock, Check } from 'lucide-react'
import Button from '../components/common/Button'
import { getProduct, isPhoto } from '../data/products'
import { getCategory } from '../data/categories'
import { useCart, useToast } from '../hooks/useStore'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { readStorage } from '../utils/storage'
import { formatCurrency } from '../utils/formatCurrency'
import { STORAGE_KEYS } from '../utils/constants'
import { cn } from '../utils/cn'

const ease = [0.22, 1, 0.36, 1]
const COLORS = ['#c6f432', '#0f2a1d', '#e5533d', '#f6b73c', '#8bc34a']
const dateTime = new Intl.DateTimeFormat('en-ZA', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })

// Tracking for express orders, sped up so the demo shows every stage
// within a couple of minutes. Scheduled orders wait for their slot.
const STAGES = [
  { label: 'Order confirmed', icon: Check, at: 0 },
  { label: 'Being picked & packed', icon: ShoppingBag, at: 15 },
  { label: 'Out for delivery', icon: Truck, at: 45 },
  { label: 'Delivered', icon: PackageCheck, at: 90 },
]

function Confetti() {
  // Random values are created once (lazy useState), not on every render.
  const [pieces] = useState(() =>
    Array.from({ length: 36 }, (_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 900,
      y: 200 + Math.random() * 400,
      rotate: Math.random() * 720 - 360,
      delay: Math.random() * 0.3,
      size: 6 + Math.random() * 8,
      color: COLORS[i % COLORS.length],
      round: i % 3 === 0,
    }))
  )
  return (
    <div className="no-print pointer-events-none absolute inset-x-0 top-24 z-10 flex h-[640px] justify-center overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          animate={{ x: p.x, y: p.y, opacity: 0, rotate: p.rotate }}
          transition={{ duration: 1.8, delay: p.delay, ease: [0.1, 0.6, 0.4, 1] }}
          className={cn('absolute', p.round ? 'rounded-full' : 'rounded-sm')}
          style={{ width: p.size, height: p.round ? p.size : p.size * 0.5, background: p.color }}
        />
      ))}
    </div>
  )
}

function Tracking({ order }) {
  const [now, setNow] = useState(() => Date.now())
  const express = order.delivery.type === 'express'
  const elapsed = (now - new Date(order.placedAt).getTime()) / 1000
  const stage = express ? STAGES.filter((s) => elapsed >= s.at).length - 1 : 0

  useEffect(() => {
    if (!express || stage === STAGES.length - 1) return
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [express, stage])

  return (
    <div className="rounded-[1.75rem] bg-white p-6 shadow-soft sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-sans text-lg font-bold">Track your order</h2>
        <span className="rounded-full bg-lime-200 px-3 py-1 text-xs font-semibold text-forest-900">{express ? 'Simulated live tracking' : order.delivery.label}</span>
      </div>
      <ol className="relative mt-6 grid gap-6 sm:grid-cols-4 sm:gap-2">
        <div className="absolute top-5 right-[12.5%] left-[12.5%] hidden h-1 rounded-full bg-ink-100 sm:block" aria-hidden="true">
          <motion.div className="h-full rounded-full bg-forest-900" initial={{ width: 0 }} animate={{ width: `${(stage / (STAGES.length - 1)) * 100}%` }} transition={{ duration: 0.8, ease }} />
        </div>
        {STAGES.map((s, i) => {
          const done = i <= stage
          const current = i === stage
          return (
            <li key={s.label} className="relative flex items-center gap-4 sm:flex-col sm:text-center" aria-current={current ? 'step' : undefined}>
              <span
                className={cn(
                  'relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-500',
                  done ? 'bg-forest-900 text-lime-300' : 'bg-ink-100 text-ink-400'
                )}
              >
                {current && i < STAGES.length - 1 && <span className="absolute inset-0 animate-ping rounded-full bg-forest-900/30" />}
                <s.icon className="relative h-4.5 w-4.5" />
              </span>
              <span>
                <span className={cn('block text-sm font-semibold', done ? 'text-forest-900' : 'text-ink-400')}>{s.label}</span>
                {current && (
                  <span className="block text-xs text-ink-500">
                    {i === STAGES.length - 1 ? 'Enjoy your groceries!' : i > 0 ? 'In progress' : express ? 'Picking starts shortly' : 'We’ll pick it before your slot'}
                  </span>
                )}
              </span>
            </li>
          )
        })}
      </ol>
      {!express && <p className="mt-6 text-sm text-ink-500">We start picking about an hour before your slot and will SMS {order.customer.phone} when your driver is on the way.</p>}
    </div>
  )
}

export default function OrderConfirmation() {
  const [order] = useState(() => readStorage(STORAGE_KEYS.lastOrder, null))
  const { addItem } = useCart()
  const { toast } = useToast()
  useDocumentTitle(order ? `Order ${order.id} confirmed` : 'Order confirmation')

  if (!order) {
    return (
      <div className="container-page py-20 text-center">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-lime-200">
          <ShoppingBag className="h-9 w-9 text-forest-900" />
        </span>
        <h1 className="display-md mt-6">No recent order</h1>
        <p className="mt-3 text-ink-500">When you place an order, its confirmation will appear here.</p>
        <Button to="/shop" size="lg" iconRight={ArrowRight} className="mt-8">
          Start shopping
        </Button>
      </div>
    )
  }

  const { totals, address, delivery, payment, customer } = order

  function buyAgain() {
    let added = 0
    order.items.forEach((i) => {
      const p = getProduct(i.id)
      if (p && p.stock > 0) {
        addItem(p, i.qty, { silent: true })
        added += 1
      }
    })
    toast({ title: `${added} product${added === 1 ? '' : 's'} added to your trolley`, description: added < order.items.length ? 'Some items are sold out right now.' : 'Same as last time.' })
  }

  async function copyId() {
    try {
      await navigator.clipboard.writeText(order.id)
      toast({ title: 'Order number copied', description: order.id })
    } catch {
      toast({ tone: 'info', title: 'Your order number', description: order.id })
    }
  }

  return (
    <div className="relative container-page pt-8 pb-16">
      <Confetti />

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
        className="grain relative overflow-hidden rounded-[2rem] bg-forest-900 px-6 py-12 text-center text-cream-50 sm:py-16"
      >
        <motion.svg viewBox="0 0 52 52" className="mx-auto h-20 w-20" initial="hidden" animate="visible">
          <motion.circle cx="26" cy="26" r="24" fill="none" stroke="#c6f432" strokeWidth="3" variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1, transition: { duration: 0.6, ease } } }} />
          <motion.path d="M15 27 l7 7 l15 -16" fill="none" stroke="#c6f432" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1, transition: { duration: 0.4, delay: 0.5, ease } } }} />
        </motion.svg>
        <p className="eyebrow mt-6 text-lime-300!">Order confirmed</p>
        <h1 className="display-lg mt-3 text-cream-50!">Thank you, {customer.firstName}!</h1>
        <p className="mx-auto mt-4 max-w-lg text-cream-200/80">
          We’ve emailed a receipt to <strong className="text-cream-50">{customer.email}</strong>. Your groceries are in good hands.
        </p>
        <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2">
          <button type="button" onClick={copyId} className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold transition hover:bg-white/20">
            Order {order.id} <Copy className="h-3.5 w-3.5" />
          </button>
          <span className="rounded-full bg-white/10 px-4 py-2 text-sm">Placed {dateTime.format(new Date(order.placedAt))}</span>
        </div>
        {order.pointsEarned > 0 && (
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-lime-300 px-4 py-2 text-sm font-semibold text-forest-900">
            <Sparkles className="h-4 w-4" /> You earned {order.pointsEarned.toLocaleString('en-ZA')} Fennel Rewards points
          </p>
        )}
      </motion.section>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-6">
          <Tracking order={order} />

          <div className="grid grid-cols-1 gap-4 [overflow-wrap:anywhere] sm:grid-cols-2">
            <div className="rounded-[1.75rem] bg-white p-6 shadow-soft">
              <h3 className="flex items-center gap-2 font-sans text-sm font-bold text-forest-900">
                <MapPin className="h-4 w-4 text-forest-500" /> Delivering to
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">
                {customer.firstName} {customer.lastName}
                <br />
                {address.unit && (
                  <>
                    {address.unit}
                    <br />
                  </>
                )}
                {address.street}
                <br />
                {address.suburb}, {address.city} {address.postalCode}
              </p>
              {address.instructions && <p className="mt-3 rounded-xl bg-cream-100 p-3 text-xs text-ink-600">“{address.instructions}”</p>}
            </div>
            <div className="space-y-4 rounded-[1.75rem] bg-white p-6 shadow-soft">
              <div>
                <h3 className="flex items-center gap-2 font-sans text-sm font-bold text-forest-900">
                  <Clock className="h-4 w-4 text-forest-500" /> Delivery
                </h3>
                <p className="mt-2 text-sm text-ink-600">
                  {delivery.label}
                  {delivery.leaveAtDoor && <span className="block text-xs text-ink-400">Contact-free: left at your door</span>}
                </p>
              </div>
              <div>
                <h3 className="flex items-center gap-2 font-sans text-sm font-bold text-forest-900">
                  <CreditCard className="h-4 w-4 text-forest-500" /> Payment
                </h3>
                <p className="mt-2 text-sm text-ink-600">{payment.label}</p>
              </div>
            </div>
          </div>

          <div className="no-print flex flex-wrap gap-3">
            <Button to="/shop" iconRight={ArrowRight}>
              Continue shopping
            </Button>
            <Button variant="outline" icon={RotateCcw} onClick={buyAgain}>
              Buy these again
            </Button>
            <Button variant="ghost" icon={Printer} onClick={() => window.print()}>
              Print receipt
            </Button>
          </div>
        </div>

        <aside className="rounded-[1.75rem] bg-white p-6 shadow-soft lg:self-start">
          <h2 className="font-sans text-lg font-bold">Receipt</h2>
          <ul className="mt-4 divide-y divide-ink-100">
            {order.items.map((i) => (
              <li key={i.id} className="flex items-center gap-3 py-3">
                <img loading="lazy" decoding="async"
                  src={i.image}
                  alt=""
                  className={cn('h-11 w-11 shrink-0 rounded-xl', isPhoto(i) ? 'object-cover' : 'object-contain p-1')}
                  style={{ background: getCategory(i.category)?.tint }}
                />
                <span className="min-w-0 flex-1">
                  <Link to={`/product/${i.id}`} className="block truncate text-sm font-semibold text-forest-900 hover:underline">
                    {i.name}
                  </Link>
                  <span className="text-xs text-ink-500">
                    {i.qty} × {formatCurrency(i.price)}
                  </span>
                </span>
                <span className="text-sm font-semibold text-forest-900 tabular-nums">{formatCurrency(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-2 space-y-2 border-t border-ink-100 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-600">Subtotal ({totals.count} items)</dt>
              <dd className="font-semibold tabular-nums">{formatCurrency(totals.subtotal)}</dd>
            </div>
            {totals.savings > 0 && (
              <div className="flex justify-between text-tomato-500">
                <dt>Specials savings (included)</dt>
                <dd className="font-semibold tabular-nums">−{formatCurrency(totals.savings)}</dd>
              </div>
            )}
            {totals.discount > 0 && (
              <div className="flex justify-between text-forest-600">
                <dt>Promo {totals.promoCode}</dt>
                <dd className="font-semibold tabular-nums">−{formatCurrency(totals.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-ink-600">Delivery</dt>
              <dd className="font-semibold tabular-nums">{totals.deliveryFee === 0 ? 'Free' : formatCurrency(totals.deliveryFee)}</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-ink-100 pt-3">
              <dt className="font-semibold text-forest-900">Total paid</dt>
              <dd className="font-display text-2xl text-forest-900 tabular-nums">{formatCurrency(totals.total)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  )
}

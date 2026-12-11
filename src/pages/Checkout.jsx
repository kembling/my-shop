import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { ArrowLeft, ChevronDown, Lock, ShieldCheck } from 'lucide-react'
import CheckoutStep from '../components/checkout/CheckoutStep'
import AddressForm from '../components/checkout/AddressForm'
import SlotPicker from '../components/checkout/SlotPicker'
import PaymentForm from '../components/checkout/PaymentForm'
import CheckoutItems from '../components/checkout/CheckoutItems'
import PlacingOrder from '../components/checkout/PlacingOrder'
import OrderSummary from '../components/cart/OrderSummary'
import { deliveryAreas } from '../data/deliveryAreas'
import { useCart, useUser } from '../hooks/useStore'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { readStorage, removeStorage, writeStorage } from '../utils/storage'
import { formatCurrency } from '../utils/formatCurrency'
import { STORAGE_KEYS } from '../utils/constants'
import { cn } from '../utils/cn'

const STEPS = ['Your details', 'Delivery slot', 'Payment']

function initialDetails(user, location) {
  const saved = readStorage(STORAGE_KEYS.checkoutDetails, null)
  if (saved) return { ...saved, save: true }
  return {
    firstName: user?.firstName ?? '',
    lastName: user?.lastName ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    street: '',
    unit: '',
    suburb: location.suburb,
    postalCode: location.code,
    instructions: '',
    save: true,
  }
}

function makeOrderId() {
  return `FNL-${String(Date.now()).slice(-5)}${Math.floor(Math.random() * 10)}`
}

/**
 * Three steps held in one page's state: details -> slot -> payment.
 * Finished steps collapse into a summary with an Edit button.
 * Placing the order saves it to localStorage, empties the trolley and
 * moves to /order-confirmation.
 */
export default function Checkout() {
  const cart = useCart()
  const { user, location, setLocation, updateProfile, preferences } = useUser()
  const navigate = useNavigate()
  const [, setOrders] = useLocalStorage(STORAGE_KEYS.orders, [])
  const [step, setStep] = useState(0)
  const [details, setDetails] = useState(() => initialDetails(user, location))
  const [slot, setSlot] = useState(null)
  const [placing, setPlacing] = useState(false)
  const [stage, setStage] = useState(0)
  const [summaryOpen, setSummaryOpen] = useState(false)
  const timers = useRef([])
  useDocumentTitle('Checkout')

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  // Nothing to buy (and not mid-order): send the shopper back to the trolley.
  if (!cart.items.length && !placing) return <Navigate to="/cart" replace />

  const area = deliveryAreas.find((a) => a.suburb === details.suburb) ?? location
  const deliveryFee = slot ? slot.fee : cart.deliveryFee
  const total = cart.total - cart.deliveryFee + deliveryFee
  const status = (i) => (i === step ? 'active' : i < step ? 'done' : 'upcoming')

  function saveDetails(d) {
    setDetails(d)
    if (d.save) {
      // eslint-disable-next-line no-unused-vars
      const { save, ...rest } = d
      writeStorage(STORAGE_KEYS.checkoutDetails, rest)
    } else removeStorage(STORAGE_KEYS.checkoutDetails)
    // Keep the header's "Deliver to" in step with the address.
    const a = deliveryAreas.find((x) => x.suburb === d.suburb)
    if (a && a.suburb !== location.suburb) setLocation(a)
    setStep(1)
  }

  function placeOrder(payment) {
    setPlacing(true)
    setStage(0)
    const wait = (ms, fn) => timers.current.push(setTimeout(fn, ms))
    wait(700, () => setStage(1))
    wait(1400, () => setStage(2))
    wait(2300, () => {
      const order = {
        id: makeOrderId(),
        placedAt: new Date().toISOString(),
        items: cart.items.map(({ id, name, brand, price, originalPrice, image, weight, category, qty, substitute }) => ({ id, name, brand, price, originalPrice, image, weight, category, qty, substitute })),
        totals: {
          count: cart.count,
          subtotal: cart.subtotal,
          savings: cart.savings,
          discount: cart.discount,
          promoCode: cart.promoActive ? cart.promo.code : null,
          deliveryFee,
          total,
        },
        customer: { firstName: details.firstName, lastName: details.lastName, email: details.email, phone: details.phone },
        address: { street: details.street, unit: details.unit, suburb: details.suburb, city: area.city, postalCode: details.postalCode, instructions: details.instructions },
        delivery: { ...slot, eta: area.eta },
        payment,
        pointsEarned: user ? Math.round(total * 2) : 0,
      }
      setOrders((list) => [order, ...list].slice(0, 20))
      writeStorage(STORAGE_KEYS.lastOrder, order)
      if (user) updateProfile({ rewardsPoints: (user.rewardsPoints ?? 0) + order.pointsEarned })
      navigate('/order-confirmation', { replace: true })
      cart.clearCart()
    })
  }

  const summary = (
    <OrderSummary
      showPromo={!placing}
      deliveryFee={deliveryFee}
      deliveryLabel={slot?.type === 'express' ? 'Express delivery' : 'Delivery'}
      action={null}
    >
      <CheckoutItems items={cart.items} />
    </OrderSummary>
  )

  return (
    <div className="container-page pt-6 pb-16 lg:pt-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link to="/cart" className="flex items-center gap-2 text-sm font-semibold text-ink-500 transition hover:text-forest-900">
          <ArrowLeft className="h-4 w-4" /> Back to trolley
        </Link>
        <p className="flex items-center gap-1.5 text-xs font-semibold text-forest-600">
          <Lock className="h-3.5 w-3.5" /> Secure checkout
        </p>
      </div>

      <div className="mt-6 flex items-end justify-between gap-6">
        <h1 className="display-md">Checkout</h1>
        <ol className="hidden items-center gap-2 text-xs font-semibold sm:flex" aria-label="Checkout progress">
          {STEPS.map((label, i) => (
            <li key={label} className="flex items-center gap-2">
              <span className={cn('rounded-full px-3 py-1.5 transition-colors', i === step ? 'bg-forest-900 text-cream-50' : i < step ? 'bg-lime-200 text-forest-900' : 'bg-ink-100 text-ink-400')}>
                {i + 1}. {label}
              </span>
              {i < STEPS.length - 1 && <span className="h-px w-4 bg-ink-200" />}
            </li>
          ))}
        </ol>
      </div>

      {/* Mobile: collapsible summary above the steps */}
      <div className="mt-6 lg:hidden">
        <button
          type="button"
          onClick={() => setSummaryOpen((o) => !o)}
          aria-expanded={summaryOpen}
          className="flex w-full items-center justify-between rounded-2xl bg-white px-5 py-4 text-sm font-semibold text-forest-900 shadow-soft"
        >
          <span className="flex items-center gap-2">
            {summaryOpen ? 'Hide' : 'Show'} order summary
            <ChevronDown className={cn('h-4 w-4 transition-transform', summaryOpen && 'rotate-180')} />
          </span>
          <span className="text-base tabular-nums">{formatCurrency(total)}</span>
        </button>
        {summaryOpen && <div className="mt-3">{summary}</div>}
      </div>

      <div className="mt-6 grid gap-8 lg:mt-8 lg:grid-cols-[1fr_400px] lg:gap-10">
        <div className="space-y-4">
          <CheckoutStep
            number={1}
            title="Your details"
            status={status(0)}
            onEdit={() => setStep(0)}
            summary={
              <>
                <p className="font-semibold text-forest-900">
                  {details.firstName} {details.lastName}
                </p>
                <p>
                  {details.email} · {details.phone}
                </p>
                <p>
                  {[details.unit, details.street, details.suburb, area.city, details.postalCode].filter(Boolean).join(', ')}
                </p>
              </>
            }
          >
            {!user && (
              <p className="mb-5 rounded-2xl bg-cream-100 px-4 py-3 text-sm text-ink-600">
                You’re checking out as a guest. Your details stay on this device.
              </p>
            )}
            <AddressForm initial={details} onSubmit={saveDetails} />
          </CheckoutStep>

          <CheckoutStep
            number={2}
            title="Delivery slot"
            status={status(1)}
            onEdit={() => setStep(1)}
            summary={
              slot && (
                <p>
                  <span className="font-semibold text-forest-900">{slot.label}</span> · {slot.fee === 0 ? 'Free delivery' : formatCurrency(slot.fee)}
                  {slot.leaveAtDoor && ' · contact-free'}
                </p>
              )
            }
          >
            <SlotPicker
              initial={slot ?? { leaveAtDoor: preferences.leaveAtDoor }}
              standardFee={cart.deliveryFee}
              eta={area.eta}
              onSubmit={(s) => {
                setSlot(s)
                setStep(2)
              }}
            />
          </CheckoutStep>

          <CheckoutStep number={3} title="Payment" status={status(2)}>
            <PaymentForm total={total} placing={placing} onSubmit={placeOrder} />
          </CheckoutStep>

          <p className="flex items-center justify-center gap-2 pt-2 text-xs text-ink-400">
            <ShieldCheck className="h-4 w-4" /> Demo checkout: no real payment is taken and card numbers are never stored.
          </p>
        </div>

        <aside className="hidden lg:sticky lg:top-[150px] lg:block lg:self-start">
          {summary}
        </aside>
      </div>

      <AnimatePresence>{placing && <PlacingOrder stage={stage} />}</AnimatePresence>
    </div>
  )
}

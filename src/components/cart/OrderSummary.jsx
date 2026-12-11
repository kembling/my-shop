import { Lock, ShieldCheck } from 'lucide-react'
import Button from '../common/Button'
import PromoCodeForm from './PromoCodeForm'
import { useCart } from '../../hooks/useStore'
import { formatCurrency } from '../../utils/formatCurrency'
import { cn } from '../../utils/cn'

/**
 * Totals card shared by the trolley page and (in Phase 7) checkout.
 * Every figure comes from CartProvider, so it can't disagree with the
 * header button or the mini trolley.
 */
export default function OrderSummary({ showPromo = true, action, className, deliveryFee: feeOverride, deliveryLabel = 'Delivery', children }) {
  const cart = useCart()
  const { count, subtotal, savings, discount, promo, promoActive } = cart
  // Checkout can override delivery (e.g. express costs extra even when
  // the trolley qualifies for free standard delivery).
  const deliveryFee = feeOverride ?? cart.deliveryFee
  const total = cart.total - cart.deliveryFee + deliveryFee

  const rows = [
    [`Subtotal (${count} item${count === 1 ? '' : 's'})`, formatCurrency(subtotal)],
    savings > 0 && ['Specials savings', `−${formatCurrency(savings)}`, 'text-tomato-500', 'Already included in the subtotal'],
    promoActive && discount > 0 && [`Promo ${promo.code}`, `−${formatCurrency(discount)}`, 'text-forest-600'],
    [deliveryLabel, deliveryFee === 0 ? 'Free' : formatCurrency(deliveryFee), deliveryFee === 0 ? 'text-forest-600 font-bold' : ''],
  ].filter(Boolean)

  return (
    <div className={cn('rounded-[1.75rem] bg-white p-6 shadow-soft', className)}>
      <h2 className="font-sans text-lg font-bold">Order summary</h2>
      {children}
      <dl className="mt-5 space-y-3 text-sm">
        {rows.map(([label, value, tone, hint]) => (
          <div key={label} className="flex justify-between gap-3">
            <dt className="text-ink-600">
              {label}
              {hint && <span className="block text-xs text-ink-400">{hint}</span>}
            </dt>
            <dd className={cn('font-semibold text-forest-900 tabular-nums', tone)}>{value}</dd>
          </div>
        ))}
      </dl>
      {showPromo && (
        <div className="mt-5 border-t border-ink-100 pt-5">
          <PromoCodeForm />
        </div>
      )}
      <div className="mt-5 flex items-baseline justify-between border-t border-ink-100 pt-5">
        <span className="font-semibold text-forest-900">Total</span>
        <span className="font-display text-3xl text-forest-900 tabular-nums">{formatCurrency(total)}</span>
      </div>
      <p className="mt-1 text-right text-xs text-ink-400">VAT included</p>
      {action !== undefined ? (
        action
      ) : (
        <Button to="/checkout" size="lg" icon={Lock} className="mt-5 w-full">
          Go to checkout
        </Button>
      )}
      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-ink-400">
        <ShieldCheck className="h-3.5 w-3.5" /> Secure checkout · no payment is taken in this demo
      </p>
    </div>
  )
}

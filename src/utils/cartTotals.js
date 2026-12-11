import { DELIVERY } from './constants'
import { promos } from '../data/promos'

// Money is rounded to the cent at every step, as a till would, so totals
// never show up as 404.94000000000005 in a saved order.
const cents = (n) => Math.round(n * 100) / 100

/**
 * Everything the trolley, checkout and receipt show, worked out from the
 * cart lines and the applied promo code. A pure function (same input,
 * same output, no React), so it's easy to unit test.
 */
export function calculateTotals(items, promoCode = null) {
  const count = items.reduce((sum, i) => sum + i.qty, 0)
  const subtotal = cents(items.reduce((sum, i) => sum + i.price * i.qty, 0))
  const savings = cents(items.reduce((sum, i) => sum + Math.max(0, (i.originalPrice ?? i.price) - i.price) * i.qty, 0))
  // A promo stays applied, but only counts while its minimum spend is met.
  const promo = promoCode ? (promos[promoCode] ?? null) : null
  const promoShortfall = promo ? cents(Math.max(0, promo.minSpend - subtotal)) : 0
  const promoActive = Boolean(promo) && promoShortfall === 0 && count > 0
  const discount = promoActive ? cents(Math.min(subtotal, promo.apply(items))) : 0
  const qualifiesFree = subtotal >= DELIVERY.freeThreshold || (promoActive && Boolean(promo.freeDelivery))
  const deliveryFee = count === 0 || qualifiesFree ? 0 : DELIVERY.fee
  return {
    count,
    subtotal,
    savings,
    promo,
    promoActive,
    promoShortfall,
    discount,
    deliveryFee,
    total: cents(subtotal - discount + deliveryFee),
    freeDeliveryRemaining: cents(Math.max(0, DELIVERY.freeThreshold - subtotal)),
    freeDeliveryProgress: Math.min(1, subtotal / DELIVERY.freeThreshold),
  }
}

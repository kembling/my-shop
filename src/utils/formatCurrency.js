import { STORE } from './constants'

// Intl.NumberFormat is created once and reused: building it is relatively
// expensive, formatting with it is cheap.
const zar = new Intl.NumberFormat(STORE.locale, {
  style: 'currency',
  currency: STORE.currency,
  minimumFractionDigits: 2,
})

/** formatCurrency(49.99) -> "R 49,99" */
export function formatCurrency(amount) {
  return zar.format(Number(amount) || 0)
}

/** Percentage saved between an original and a current price (0 when none). */
export function discountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return 0
  return Math.round(((originalPrice - price) / originalPrice) * 100)
}

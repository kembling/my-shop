import { formatCurrency } from './formatCurrency'

// Supermarkets show a comparable unit price (R/kg, R/L) under the shelf
// price so shoppers can compare pack sizes. We parse the weight string:
// '500g' -> R/kg, '1.5L' -> R/L, '4 x 70g' -> R/kg on 280g.
export function unitPrice(product) {
  const match = /^(?:(\d+)\s*x\s*)?([\d.]+)\s*(kg|g|l|ml)$/i.exec(product.weight.trim())
  if (!match) return null
  const count = Number(match[1] ?? 1)
  const amount = Number(match[2]) * count
  const unit = match[3].toLowerCase()
  const base = unit === 'g' || unit === 'ml' ? amount / 1000 : amount
  const label = unit === 'g' || unit === 'kg' ? 'kg' : 'L'
  if (!base) return null
  return `${formatCurrency(product.price / base)}/${label}`
}

export function savings(product) {
  return product.originalPrice && product.originalPrice > product.price ? product.originalPrice - product.price : 0
}

export const tagLabels = {
  organic: 'Organic',
  local: 'Local',
  seasonal: 'In season',
  'free-range': 'Free-range',
  'baked-today': 'Baked today',
}

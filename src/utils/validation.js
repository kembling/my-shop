// Form helpers for checkout and accounts. Pure functions: easy to test and
// shared by every form.

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())

// South African numbers: 10 digits starting with 0 (e.g. 082 123 4567),
// or +27 followed by 9 digits.
export function isSaPhone(v) {
  const digits = v.replace(/[\s()-]/g, '')
  return /^0[1-8]\d{8}$/.test(digits) || /^\+27[1-8]\d{8}$/.test(digits)
}

export function formatSaPhone(v) {
  const d = v.replace(/[^\d+]/g, '')
  if (d.startsWith('+')) return d.slice(0, 12)
  const n = d.slice(0, 10)
  return [n.slice(0, 3), n.slice(3, 6), n.slice(6)].filter(Boolean).join(' ')
}

export const isPostalCode = (v) => /^\d{4}$/.test(v.trim())

// ---- Cards (validated only; never stored) ---------------------------
export function cardBrand(number) {
  const n = number.replace(/\D/g, '')
  if (/^4/.test(n)) return 'Visa'
  if (/^(5[1-5]|2[2-7])/.test(n)) return 'Mastercard'
  if (/^3[47]/.test(n)) return 'Amex'
  return null
}

export function formatCardNumber(v) {
  const n = v.replace(/\D/g, '').slice(0, cardBrand(v) === 'Amex' ? 15 : 16)
  if (cardBrand(n) === 'Amex') return [n.slice(0, 4), n.slice(4, 10), n.slice(10)].filter(Boolean).join(' ')
  return n.replace(/(\d{4})(?=\d)/g, '$1 ')
}

/** Luhn checksum: the check every real card number passes. */
export function isValidCardNumber(v) {
  const n = v.replace(/\D/g, '')
  if (n.length < 13 || n.length > 19) return false
  let sum = 0
  let double = false
  for (let i = n.length - 1; i >= 0; i--) {
    let d = Number(n[i])
    if (double) {
      d *= 2
      if (d > 9) d -= 9
    }
    sum += d
    double = !double
  }
  return sum % 10 === 0
}

export function formatExpiry(v) {
  const n = v.replace(/\D/g, '').slice(0, 4)
  return n.length > 2 ? `${n.slice(0, 2)}/${n.slice(2)}` : n
}

export function isValidExpiry(v, now = new Date()) {
  const m = /^(\d{2})\/(\d{2})$/.exec(v)
  if (!m) return false
  const month = Number(m[1])
  const year = 2000 + Number(m[2])
  if (month < 1 || month > 12) return false
  const endOfMonth = new Date(year, month, 1) // first day of the following month
  return endOfMonth > now && year < now.getFullYear() + 20
}

export const isValidCvv = (v, brand) => (brand === 'Amex' ? /^\d{4}$/ : /^\d{3}$/).test(v)

// ---- Passwords ------------------------------------------------------
export const passwordRules = [
  { label: 'At least 8 characters', test: (p) => p.length >= 8 },
  { label: 'An uppercase letter', test: (p) => /[A-Z]/.test(p) },
  { label: 'A number', test: (p) => /\d/.test(p) },
  { label: 'A symbol (e.g. ! or #)', test: (p) => /[^A-Za-z0-9]/.test(p) },
]

export const isStrongEnough = (p) => passwordRules.filter((r) => r.test(p)).length >= 3 && p.length >= 8

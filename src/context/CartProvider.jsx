import { useCallback, useMemo } from 'react'
import { CartContext } from './contexts'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useToast, useUser } from '../hooks/useStore'
import { STORAGE_KEYS } from '../utils/constants'
import { calculateTotals } from '../utils/cartTotals'
import { promos } from '../data/promos'

// The cart stores a small snapshot of each product (not just the id) so the
// cart drawer and checkout can render even before the catalogue loads.
function snapshot(product) {
  const { id, name, brand, price, originalPrice, image, weight, stock, category } = product
  return { id, name, brand, price, originalPrice, image, weight, stock, category }
}

export default function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage(STORAGE_KEYS.cart, [])
  const [promoCode, setPromoCode] = useLocalStorage(STORAGE_KEYS.promo, null)
  const { toast } = useToast()
  const { preferences } = useUser()

  const addItem = useCallback(
    (product, qty = 1, { silent = false } = {}) => {
      setItems((current) => {
        const existing = current.find((i) => i.id === product.id)
        const max = product.stock ?? 99
        if (existing) {
          return current.map((i) => (i.id === product.id ? { ...i, qty: Math.min(i.qty + qty, max) } : i))
        }
        return [...current, { ...snapshot(product), qty: Math.min(qty, max), substitute: preferences.substitutions }]
      })
      if (!silent) {
        toast({ title: 'Added to trolley', description: `${qty} × ${product.name}`, image: product.image })
      }
    },
    [setItems, toast, preferences.substitutions]
  )

  const updateQty = useCallback(
    (id, qty) => {
      setItems((current) =>
        qty <= 0
          ? current.filter((i) => i.id !== id)
          : current.map((i) => (i.id === id ? { ...i, qty: Math.min(qty, i.stock ?? 99) } : i))
      )
    },
    [setItems]
  )

  const removeItem = useCallback(
    (id) => {
      const line = items.find((i) => i.id === id)
      if (!line) return
      setItems((current) => current.filter((i) => i.id !== id))
      // "Undo" puts the line back exactly as it was.
      toast({
        tone: 'info',
        title: 'Removed from trolley',
        description: line.name,
        image: line.image,
        action: { label: 'Undo', onClick: () => setItems((c) => (c.some((i) => i.id === line.id) ? c : [...c, line])) },
      })
    },
    [items, setItems, toast]
  )

  const clearCart = useCallback(() => {
    setItems([])
    setPromoCode(null)
  }, [setItems, setPromoCode])

  // Per-line "allow substitutes" choice, like real grocery apps offer.
  const setSubstitute = useCallback(
    (id, allowed) => setItems((current) => current.map((i) => (i.id === id ? { ...i, substitute: allowed } : i))),
    [setItems]
  )

  /** Validates and applies a code. Returns { ok, message } for the form. */
  const applyPromo = useCallback(
    (raw) => {
      const code = raw.trim().toUpperCase()
      const promo = promos[code]
      if (!code) return { ok: false, message: 'Enter a promo code.' }
      if (!promo) return { ok: false, message: `“${code}” isn’t a valid code.` }
      if (promoCode === code) return { ok: false, message: 'That code is already applied.' }
      setPromoCode(code)
      return { ok: true, message: `${promo.label} applied.` }
    },
    [promoCode, setPromoCode]
  )
  const removePromo = useCallback(() => setPromoCode(null), [setPromoCode])

  // Derived values are calculated from `items`, never stored separately,
  // so they can never drift out of sync with the cart contents.
  // The maths lives in utils/cartTotals.js (pure + unit tested).
  const totals = useMemo(() => calculateTotals(items, promoCode), [items, promoCode])

  const getQty = useCallback((id) => items.find((i) => i.id === id)?.qty ?? 0, [items])

  const value = useMemo(
    () => ({ items, ...totals, addItem, updateQty, removeItem, clearCart, getQty, setSubstitute, applyPromo, removePromo }),
    [items, totals, addItem, updateQty, removeItem, clearCart, getQty, setSubstitute, applyPromo, removePromo]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

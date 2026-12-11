import { describe, expect, it } from 'vitest'
import { calculateTotals } from '../cartTotals'

const line = (over) => ({ id: 'x', price: 10, originalPrice: null, qty: 1, category: 'pantry', ...over })

describe('calculateTotals', () => {
  it('is all zero for an empty trolley (no delivery fee)', () => {
    const t = calculateTotals([])
    expect(t).toMatchObject({ count: 0, subtotal: 0, deliveryFee: 0, total: 0 })
  })

  it('adds quantities, savings and the R35 delivery fee under R450', () => {
    const t = calculateTotals([line({ price: 24.99, originalPrice: 29.99, qty: 2 }), line({ id: 'y', price: 99.99 })])
    expect(t.count).toBe(3)
    expect(t.subtotal).toBe(149.97)
    expect(t.savings).toBe(10)
    expect(t.deliveryFee).toBe(35)
    expect(t.total).toBe(184.97)
    expect(t.freeDeliveryRemaining).toBe(300.03)
  })

  it('rounds money to the cent (no floating point tails)', () => {
    const t = calculateTotals([line({ price: 0.1, qty: 3 }), line({ id: 'y', price: 0.2 })])
    expect(t.subtotal).toBe(0.5)
    expect(String(t.total)).toBe('35.5')
  })

  it('delivers free from exactly R450', () => {
    const t = calculateTotals([line({ price: 450 })])
    expect(t.deliveryFee).toBe(0)
    expect(t.freeDeliveryProgress).toBe(1)
  })

  it('FRESH10 takes 10% off fresh aisles only', () => {
    const items = [line({ price: 100, category: 'fruits-vegetables' }), line({ id: 'y', price: 100, category: 'pantry' })]
    const t = calculateTotals(items, 'FRESH10')
    expect(t.discount).toBe(10)
    expect(t.total).toBe(225)
  })

  it('FRESH10 is capped at R100', () => {
    const t = calculateTotals([line({ price: 2000, category: 'meat-poultry' })], 'FRESH10')
    expect(t.discount).toBe(100)
  })

  it('WELCOME50 waits for R300 and reports the shortfall', () => {
    const under = calculateTotals([line({ price: 250 })], 'WELCOME50')
    expect(under.promoActive).toBe(false)
    expect(under.discount).toBe(0)
    expect(under.promoShortfall).toBe(50)

    const over = calculateTotals([line({ price: 300 })], 'WELCOME50')
    expect(over.promoActive).toBe(true)
    expect(over.total).toBe(300 - 50 + 35)
  })

  it('FREEDEL removes the delivery fee', () => {
    const t = calculateTotals([line({ price: 50 })], 'FREEDEL')
    expect(t.deliveryFee).toBe(0)
    expect(t.total).toBe(50)
  })

  it('ignores unknown promo codes', () => {
    const t = calculateTotals([line({ price: 50 })], 'NOPE')
    expect(t.promo).toBeNull()
    expect(t.total).toBe(85)
  })

  it('never discounts below zero', () => {
    const t = calculateTotals([line({ price: 300 })], 'WELCOME50')
    expect(t.discount).toBeLessThanOrEqual(t.subtotal)
  })
})

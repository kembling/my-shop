import { describe, expect, it } from 'vitest'
import { getNextSlot, getSlotDays, getSlotsFor } from '../delivery'
import { getOrderStatus } from '../orders'
import { getTier, pointsValue } from '../rewards'
import { unitPrice } from '../product'

describe('delivery slots', () => {
  it('offers the next slot two hours ahead', () => {
    expect(getNextSlot(new Date(2026, 11, 11, 10, 30)).label).toBe('Today 12:00–13:00')
  })

  it('opens at 08:00 for early birds', () => {
    expect(getNextSlot(new Date(2026, 11, 11, 4, 0)).label).toBe('Today 08:00–09:00')
  })

  it('rolls over to tomorrow in the evening', () => {
    expect(getNextSlot(new Date(2026, 11, 11, 19, 0)).day).toBe('Tomorrow')
  })

  it('lists 7 days with local date keys', () => {
    const days = getSlotDays(new Date(2026, 11, 31, 23, 30))
    expect(days).toHaveLength(7)
    expect(days[0]).toMatchObject({ key: '2026-12-31', label: 'Today' })
    expect(days[1]).toMatchObject({ key: '2027-01-01', label: 'Tomorrow' })
  })

  it('marks slots inside the picking buffer as past', () => {
    const now = new Date(2026, 11, 11, 13, 15)
    const slots = getSlotsFor(getSlotDays(now)[0], now)
    expect(slots.filter((s) => s.reason === 'past').map((s) => s.start)).toEqual([8, 9, 10, 11, 12, 13, 14])
    expect(slots).toHaveLength(12)
  })

  it('"full" slots stay the same on every call', () => {
    const now = new Date(2026, 11, 11, 6)
    const day = getSlotDays(now)[2]
    expect(getSlotsFor(day, now)).toEqual(getSlotsFor(day, now))
  })
})

describe('order status', () => {
  const placedAt = new Date(2026, 11, 11, 12, 0, 0).toISOString()
  const at = (s) => new Date(placedAt).getTime() + s * 1000

  it('moves an express order along the timeline', () => {
    const order = { placedAt, delivery: { type: 'express' } }
    expect(getOrderStatus(order, at(10)).key).toBe('picking')
    expect(getOrderStatus(order, at(50)).key).toBe('out')
    expect(getOrderStatus(order, at(95)).key).toBe('delivered')
  })

  it('delivers a scheduled order once its slot ends', () => {
    const order = { placedAt, delivery: { type: 'scheduled', dayKey: '2026-12-12', slotId: '2026-12-12-14' } }
    expect(getOrderStatus(order, new Date(2026, 11, 12, 14, 30).getTime()).key).toBe('scheduled')
    expect(getOrderStatus(order, new Date(2026, 11, 12, 15, 0).getTime()).key).toBe('delivered')
  })
})

describe('rewards', () => {
  it('works out tiers and progress', () => {
    expect(getTier(1240)).toMatchObject({ tier: { name: 'Green' }, next: { name: 'Gold' }, toNext: 760 })
    expect(getTier(2000).tier.name).toBe('Gold')
    expect(getTier(9000)).toMatchObject({ tier: { name: 'Platinum' }, next: null, progress: 1 })
  })

  it('values 100 points at R1', () => {
    expect(pointsValue(1240)).toBe(12.4)
  })
})

describe('unit prices', () => {
  const p = (weight, price) => ({ weight, price })
  it('shows R/kg and R/L like a shelf label', () => {
    expect(unitPrice(p('500g', 50))).toMatch(/100,00\/kg$/)
    expect(unitPrice(p('1.5L', 30))).toMatch(/20,00\/L$/)
    expect(unitPrice(p('4 x 250ml', 40))).toMatch(/40,00\/L$/)
  })
  it('skips pack sizes it cannot compare', () => {
    expect(unitPrice(p('12 pack', 50))).toBeNull()
  })
})

// Order status is worked out from the clock rather than stored, so it is
// always current: express orders "arrive" ~90s after placing (demo speed),
// scheduled ones once their slot has passed.
export function getSlotEnd(order) {
  const d = order.delivery
  if (d.type !== 'scheduled' || !d.dayKey || !d.slotId) return null
  const [y, m, day] = d.dayKey.split('-').map(Number)
  const startHour = Number(d.slotId.split('-').pop())
  return new Date(y, m - 1, day, startHour + 1)
}

export function getOrderStatus(order, now = Date.now()) {
  const placed = new Date(order.placedAt).getTime()
  if (order.delivery.type === 'express') {
    const s = (now - placed) / 1000
    if (s >= 90) return { key: 'delivered', label: 'Delivered', tone: 'done' }
    if (s >= 45) return { key: 'out', label: 'Out for delivery', tone: 'active' }
    return { key: 'picking', label: 'Being picked', tone: 'active' }
  }
  const end = getSlotEnd(order)
  if (end && now >= end.getTime()) return { key: 'delivered', label: 'Delivered', tone: 'done' }
  return { key: 'scheduled', label: 'Scheduled', tone: 'pending' }
}

// Delivery runs 08:00–20:00. The next slot starts on the next full hour
// after a one-hour picking buffer; late in the day it rolls to tomorrow.
const OPEN = 8
const CLOSE = 20

export function getNextSlot(now = new Date()) {
  let start = now.getHours() + 2
  let day = 'Today'
  if (start < OPEN) start = OPEN
  if (start >= CLOSE) {
    start = OPEN
    day = 'Tomorrow'
  }
  const pad = (h) => `${String(h).padStart(2, '0')}:00`
  return { day, label: `${day} ${pad(start)}–${pad(start + 1)}` }
}

// ---- Scheduled slots for checkout -----------------------------------
const weekdayFmt = new Intl.DateTimeFormat('en-ZA', { weekday: 'short' })
const dateFmt = new Intl.DateTimeFormat('en-ZA', { day: 'numeric', month: 'short' })
const pad = (h) => `${String(h).padStart(2, '0')}:00`
// Local-date key (toISOString would use UTC and can be a day off in SA).
const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
/** The next 7 delivery days, starting today. */
export function getSlotDays(now = new Date()) {
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)
    return {
      key: dayKey(date),
      date,
      label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : weekdayFmt.format(date),
      sub: dateFmt.format(date),
    }
  })
}

/**
 * Hourly slots 08:00–20:00 for a day. Today's slots inside the 2-hour
 * picking buffer are unavailable, and a few popular slots are "full"
 * (picked deterministically from the date so they don't jump around).
 */
export function getSlotsFor(day, now = new Date()) {
  const isToday = day.key === getSlotDays(now)[0].key
  const seed = day.date.getDate() * 31 + day.date.getMonth()
  return Array.from({ length: CLOSE - OPEN }, (_, i) => {
    const start = OPEN + i
    const past = isToday && start < now.getHours() + 2
    const full = !past && (seed + start * 7) % 9 === 0
    return { id: `${day.key}-${start}`, start, label: `${pad(start)}–${pad(start + 1)}`, available: !past && !full, reason: past ? 'past' : full ? 'full' : null }
  })
}

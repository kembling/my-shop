// Fennel Rewards: 2 points per R1 spent. 100 points = R1 off a future shop.
export const TIERS = [
  { name: 'Green', min: 0, perk: 'Member prices on weekly specials' },
  { name: 'Gold', min: 2000, perk: 'Free delivery on Tuesdays' },
  { name: 'Platinum', min: 6000, perk: 'Free express delivery, every order' },
]

export function getTier(points) {
  const index = TIERS.reduce((found, t, i) => (points >= t.min ? i : found), 0)
  const tier = TIERS[index]
  const next = TIERS[index + 1] ?? null
  const progress = next ? (points - tier.min) / (next.min - tier.min) : 1
  return { tier, next, progress, toNext: next ? next.min - points : 0 }
}

export const pointsValue = (points) => points / 100

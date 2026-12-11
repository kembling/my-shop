// Mock reviews. Each product gets a stable set picked from a pool using a
// tiny seeded random generator, so the same product always shows the same
// reviews (no flicker between visits) without storing 78 × N reviews.

const names = ['Thandi M.', 'Pieter V.', 'Ayesha K.', 'Sipho N.', 'Chantelle B.', 'Lerato D.', 'Johan S.', 'Naledi P.', 'Ravi G.', 'Megan F.', 'Bongani Z.', 'Fatima A.']
const suburbs = ['Sandton', 'Rosebank', 'Claremont', 'Umhlanga', 'Centurion', 'Fourways', 'Sea Point', 'Ballito']

const pool = {
  5: [
    ['Exactly as pictured', 'Arrived fresh and well packed. You can tell the quality is a step up from my usual shop.'],
    ['Weekly staple now', 'I order this every week. Consistent quality every single time, and the driver was lovely.'],
    ['Better than in store', 'Honestly fresher than what I pick myself. The 60-minute delivery is a game changer.'],
    ['The family loves it', 'Gone within two days in our house. Will definitely be ordering again.'],
  ],
  4: [
    ['Very good', 'Great quality and good value, especially on special. Packaging could use less plastic.'],
    ['Solid choice', 'Tastes great. Knocked off a star because the delivery slot ran ten minutes late.'],
    ['Would buy again', 'Good product, fair price. Exactly what I needed for a weeknight dinner.'],
  ],
  3: [
    ['Decent', 'Fine for the price, but I have had better. Still convenient to add to my order.'],
    ['Okay', 'Not bad at all, just not as special as the reviews made it sound.'],
  ],
}

function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

export function getSeedReviews(product) {
  const rand = seeded(Number(product.id.replace(/\D/g, '')) * 7919)
  const count = 3 + Math.floor(rand() * 2)
  const out = []
  const nameBase = Math.floor(rand() * names.length)
  for (let i = 0; i < count; i++) {
    // Skew stars toward the product's rating.
    const r = rand()
    const stars = product.rating >= 4.6 ? (r < 0.75 ? 5 : 4) : product.rating >= 4.3 ? (r < 0.5 ? 5 : r < 0.9 ? 4 : 3) : r < 0.3 ? 5 : r < 0.75 ? 4 : 3
    // Pick an unused review text for this star level (fall back to any).
    const options = pool[stars].filter(([t]) => !out.some((o) => o.title === t))
    const list = options.length ? options : pool[stars]
    const [title, body] = list[Math.floor(rand() * list.length)]
    const daysAgo = 2 + Math.floor(rand() * 60) + i * 9
    out.push({
      id: `${product.id}-seed-${i}`,
      name: names[(nameBase + i * 5) % names.length],
      suburb: suburbs[Math.floor(rand() * suburbs.length)],
      stars,
      title,
      body,
      date: new Date(Date.now() - daysAgo * 864e5).toISOString(),
      verified: rand() > 0.2,
      helpful: Math.floor(rand() * 24),
    })
  }
  return out
}

/**
 * Star distribution (5 → 1) matching the product's average and total count,
 * so the bars agree with the rating shown on the card.
 */
export function getDistribution(product) {
  const avg = product.rating
  const weights = [5, 4, 3, 2, 1].map((s) => Math.exp(-Math.abs(s - avg) * 1.6) * (s >= avg ? 1.4 : 1))
  const total = weights.reduce((a, b) => a + b, 0)
  return weights.map((w, i) => ({ stars: 5 - i, count: Math.round((w / total) * product.reviews) }))
}

// Demo promo codes. In a real store these would be validated on a server;
// here they are plain data so the trolley and checkout can share them.
export const promos = {
  FRESH10: {
    code: 'FRESH10',
    label: '10% off fresh produce',
    description: '10% off fruit & veg, meat, fish and bakery (up to R100).',
    minSpend: 0,
    apply: (items) => {
      const fresh = ['fruits-vegetables', 'meat-poultry', 'fish-seafood', 'bakery']
      const base = items.filter((i) => fresh.includes(i.category)).reduce((s, i) => s + i.price * i.qty, 0)
      return Math.min(100, base * 0.1)
    },
  },
  WELCOME50: {
    code: 'WELCOME50',
    label: 'R50 off your order',
    description: 'R50 off orders of R300 or more.',
    minSpend: 300,
    apply: () => 50,
  },
  FREEDEL: {
    code: 'FREEDEL',
    label: 'Free delivery',
    description: 'Free standard delivery on any order.',
    minSpend: 0,
    freeDelivery: true,
    apply: () => 0,
  },
}

export const promoHints = Object.values(promos).map(({ code, description }) => ({ code, description }))

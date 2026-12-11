// Store-wide configuration. Change these values in one place and the
// whole site (cart, checkout, banners) picks them up.
export const STORE = {
  name: 'Fennel',
  tagline: 'Fresh market, delivered',
  currency: 'ZAR',
  locale: 'en-ZA',
  supportEmail: 'hello@fennel.co.za',
  supportPhone: '0800 336 635',
}

export const DELIVERY = {
  fee: 35, // standard delivery fee in Rand
  freeThreshold: 450, // orders at or above this amount ship free
  expressFee: 65, // optional express (within 60 min) fee
}

// Every localStorage key lives here so nothing collides or gets misspelled.
export const STORAGE_KEYS = {
  cart: 'fennel:cart',
  promo: 'fennel:promo',
  wishlist: 'fennel:wishlist',
  recentlyViewed: 'fennel:recently-viewed',
  recentSearches: 'fennel:recent-searches',
  reviews: 'fennel:reviews',
  stockAlerts: 'fennel:stock-alerts',
  user: 'fennel:user',
  accounts: 'fennel:accounts',
  preferences: 'fennel:preferences',
  orders: 'fennel:orders',
  lastOrder: 'fennel:last-order',
  checkoutDetails: 'fennel:checkout-details',
  location: 'fennel:location',
  newsletter: 'fennel:newsletter',
}

// Shopping preferences a signed-in or guest shopper can set in their account.
export const DEFAULT_PREFERENCES = {
  substitutions: true, // allow substitutes on new trolley items
  leaveAtDoor: false, // pre-tick contact-free delivery at checkout
  interests: [], // lifestyle tags, used for "Picked for you"
  emailOffers: true,
  smsUpdates: true,
  whatsapp: false,
}

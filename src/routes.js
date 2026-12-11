import { lazy } from 'react'

/**
 * Route-level code splitting. Each page is its own JavaScript file that is
 * only downloaded when first needed, so the homepage loads faster.
 *
 * `loaders` keeps the import functions so we can also warm them up in the
 * background (preloadRoutes) once the browser is idle.
 */
const loaders = {
  Catalog: () => import('./pages/Catalog'),
  ProductPage: () => import('./pages/ProductDetails'),
  Cart: () => import('./pages/Cart'),
  Wishlist: () => import('./pages/Wishlist'),
  Checkout: () => import('./pages/Checkout'),
  OrderConfirmation: () => import('./pages/OrderConfirmation'),
  Login: () => import('./pages/Login'),
  Register: () => import('./pages/Register'),
  Account: () => import('./pages/Account'),
}

export const pages = Object.fromEntries(Object.entries(loaders).map(([name, load]) => [name, lazy(load)]))

export function preloadRoutes() {
  const run = () => Object.values(loaders).forEach((load) => load())
  if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 4000 })
  else setTimeout(run, 2000)
}

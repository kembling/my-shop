import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import RequireAuth from './components/account/RequireAuth'
import { pages, preloadRoutes } from './routes'
import { useScrollToTop } from './hooks/useScrollToTop'

const { Catalog, ProductPage, Cart, Wishlist, Checkout, OrderConfirmation, Login, Register, Account } = pages

// Nested routes: every page renders inside <Layout> (header + footer)
// through its outlet. Home is bundled with the app because it's where
// most visits start; every other page is lazy-loaded (see routes.js) and
// <Layout> shows a skeleton while its code arrives.
export default function App() {
  useScrollToTop()
  useEffect(() => preloadRoutes(), [])

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Catalog />} />
        <Route path="category/:slug" element={<Catalog />} />
        <Route path="product/:id" element={<ProductPage />} />
        <Route path="cart" element={<Cart />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="order-confirmation" element={<OrderConfirmation />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route
          path="account"
          element={
            <RequireAuth>
              <Account />
            </RequireAuth>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

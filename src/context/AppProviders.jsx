import ToastProvider from './ToastProvider'
import CartProvider from './CartProvider'
import WishlistProvider from './WishlistProvider'
import UserProvider from './UserProvider'

// Order matters: Cart and Wishlist show toasts, so ToastProvider wraps them.
export default function AppProviders({ children }) {
  return (
    <ToastProvider>
      <UserProvider>
        <WishlistProvider>
          <CartProvider>{children}</CartProvider>
        </WishlistProvider>
      </UserProvider>
    </ToastProvider>
  )
}

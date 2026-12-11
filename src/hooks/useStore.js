import { useContext } from 'react'
import { CartContext, ToastContext, UserContext, WishlistContext } from '../context/contexts'

// A context hook throws a helpful error if a component is rendered outside
// its provider, instead of failing later with "cannot read x of null".
function useRequiredContext(Context, name) {
  const value = useContext(Context)
  if (!value) throw new Error(`${name} must be used inside <AppProviders>`)
  return value
}

export const useToast = () => useRequiredContext(ToastContext, 'useToast')
export const useCart = () => useRequiredContext(CartContext, 'useCart')
export const useWishlist = () => useRequiredContext(WishlistContext, 'useWishlist')
export const useUser = () => useRequiredContext(UserContext, 'useUser')

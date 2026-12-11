import { createContext } from 'react'

// Context objects live in their own file. Provider components live in
// .jsx files, and the hooks that read them live in src/hooks. Keeping them
// apart lets Vite's Fast Refresh hot-reload components without losing state.
export const ToastContext = createContext(null)
export const CartContext = createContext(null)
export const WishlistContext = createContext(null)
export const UserContext = createContext(null)

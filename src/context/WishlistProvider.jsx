import { useCallback, useMemo } from 'react'
import { WishlistContext } from './contexts'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useToast } from '../hooks/useStore'
import { STORAGE_KEYS } from '../utils/constants'

export default function WishlistProvider({ children }) {
  // Stores product snapshots so the wishlist page can render on its own.
  const [items, setItems] = useLocalStorage(STORAGE_KEYS.wishlist, [])
  const { toast } = useToast()

  const isWishlisted = useCallback((id) => items.some((i) => i.id === id), [items])

  const toggle = useCallback(
    (product) => {
      const exists = items.some((i) => i.id === product.id)
      if (exists) {
        setItems((c) => c.filter((i) => i.id !== product.id))
        toast({ tone: 'info', title: 'Removed from favourites', description: product.name, image: product.image })
      } else {
        const { id, name, brand, price, originalPrice, image, weight, stock, category } = product
        setItems((c) => [...c, { id, name, brand, price, originalPrice, image, weight, stock, category }])
        toast({ title: 'Saved to favourites', description: product.name, image: product.image })
      }
    },
    [items, setItems, toast]
  )

  const remove = useCallback((id) => setItems((c) => c.filter((i) => i.id !== id)), [setItems])
  const clear = useCallback(() => setItems([]), [setItems])

  const value = useMemo(
    () => ({ items, count: items.length, isWishlisted, toggle, remove, clear }),
    [items, isWishlisted, toggle, remove, clear]
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

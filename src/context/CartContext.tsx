import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { ProjectListing } from '../data/projects'

export type CartItem = {
  listing: ProjectListing
  quantity: number
}

type CartContextValue = {
  items: CartItem[]
  itemCount: number
  total: number
  addToCart: (listing: ProjectListing) => void
  removeFromCart: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  isInCart: (id: string) => boolean
}

const CartContext = createContext<CartContextValue | null>(null)
const CART_KEY = 'batir-cart'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_KEY)
      if (raw) setItems(JSON.parse(raw) as CartItem[])
    } catch {
      localStorage.removeItem(CART_KEY)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items))
  }, [items])

  const addToCart = useCallback((listing: ProjectListing) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.listing.id === listing.id)
      if (existing) {
        return prev.map((i) =>
          i.listing.id === listing.id ? { ...i, quantity: i.quantity + 1 } : i,
        )
      }
      return [...prev, { listing, quantity: 1 }]
    })
  }, [])

  const removeFromCart = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.listing.id !== id))
  }, [])

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity < 1) return
    setItems((prev) =>
      prev.map((i) => (i.listing.id === id ? { ...i, quantity } : i)),
    )
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const isInCart = useCallback(
    (id: string) => items.some((i) => i.listing.id === id),
    [items],
  )

  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items],
  )

  const total = useMemo(
    () => items.reduce((sum, i) => sum + i.listing.price * i.quantity, 0),
    [items],
  )

  const value = useMemo(
    () => ({
      items,
      itemCount,
      total,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      isInCart,
    }),
    [items, itemCount, total, addToCart, removeFromCart, updateQuantity, clearCart, isInCart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  getListingPrice,
  resolveInquiryType,
  isBuyable,
  isRentable,
  type ProjectListing,
} from '../data/projects'

export type InquiryType = 'buy' | 'rent'

export type CartItem = {
  listing: ProjectListing
  quantity: number
  inquiryType: InquiryType
}

type CartContextValue = {
  items: CartItem[]
  itemCount: number
  total: number
  addToCart: (listing: ProjectListing, inquiryType?: InquiryType) => void
  getInquiryType: (id: string) => InquiryType | undefined
  removeFromCart: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  isInCart: (id: string) => boolean
}

const CartContext = createContext<CartContextValue | null>(null)
const CART_KEY = 'better-cart'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[]
        setItems(parsed.map((i) => ({ ...i, inquiryType: i.inquiryType ?? 'buy' })))
      }
    } catch {
      localStorage.removeItem(CART_KEY)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items))
  }, [items])

  const addToCart = useCallback((listing: ProjectListing, inquiryType: InquiryType = 'buy') => {
    const resolved = resolveInquiryType(listing, inquiryType)
    if (resolved === 'buy' && !isBuyable(listing)) return
    if (resolved === 'rent' && !isRentable(listing)) return
    setItems((prev) => {
      const existing = prev.find((i) => i.listing.id === listing.id)
      if (existing) {
        return prev.map((i) =>
          i.listing.id === listing.id
            ? { ...i, quantity: i.quantity + 1, inquiryType: resolved }
            : i,
        )
      }
      return [...prev, { listing, quantity: 1, inquiryType: resolved }]
    })
  }, [])

  const getInquiryType = useCallback(
    (id: string) => items.find((i) => i.listing.id === id)?.inquiryType,
    [items],
  )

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
    () =>
      items.reduce(
        (sum, i) => sum + getListingPrice(i.listing, i.inquiryType) * i.quantity,
        0,
      ),
    [items],
  )

  const value = useMemo(
    () => ({
      items,
      itemCount,
      total,
      addToCart,
      getInquiryType,
      removeFromCart,
      updateQuantity,
      clearCart,
      isInCart,
    }),
    [items, itemCount, total, addToCart, getInquiryType, removeFromCart, updateQuantity, clearCart, isInCart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

import {
  useCallback,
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
import {
  CartContext,
  CART_KEY,
  loadCartItems,
  type CartItem,
  type InquiryType,
} from './cartState'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCartItems)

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

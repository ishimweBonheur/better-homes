import { createContext } from 'react'
import type { ProjectListing } from '../data/projects'

export type InquiryType = 'buy' | 'rent'

export type CartItem = {
  listing: ProjectListing
  quantity: number
  inquiryType: InquiryType
}

export type CartContextValue = {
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

export const CartContext = createContext<CartContextValue | null>(null)

export const CART_KEY = 'better-cart'

export function loadCartItems(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as CartItem[]
    return parsed.map((i) => ({ ...i, inquiryType: i.inquiryType ?? 'buy' }))
  } catch {
    localStorage.removeItem(CART_KEY)
    return []
  }
}

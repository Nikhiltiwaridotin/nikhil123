"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import { CartItem, Order, User } from "@/types"

interface CartStore {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  getTotalPrice: () => number
  getTotalItems: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === item.id)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
              ),
            }
          }
          return { items: [...state.items, item] }
        }),
      removeItem: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items.map((i) => (i.id === id ? { ...i, quantity } : i)),
        })),
      clearCart: () => set({ items: [] }),
      getTotalPrice: () => {
        const state = get()
        return state.items.reduce((total, item) => total + item.price * item.quantity, 0)
      },
      getTotalItems: () => {
        const state = get()
        return state.items.reduce((total, item) => total + item.quantity, 0)
      },
    }),
    {
      name: "cart-store",
    }
  )
)

interface WishlistStore {
  items: string[]
  addItem: (id: string) => void
  removeItem: (id: string) => void
  isWishlisted: (id: string) => boolean
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (id) =>
        set((state) => {
          if (state.items.includes(id)) return state
          return { items: [...state.items, id] }
        }),
      removeItem: (id) => set((state) => ({ items: state.items.filter((item) => item !== id) })),
      isWishlisted: (id) => get().items.includes(id),
    }),
    {
      name: "wishlist-store",
    }
  )
)

interface AuthStore {
  user: User | null
  isLoggedIn: boolean
  login: (user: User) => void
  logout: () => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isLoggedIn: false,
      login: (user) => set({ user, isLoggedIn: true }),
      logout: () => set({ user: null, isLoggedIn: false }),
    }),
    {
      name: "auth-store",
    }
  )
)

interface UIStore {
  isDarkMode: boolean
  toggleDarkMode: () => void
  showMobileMenu: boolean
  setShowMobileMenu: (show: boolean) => void
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      isDarkMode: false,
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
      showMobileMenu: false,
      setShowMobileMenu: (show) => set({ showMobileMenu: show }),
    }),
    {
      name: "ui-store",
    }
  )
)

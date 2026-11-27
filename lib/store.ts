import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CartItem, Product } from '@/types'

const IVA_RATE = 0.19

function calcTotals(items: CartItem[]) {
  const subtotal = items.reduce((acc, i) => acc + i.unitPrice * i.quantity, 0)
  const iva = subtotal * IVA_RATE
  const total = subtotal + iva
  return { subtotal, iva, total }
}

interface CartStore {
  items: CartItem[]
  subtotal: number
  iva: number
  total: number
  addItem: (product: Product, quantity: number, orderType: 'detal' | 'mayorista') => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      subtotal: 0,
      iva: 0,
      total: 0,

      addItem: (product, quantity, orderType) => {
        const existing = get().items.find(i => i.product.id === product.id)
        const unitPrice =
          orderType === 'mayorista' && quantity >= product.wholesaleMinQty
            ? product.wholesalePrice
            : product.price

        let newItems: CartItem[]
        if (existing) {
          newItems = get().items.map(i =>
            i.product.id === product.id
              ? { ...i, quantity: i.quantity + quantity, unitPrice, orderType }
              : i
          )
        } else {
          newItems = [...get().items, { product, quantity, orderType, unitPrice }]
        }
        set({ items: newItems, ...calcTotals(newItems) })
      },

      removeItem: (productId) => {
        const newItems = get().items.filter(i => i.product.id !== productId)
        set({ items: newItems, ...calcTotals(newItems) })
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }
        const newItems = get().items.map(i => {
          if (i.product.id !== productId) return i
          const unitPrice =
            i.orderType === 'mayorista' && quantity >= i.product.wholesaleMinQty
              ? i.product.wholesalePrice
              : i.product.price
          return { ...i, quantity, unitPrice }
        })
        set({ items: newItems, ...calcTotals(newItems) })
      },

      clearCart: () => set({ items: [], subtotal: 0, iva: 0, total: 0 }),
    }),
    { name: 'cart-storage' }
  )
)

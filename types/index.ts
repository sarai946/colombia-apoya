// ─── Vendedor / Emprendedor ───────────────────────────────────────────────────
export interface Seller {
  id: string
  name: string
  storeName: string
  email: string
  phone: string
  city: string
  avatar?: string
  description: string
  verified: boolean
  rating: number
  totalSales: number
  createdAt: string
}

// ─── Producto ──────────���──────────────────────────────────────────────────────
export interface Product {
  id: string
  sellerId: string
  sellerName: string
  sellerStoreName: string
  name: string
  description: string
  images: string[]
  category: Category
  price: number          // precio al detal
  wholesalePrice: number // precio mayorista
  wholesaleMinQty: number // cantidad mínima para precio mayorista
  stock: number
  unit: string           // unidad (und, kg, caja, etc.)
  tags: string[]
  rating: number
  reviews: number
  featured: boolean
  createdAt: string
}

// ─── Categorías ───────────────────────────────────────────────────────────────
export type Category =
  | 'ropa'
  | 'accesorios'
  | 'alimentos'
  | 'belleza'
  | 'hogar'
  | 'tecnologia'
  | 'calzado'
  | 'joyeria'
  | 'juguetes'
  | 'otro'

export const CATEGORIES: { value: Category; label: string; emoji: string }[] = [
  { value: 'ropa',       label: 'Ropa',        emoji: '👕' },
  { value: 'accesorios', label: 'Accesorios',  emoji: '👜' },
  { value: 'alimentos',  label: 'Alimentos',   emoji: '🥗' },
  { value: 'belleza',    label: 'Belleza',      emoji: '💄' },
  { value: 'hogar',      label: 'Hogar',        emoji: '🏠' },
  { value: 'tecnologia', label: 'Tecnología',  emoji: '📱' },
  { value: 'calzado',    label: 'Calzado',      emoji: '👟' },
  { value: 'joyeria',    label: 'Joyería',      emoji: '💍' },
  { value: 'juguetes',   label: 'Juguetes',     emoji: '🧸' },
  { value: 'otro',       label: 'Otro',         emoji: '📦' },
]

// ─── Carrito ──────────────────────────────────────────────────────────────────
export interface CartItem {
  product: Product
  quantity: number
  orderType: 'detal' | 'mayorista'
  unitPrice: number  // precio según tipo de pedido
}

export interface Cart {
  items: CartItem[]
  subtotal: number
  iva: number        // 19 %
  total: number
}

// ─── Pedido ───────────────────────────────────────────────────────────────────
export type OrderStatus = 'pendiente' | 'confirmado' | 'enviado' | 'entregado' | 'cancelado'

export interface OrderItem {
  productId: string
  productName: string
  sellerId: string
  sellerName: string
  quantity: number
  unitPrice: number
  orderType: 'detal' | 'mayorista'
  subtotal: number
}

export interface Order {
  id: string
  orderNumber: string
  customerId: string
  customerName: string
  customerEmail: string
  customerPhone: string
  shippingAddress: Address
  items: OrderItem[]
  subtotal: number
  iva: number
  total: number
  status: OrderStatus
  paymentMethod: string
  paymentStatus: 'pendiente' | 'pagado' | 'fallido'
  createdAt: string
  updatedAt: string
}

// ─── Dirección ────────────────────────────────────────────────────────────────
export interface Address {
  fullName: string
  street: string
  city: string
  department: string
  postalCode: string
  phone: string
}

// ─── Factura ──────────────────────────────────────────────────────────────────
export interface Invoice {
  invoiceNumber: string
  orderId: string
  orderNumber: string
  issueDate: string
  customerName: string
  customerEmail: string
  customerPhone: string
  customerAddress: string
  items: InvoiceItem[]
  subtotal: number
  ivaRate: number    // 0.19
  ivaAmount: number
  total: number
  sellerInfo?: {
    storeName: string
    nit?: string
  }
}

export interface InvoiceItem {
  description: string
  quantity: number
  unitPrice: number
  subtotal: number
  orderType: 'detal' | 'mayorista'
}

// ─── Usuario comprador ────────────────────────────────────────────────────────
export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  address?: Address
  orderHistory: string[]
}

// ─── Respuestas API ───────────────────────────────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

// ─── Roles ────────────────────────────────────────────────────────────────────
export type UserRole = 'usuario' | 'vendedor' | 'admin'

// ─── Usuario comprador ────────────────────────────────────────────────────────
export interface User {
  id: string
  name: string
  email: string
  phone: string
  role: 'usuario'
  avatar?: string
  address?: Address
  createdAt: string
}

// ─── Vendedor ─────────────────────────────────────────────────────────────────
export interface Seller {
  id: string
  name: string
  email: string
  phone: string
  role: 'vendedor'
  avatar?: string
  // Info de tienda
  storeName: string
  storeDescription: string
  storeCategory: Category
  storeBanner?: string
  city: string
  department: string
  verified: boolean
  rating: number
  totalSales: number
  // Contacto y pago
  whatsapp: string
  instagram?: string
  facebook?: string
  tiktok?: string
  qrPaymentUrl?: string   // URL de imagen del QR de pago
  nequiPhone?: string
  daviplataPhone?: string
  createdAt: string
}

// ─── Administrador ────────────────────────────────────────────────────────────
export interface Admin {
  id: string
  name: string
  email: string
  role: 'admin'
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
  { value: 'ropa',       label: 'Ropa',       emoji: '👕' },
  { value: 'accesorios', label: 'Accesorios', emoji: '👜' },
  { value: 'alimentos',  label: 'Alimentos',  emoji: '🥗' },
  { value: 'belleza',    label: 'Belleza',     emoji: '💄' },
  { value: 'hogar',      label: 'Hogar',       emoji: '🏠' },
  { value: 'tecnologia', label: 'Tecnología', emoji: '📱' },
  { value: 'calzado',    label: 'Calzado',     emoji: '👟' },
  { value: 'joyeria',    label: 'Joyería',     emoji: '💍' },
  { value: 'juguetes',   label: 'Juguetes',    emoji: '🧸' },
  { value: 'otro',       label: 'Otro',        emoji: '📦' },
]

// ─── Producto ─────────────────────────────────────────────────────────────────
export interface Product {
  id: string
  sellerId: string
  sellerName: string
  sellerStoreName: string
  name: string
  description: string
  images: string[]
  category: Category
  price: number
  wholesalePrice: number
  wholesaleMinQty: number
  stock: number
  unit: string
  tags: string[]
  rating: number
  reviews: number
  featured: boolean
  createdAt: string
}

// ─── Carrito ──────────────────────────────────────────────────────────────────
export interface CartItem {
  product: Product
  quantity: number
  orderType: 'detal' | 'mayorista'
  unitPrice: number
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
  ivaRate: number
  ivaAmount: number
  total: number
}

export interface InvoiceItem {
  description: string
  quantity: number
  unitPrice: number
  subtotal: number
  orderType: 'detal' | 'mayorista'
}

// ─── Auth ─────────────────────────────────────────────────────────────────────
export interface AuthSession {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
  storeName?: string   // solo vendedores
}

// ─── Respuestas API ───────────────────────────────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

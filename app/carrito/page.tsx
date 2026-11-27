'use client'
import { useCartStore } from '@/lib/store'
import { formatCOP } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'
import { Trash2, ShoppingBag, ArrowRight, Package, ChevronLeft } from 'lucide-react'
import toast from 'react-hot-toast'

export default function CartPage() {
  const { items, subtotal, iva, total, removeItem, updateQuantity } = useCartStore()

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <ShoppingBag className="w-20 h-20 mx-auto text-gray-200 mb-4" />
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Tu carrito está vacío</h2>
        <p className="text-gray-400 mb-6">Explora el catálogo y agrega productos de emprendedores colombianos</p>
        <Link href="/" className="btn-primary inline-flex items-center gap-2">
          <ChevronLeft className="w-4 h-4" /> Ir al catálogo
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/" className="text-gray-400 hover:text-gray-600">
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold">Mi Carrito</h1>
        <span className="badge bg-orange-100 text-orange-700">
          {items.reduce((acc, i) => acc + i.quantity, 0)} artículos
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 space-y-3">
          {items.map(item => (
            <div key={item.product.id} className="card p-4 flex gap-4">
              <Link href={`/producto/${item.product.id}`} className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-gray-100">
                <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" unoptimized />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs text-orange-500 font-medium">{item.product.sellerStoreName}</p>
                    <Link href={`/producto/${item.product.id}`}>
                      <h3 className="font-semibold text-sm text-gray-800 hover:text-orange-500 transition line-clamp-2">
                        {item.product.name}
                      </h3>
                    </Link>
                  </div>
                  <button
                    onClick={() => { removeItem(item.product.id); toast.success('Producto eliminado') }}
                    className="text-gray-400 hover:text-red-500 transition shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Tipo de pedido badge */}
                <span className={`badge mt-1 ${item.orderType === 'mayorista' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                  <Package className="w-3 h-3" />
                  {item.orderType === 'mayorista' ? 'Por mayor' : 'Al detal'}
                </span>

                <div className="flex items-center justify-between mt-3">
                  {/* Quantity controls */}
                  <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="px-2.5 py-1 hover:bg-gray-50 font-bold text-gray-700"
                    >−</button>
                    <span className="px-3 py-1 text-sm font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      disabled={item.quantity >= item.product.stock}
                      className="px-2.5 py-1 hover:bg-gray-50 font-bold text-gray-700 disabled:opacity-30"
                    >+</button>
                  </div>
                  {/* Price */}
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{formatCOP(item.unitPrice * item.quantity)}</p>
                    <p className="text-xs text-gray-400">{formatCOP(item.unitPrice)} c/u</p>
                  </div>
                </div>

                {/* Wholesale warning */}
                {item.orderType === 'mayorista' && item.quantity < item.product.wholesaleMinQty && (
                  <p className="text-xs text-amber-600 mt-1">
                    ⚠️ Agrega {item.product.wholesaleMinQty - item.quantity} más para precio mayorista
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Resumen */}
        <div className="space-y-4">
          <div className="card p-5 sticky top-20">
            <h2 className="font-bold text-lg mb-4">Resumen del pedido</h2>
            <div className="space-y-2 text-sm">
              {items.map(item => (
                <div key={item.product.id} className="flex justify-between text-gray-600">
                  <span className="truncate max-w-[180px]">{item.product.name} ×{item.quantity}</span>
                  <span>{formatCOP(item.unitPrice * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 mt-4 pt-4 space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>{formatCOP(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>IVA (19%)</span>
                <span className="text-orange-600 font-medium">{formatCOP(iva)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t border-gray-100 pt-3">
                <span>Total a pagar</span>
                <span className="text-orange-600">{formatCOP(total)}</span>
              </div>
            </div>
            <div className="mt-2 bg-green-50 rounded-xl p-3 text-xs text-green-700">
              ✅ Recibirás tu factura con IVA al correo electrónico
            </div>
            <Link href="/checkout" className="btn-primary w-full mt-4 flex items-center justify-center gap-2 text-center">
              Proceder al pago <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/" className="btn-secondary w-full mt-2 flex items-center justify-center gap-1 text-sm">
              <ChevronLeft className="w-4 h-4" /> Seguir comprando
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

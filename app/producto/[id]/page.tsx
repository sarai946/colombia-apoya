'use client'
import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { PRODUCTS, SELLERS } from '@/lib/data'
import { useCartStore } from '@/lib/store'
import { formatCOP } from '@/lib/utils'
import { Star, ShoppingCart, Package, ChevronLeft, Store, Shield, Truck } from 'lucide-react'
import toast from 'react-hot-toast'
import ProductCard from '@/components/ProductCard'

export default function ProductPage() {
  const { id } = useParams()
  const router = useRouter()
  const addItem = useCartStore(s => s.addItem)

  const product = PRODUCTS.find(p => p.id === id)
  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-2xl font-bold text-gray-400">Producto no encontrado</p>
        <Link href="/" className="text-orange-500 mt-4 inline-block">← Volver al catálogo</Link>
      </div>
    )
  }

  const seller = SELLERS.find(s => s.id === product.sellerId)
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)

  const [qty, setQty] = useState(1)
  const [orderType, setOrderType] = useState<'detal' | 'mayorista'>('detal')
  const [activeImg, setActiveImg] = useState(0)

  const isWholesale = orderType === 'mayorista'
  const unitPrice = isWholesale && qty >= product.wholesaleMinQty ? product.wholesalePrice : product.price
  const subtotal = unitPrice * qty
  const ivaAmount = subtotal * 0.19
  const total = subtotal + ivaAmount

  function handleAddToCart() {
    addItem(product, qty, orderType)
    toast.success(`${qty} × "${product.name}" agregado al carrito 🛒`)
  }

  function handleBuyNow() {
    addItem(product, qty, orderType)
    router.push('/carrito')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-orange-500 flex items-center gap-1">
          <ChevronLeft className="w-4 h-4" /> Catálogo
        </Link>
        <span>/</span>
        <span className="capitalize text-gray-400">{product.category}</span>
        <span>/</span>
        <span className="text-gray-700 truncate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Galería */}
        <div>
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 mb-3">
            <Image
              src={product.images[activeImg]}
              alt={product.name}
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition ${
                    activeImg === i ? 'border-orange-500' : 'border-transparent'
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" unoptimized />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Detalles */}
        <div className="flex flex-col gap-4">
          <div>
            <Link href={`/vendedor`} className="text-sm text-orange-500 font-medium hover:underline">
              {product.sellerStoreName}
            </Link>
            <h1 className="text-2xl font-bold text-gray-900 mt-1">{product.name}</h1>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(n => (
                  <Star key={n} className={`w-4 h-4 ${n <= Math.round(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
                ))}
              </div>
              <span className="text-sm text-gray-600">{product.rating} ({product.reviews} reseñas)</span>
            </div>
          </div>

          {/* Tipo de pedido */}
          <div className="bg-gray-50 rounded-2xl p-4">
            <p className="text-sm font-semibold text-gray-700 mb-3">Tipo de pedido:</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setOrderType('detal')}
                className={`py-2.5 rounded-xl text-sm font-medium border-2 transition ${
                  orderType === 'detal' ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-gray-200 text-gray-600'
                }`}
              >
                Al Detal<br />
                <span className="font-bold text-base">{formatCOP(product.price)}</span>
              </button>
              <button
                onClick={() => setOrderType('mayorista')}
                className={`py-2.5 rounded-xl text-sm font-medium border-2 transition ${
                  orderType === 'mayorista' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600'
                }`}
              >
                Por Mayor<br />
                <span className="font-bold text-base">{formatCOP(product.wholesalePrice)}</span>
                <span className="block text-xs opacity-70">mín. {product.wholesaleMinQty} {product.unit}</span>
              </button>
            </div>
            {isWholesale && qty < product.wholesaleMinQty && (
              <p className="text-xs text-amber-600 mt-2">
                ⚠️ Agrega {product.wholesaleMinQty - qty} más para aplicar precio mayorista
              </p>
            )}
          </div>

          {/* Cantidad */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700">Cantidad:</span>
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-2 hover:bg-gray-50 text-lg font-bold">−</button>
              <span className="px-4 py-2 font-semibold text-sm">{qty}</span>
              <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="px-3 py-2 hover:bg-gray-50 text-lg font-bold">+</button>
            </div>
            <span className="text-sm text-gray-400">Stock: {product.stock} {product.unit}</span>
          </div>

          {/* Precio total + IVA */}
          <div className="bg-orange-50 rounded-2xl p-4">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Subtotal ({qty} {product.unit})</span>
              <span>{formatCOP(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>IVA (19%)</span>
              <span>{formatCOP(ivaAmount)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg text-gray-900 border-t border-orange-200 pt-2">
              <span>Total</span>
              <span className="text-orange-600">{formatCOP(total)}</span>
            </div>
          </div>

          {/* Botones */}
          <div className="flex gap-3">
            <button onClick={handleAddToCart} className="flex-1 btn-secondary flex items-center justify-center gap-2">
              <ShoppingCart className="w-4 h-4" /> Agregar al carrito
            </button>
            <button onClick={handleBuyNow} className="flex-1 btn-primary">
              Comprar ahora
            </button>
          </div>

          {/* Garantías */}
          <div className="grid grid-cols-3 gap-2 text-center text-xs text-gray-500">
            <div className="flex flex-col items-center gap-1">
              <Shield className="w-5 h-5 text-green-500" />
              Pago seguro
            </div>
            <div className="flex flex-col items-center gap-1">
              <Truck className="w-5 h-5 text-blue-500" />
              Envío nacional
            </div>
            <div className="flex flex-col items-center gap-1">
              <Package className="w-5 h-5 text-orange-500" />
              Factura IVA incluido
            </div>
          </div>
        </div>
      </div>

      {/* Descripción + Vendedor */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        <div className="md:col-span-2">
          <h2 className="text-lg font-bold mb-3">Descripción del producto</h2>
          <p className="text-gray-600 leading-relaxed">{product.description}</p>
          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {product.tags.map(tag => (
                <span key={tag} className="badge bg-gray-100 text-gray-600">#{tag}</span>
              ))}
            </div>
          )}
        </div>
        {seller && (
          <div className="card p-4">
            <div className="flex items-center gap-3 mb-3">
              <Image
                src={seller.avatar || 'https://i.pravatar.cc/80'}
                alt={seller.name}
                width={48}
                height={48}
                className="rounded-full"
                unoptimized
              />
              <div>
                <div className="flex items-center gap-1">
                  <p className="font-semibold text-sm">{seller.storeName}</p>
                  {seller.verified && <span className="text-blue-500 text-xs">✓</span>}
                </div>
                <p className="text-xs text-gray-500">{seller.city}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-center text-xs mb-3">
              <div className="bg-gray-50 rounded-lg py-2">
                <p className="font-bold text-sm text-orange-500">{seller.rating}</p>
                <p className="text-gray-500">Calificación</p>
              </div>
              <div className="bg-gray-50 rounded-lg py-2">
                <p className="font-bold text-sm text-orange-500">{seller.totalSales}</p>
                <p className="text-gray-500">Ventas</p>
              </div>
            </div>
            <p className="text-xs text-gray-500">{seller.description}</p>
          </div>
        )}
      </div>

      {/* Productos relacionados */}
      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="text-lg font-bold mb-5">Productos relacionados</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  )
}

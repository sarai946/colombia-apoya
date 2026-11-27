'use client'
import Image from 'next/image'
import Link from 'next/link'
import { Star, ShoppingCart, Package } from 'lucide-react'
import { Product } from '@/types'
import { formatCOP } from '@/lib/utils'
import { useCartStore } from '@/lib/store'
import toast from 'react-hot-toast'

interface Props {
  product: Product
}

export default function ProductCard({ product }: Props) {
  const addItem = useCartStore(s => s.addItem)

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault()
    addItem(product, 1, 'detal')
    toast.success(`"${product.name}" agregado al carrito 🛒`)
  }

  return (
    <Link href={`/producto/${product.id}`} className="group card flex flex-col hover:shadow-lg transition-shadow duration-300">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          unoptimized
        />
        {product.featured && (
          <span className="absolute top-2 left-2 badge bg-orange-500 text-white">⭐ Destacado</span>
        )}
        {product.stock <= 5 && (
          <span className="absolute top-2 right-2 badge bg-red-100 text-red-700">¡Últimas unidades!</span>
        )}
        {/* Wholesale badge */}
        <div className="absolute bottom-2 left-2">
          <span className="badge bg-blue-100 text-blue-800">
            <Package className="w-3 h-3" />
            Mayor desde {product.wholesaleMinQty} {product.unit}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col gap-1 flex-1">
        <p className="text-xs text-orange-500 font-medium truncate">{product.sellerStoreName}</p>
        <h3 className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2 group-hover:text-orange-500 transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-0.5">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs text-gray-600">{product.rating.toFixed(1)}</span>
          <span className="text-xs text-gray-400">({product.reviews})</span>
        </div>

        {/* Prices */}
        <div className="mt-auto pt-2">
          <div className="flex flex-col">
            <span className="text-base font-bold text-gray-900">{formatCOP(product.price)}</span>
            <span className="text-xs text-blue-600 font-medium">
              Mayor: {formatCOP(product.wholesalePrice)}/{product.unit}
            </span>
          </div>
        </div>

        {/* Add to cart */}
        <button
          onClick={handleAddToCart}
          className="mt-2 w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold py-2 rounded-xl transition-colors active:scale-95"
        >
          <ShoppingCart className="w-4 h-4" />
          Agregar
        </button>
      </div>
    </Link>
  )
}

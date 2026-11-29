'use client'
import { useParams } from 'next/navigation'
import { SELLERS, PRODUCTS } from '@/lib/data'
import { CATEGORIES } from '@/types'
import Image from 'next/image'
import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import {
  Star, MapPin, CheckCircle, Phone, Instagram,
  Facebook, MessageCircle, Package, TrendingUp,
  ChevronLeft, QrCode, Share2
} from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function TiendaPage() {
  const params = useParams<{ id: string }>()
  const id = params.id
  const seller = SELLERS.find(s => s.id === id)
  const [showQR, setShowQR] = useState(false)

  if (!seller) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <p className="text-2xl font-bold text-gray-400">Tienda no encontrada</p>
        <Link href="/" className="text-orange-500 mt-4 inline-flex items-center gap-1">
          <ChevronLeft className="w-4 h-4" /> Volver al inicio
        </Link>
      </div>
    )
  }

  const products = PRODUCTS.filter(p => p.sellerId === seller.id)
  const categoryInfo = CATEGORIES.find(c => c.value === seller.storeCategory)

  function handleShare() {
    if (navigator.share) {
      navigator.share({ title: seller.storeName, url: window.location.href })
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast.success('¡Link copiado!')
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <Link href="/" className="hover:text-orange-500 flex items-center gap-1">
          <ChevronLeft className="w-4 h-4" /> Tiendas
        </Link>
        <span>/</span>
        <span className="text-gray-700">{seller.storeName}</span>
      </nav>

      {/* Banner */}
      <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden bg-gradient-to-br from-orange-200 to-yellow-200 mb-6">
        {seller.storeBanner && (
          <Image src={seller.storeBanner} alt={seller.storeName} fill className="object-cover" unoptimized />
        )}
        <div className="absolute inset-0 bg-black/30" />
        <button onClick={handleShare}
          className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-700 p-2 rounded-xl hover:bg-white transition shadow">
          <Share2 className="w-4 h-4" />
        </button>
        <div className="absolute bottom-4 left-4 flex items-center gap-2">
          <span className="badge bg-white/90 text-gray-700 backdrop-blur-sm">
            {categoryInfo?.emoji} {categoryInfo?.label}
          </span>
          {seller.verified && (
            <span className="badge bg-blue-500 text-white">
              <CheckCircle className="w-3 h-3" /> Verificada
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Info tienda */}
        <div className="space-y-4">
          {/* Perfil */}
          <div className="card p-5">
            <div className="flex items-start gap-4">
              <Image
                src={seller.avatar || 'https://i.pravatar.cc/80'}
                alt={seller.name}
                width={72} height={72}
                className="rounded-2xl object-cover shrink-0 shadow"
                unoptimized
              />
              <div>
                <h1 className="font-extrabold text-xl text-gray-800">{seller.storeName}</h1>
                <p className="text-sm text-gray-500">por {seller.name}</p>
                <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3" /> {seller.city}, {seller.department}
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-600 mt-4 leading-relaxed">{seller.storeDescription}</p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 mt-4 text-center">
              <div className="bg-orange-50 rounded-xl py-2.5">
                <p className="font-bold text-orange-500">{products.length}</p>
                <p className="text-xs text-gray-500">Productos</p>
              </div>
              <div className="bg-yellow-50 rounded-xl py-2.5">
                <div className="flex items-center justify-center gap-0.5">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <p className="font-bold text-yellow-600">{seller.rating}</p>
                </div>
                <p className="text-xs text-gray-500">Rating</p>
              </div>
              <div className="bg-green-50 rounded-xl py-2.5">
                <p className="font-bold text-green-600">{seller.totalSales}</p>
                <p className="text-xs text-gray-500">Ventas</p>
              </div>
            </div>
          </div>

          {/* Contacto */}
          <div className="card p-5">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Phone className="w-4 h-4 text-orange-500" /> Contacto
            </h3>
            <div className="space-y-2">
              {/* WhatsApp */}
              <a
                href={`https://wa.me/${seller.whatsapp}?text=Hola! Vi tu tienda ${seller.storeName} en Colombia Apoya y me interesa un producto.`}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 bg-green-50 rounded-xl hover:bg-green-100 transition group"
              >
                <div className="w-9 h-9 bg-green-500 rounded-xl flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-green-700">WhatsApp</p>
                  <p className="text-xs text-gray-500">+{seller.whatsapp}</p>
                </div>
              </a>

              {/* Instagram */}
              {seller.instagram && (
                <a href={`https://instagram.com/${seller.instagram}`} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-pink-50 rounded-xl hover:bg-pink-100 transition">
                  <div className="w-9 h-9 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shrink-0">
                    <Instagram className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-pink-700">Instagram</p>
                    <p className="text-xs text-gray-500">@{seller.instagram}</p>
                  </div>
                </a>
              )}

              {/* Facebook */}
              {seller.facebook && (
                <a href={`https://facebook.com/${seller.facebook}`} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl hover:bg-blue-100 transition">
                  <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shrink-0">
                    <Facebook className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-blue-700">Facebook</p>
                    <p className="text-xs text-gray-500">{seller.facebook}</p>
                  </div>
                </a>
              )}

              {/* TikTok */}
              {seller.tiktok && (
                <a href={`https://tiktok.com/@${seller.tiktok}`} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                  <div className="w-9 h-9 bg-black rounded-xl flex items-center justify-center shrink-0">
                    <span className="text-white text-xs font-bold">TT</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">TikTok</p>
                    <p className="text-xs text-gray-500">@{seller.tiktok}</p>
                  </div>
                </a>
              )}
            </div>
          </div>

          {/* Pago */}
          {(seller.qrPaymentUrl || seller.nequiPhone || seller.daviplataPhone) && (
            <div className="card p-5">
              <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                <QrCode className="w-4 h-4 text-orange-500" /> Métodos de pago
              </h3>
              <div className="space-y-2">
                {seller.nequiPhone && (
                  <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl">
                    <div className="w-9 h-9 bg-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xs shrink-0">N</div>
                    <div>
                      <p className="text-sm font-semibold text-purple-700">Nequi</p>
                      <p className="text-xs text-gray-500">{seller.nequiPhone}</p>
                    </div>
                  </div>
                )}
                {seller.daviplataPhone && (
                  <div className="flex items-center gap-3 p-3 bg-red-50 rounded-xl">
                    <div className="w-9 h-9 bg-red-600 rounded-xl flex items-center justify-center text-white font-bold text-xs shrink-0">D</div>
                    <div>
                      <p className="text-sm font-semibold text-red-700">Daviplata</p>
                      <p className="text-xs text-gray-500">{seller.daviplataPhone}</p>
                    </div>
                  </div>
                )}
                {seller.qrPaymentUrl && (
                  <button onClick={() => setShowQR(!showQR)}
                    className="w-full flex items-center gap-3 p-3 bg-orange-50 rounded-xl hover:bg-orange-100 transition">
                    <div className="w-9 h-9 bg-orange-500 rounded-xl flex items-center justify-center shrink-0">
                      <QrCode className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-semibold text-orange-700">QR de pago</p>
                      <p className="text-xs text-gray-500">{showQR ? 'Ocultar QR' : 'Ver código QR'}</p>
                    </div>
                  </button>
                )}
                {showQR && seller.qrPaymentUrl && (
                  <div className="flex justify-center p-4 bg-white rounded-xl border border-orange-200">
                    <Image src={seller.qrPaymentUrl} alt="QR de pago" width={180} height={180} className="rounded-lg" unoptimized />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Productos */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-xl text-gray-800 flex items-center gap-2">
              <Package className="w-5 h-5 text-orange-500" />
              Productos de {seller.storeName}
            </h2>
            <span className="badge bg-orange-100 text-orange-700">{products.length} productos</span>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-16 text-gray-400 card p-8">
              <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="font-medium">Esta tienda aún no tiene productos</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}

          {/* Más ventas */}
          <div className="mt-6 p-4 bg-orange-50 rounded-2xl border border-orange-100 flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-orange-500 shrink-0" />
            <p className="text-sm text-orange-700">
              <strong>{seller.storeName}</strong> tiene <strong>{seller.totalSales} ventas</strong> realizadas en Colombia Apoya.
              ¡Tienda de confianza!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

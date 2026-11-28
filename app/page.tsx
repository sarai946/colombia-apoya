'use client'
import { useState, useMemo, Suspense } from 'react'
import { PRODUCTS, SELLERS } from '@/lib/data'
import { CATEGORIES, Category, Seller } from '@/types'
import { Search, Star, MapPin, CheckCircle, Package, TrendingUp, Users, ArrowRight, Store, ChevronLeft } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import ProductCard from '@/components/ProductCard'

// ── Tarjeta de tienda ──────────────────────────────────────────────────────────
function StoreCard({ seller }: { seller: Seller }) {
  const storeProducts = PRODUCTS.filter(p => p.sellerId === seller.id)
  const totalStock = storeProducts.reduce((acc, p) => acc + p.stock, 0)

  return (
    <Link href={`/tienda/${seller.id}`} className="group card hover:shadow-lg transition-shadow duration-300 flex flex-col overflow-hidden">
      {/* Banner */}
      <div className="relative h-32 bg-gradient-to-br from-orange-100 to-yellow-100 overflow-hidden">
        {seller.storeBanner && (
          <Image src={seller.storeBanner} alt={seller.storeName} fill className="object-cover group-hover:scale-105 transition-transform duration-300" unoptimized />
        )}
        <div className="absolute inset-0 bg-black/20" />
        {seller.verified && (
          <span className="absolute top-2 right-2 flex items-center gap-1 bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">
            <CheckCircle className="w-3 h-3" /> Verificada
          </span>
        )}
      </div>

      {/* Avatar + Info */}
      <div className="p-4 flex gap-3 items-start">
        <div className="relative -mt-8 shrink-0">
          <Image
            src={seller.avatar || 'https://i.pravatar.cc/80'}
            alt={seller.name}
            width={56} height={56}
            className="rounded-xl border-2 border-white shadow-md object-cover"
            unoptimized
          />
        </div>
        <div className="flex-1 min-w-0 mt-0.5">
          <h3 className="font-bold text-gray-800 text-sm truncate group-hover:text-orange-500 transition-colors">
            {seller.storeName}
          </h3>
          <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
            <MapPin className="w-3 h-3" /> {seller.city}, {seller.department}
          </p>
        </div>
      </div>

      <div className="px-4 pb-3 flex-1">
        <p className="text-xs text-gray-500 line-clamp-2">{seller.storeDescription}</p>
      </div>

      {/* Stats */}
      <div className="px-4 pb-4 grid grid-cols-3 gap-2 text-center">
        <div className="bg-gray-50 rounded-lg py-1.5">
          <p className="font-bold text-sm text-orange-500">{storeProducts.length}</p>
          <p className="text-xs text-gray-400">Productos</p>
        </div>
        <div className="bg-gray-50 rounded-lg py-1.5">
          <div className="flex items-center justify-center gap-0.5">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            <p className="font-bold text-sm">{seller.rating}</p>
          </div>
          <p className="text-xs text-gray-400">Rating</p>
        </div>
        <div className="bg-gray-50 rounded-lg py-1.5">
          <p className="font-bold text-sm text-green-600">{seller.totalSales}</p>
          <p className="text-xs text-gray-400">Ventas</p>
        </div>
      </div>

      <div className="px-4 pb-4">
        <div className="w-full flex items-center justify-center gap-1 bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold py-2 rounded-xl transition-colors">
          <Store className="w-3 h-3" /> Ver tienda <ArrowRight className="w-3 h-3" />
        </div>
      </div>
    </Link>
  )
}

// ── Contenido principal ────────────────────────────────────────────────────────
function HomeContent() {
  const searchParams = useSearchParams()
  const q = searchParams.get('q') || ''

  const [search, setSearch] = useState(q)
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all')
  const [view, setView] = useState<'tiendas' | 'productos'>('tiendas')

  // Tiendas filtradas por categoría
  const filteredSellers = useMemo(() => {
    if (selectedCategory === 'all') return SELLERS
    return SELLERS.filter(s => s.storeCategory === selectedCategory)
  }, [selectedCategory])

  // Productos filtrados (vista de búsqueda)
  const filteredProducts = useMemo(() => {
    if (!search) return []
    const query = search.toLowerCase()
    return PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.sellerStoreName.toLowerCase().includes(query) ||
      p.tags.some(t => t.toLowerCase().includes(query))
    )
  }, [search])

  const showSearchResults = search.trim().length > 0

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-500 via-orange-400 to-yellow-400 text-white">
        <div className="max-w-7xl mx-auto px-4 py-14 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-4xl">🇨🇴</span>
              <span className="badge bg-white/20 text-white text-sm">Hecho en Colombia</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
              Apoya a los<br />
              <span className="text-yellow-200">emprendedores</span><br />
              colombianos
            </h1>
            <p className="text-orange-100 text-lg mb-6">
              Explora tiendas únicas, compra al detal y por mayor. Comprando local construimos país.
            </p>
            {/* Buscador hero */}
            <form onSubmit={e => e.preventDefault()} className="flex gap-2 max-w-md">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Buscar productos o tiendas..."
                  className="w-full border-0 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-white text-gray-800"
                />
              </div>
            </form>
            <div className="flex flex-wrap gap-3 mt-5">
              <div className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2 text-sm">
                <Package className="w-4 h-4" /> Pedidos mayoristas
              </div>
              <div className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2 text-sm">
                <TrendingUp className="w-4 h-4" /> Factura con IVA
              </div>
              <div className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2 text-sm">
                <Users className="w-4 h-4" /> +500 tiendas
              </div>
            </div>
          </div>
          {/* Mini grid tiendas */}
          <div className="hidden md:grid grid-cols-2 gap-3 w-72 shrink-0">
            {SELLERS.slice(0, 4).map(s => (
              <Link key={s.id} href={`/tienda/${s.id}`}
                className="rounded-xl overflow-hidden aspect-square relative shadow-lg group">
                {s.storeBanner
                  ? <Image src={s.storeBanner} alt={s.storeName} fill className="object-cover group-hover:scale-105 transition-transform duration-300" unoptimized />
                  : <div className="w-full h-full bg-orange-200 flex items-center justify-center text-3xl">{CATEGORIES.find(c => c.value === s.storeCategory)?.emoji}</div>
                }
                <div className="absolute inset-0 bg-black/30 flex items-end p-2">
                  <span className="text-white text-xs font-bold truncate">{s.storeName}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-5 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { label: 'Tiendas activas', value: '500+', icon: '🏪' },
            { label: 'Productos', value: '10,000+', icon: '📦' },
            { label: 'Pedidos entregados', value: '50,000+', icon: '🚚' },
            { label: 'Departamentos', value: '32', icon: '🗺️' },
          ].map(s => (
            <div key={s.label} className="flex flex-col items-center gap-1">
              <span className="text-2xl">{s.icon}</span>
              <span className="font-bold text-xl text-orange-500">{s.value}</span>
              <span className="text-xs text-gray-500">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Resultados de búsqueda */}
      {showSearchResults && (
        <section className="max-w-7xl mx-auto px-4 mt-8">
          <div className="flex items-center gap-2 mb-5">
            <button onClick={() => setSearch('')} className="text-gray-400 hover:text-gray-600">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="font-bold text-lg">
              Resultados para <span className="text-orange-500">"{search}"</span>
            </h2>
            <span className="badge bg-gray-100 text-gray-600">{filteredProducts.length}</span>
          </div>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="font-medium">Sin resultados para "{search}"</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </section>
      )}

      {/* Categorías + Tiendas */}
      {!showSearchResults && (
        <>
          {/* Tabs */}
          <section className="max-w-7xl mx-auto px-4 mt-8">
            <div className="flex items-center gap-3 mb-5">
              <button
                onClick={() => setView('tiendas')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition ${view === 'tiendas' ? 'bg-orange-500 text-white border-orange-500' : 'bg-white text-gray-700 border-gray-200 hover:border-orange-300'}`}>
                <Store className="w-4 h-4" /> Tiendas
              </button>
              <button
                onClick={() => setView('productos')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition ${view === 'productos' ? 'bg-orange-500 text-white border-orange-500' : 'bg-white text-gray-700 border-gray-200 hover:border-orange-300'}`}>
                <Package className="w-4 h-4" /> Todos los productos
              </button>
            </div>

            {/* Categorías */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition ${selectedCategory === 'all' ? 'bg-orange-500 text-white border-orange-500' : 'bg-white text-gray-700 border-gray-200 hover:border-orange-300'}`}>
                🛍️ Todas
              </button>
              {CATEGORIES.map(cat => (
                <button key={cat.value} onClick={() => setSelectedCategory(cat.value)}
                  className={`shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition ${selectedCategory === cat.value ? 'bg-orange-500 text-white border-orange-500' : 'bg-white text-gray-700 border-gray-200 hover:border-orange-300'}`}>
                  {cat.emoji} {cat.label}
                </button>
              ))}
            </div>
          </section>

          {/* Vista tiendas */}
          {view === 'tiendas' && (
            <section className="max-w-7xl mx-auto px-4 mt-6 mb-10">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-500">
                  {filteredSellers.length} tienda{filteredSellers.length !== 1 ? 's' : ''} encontrada{filteredSellers.length !== 1 ? 's' : ''}
                  {selectedCategory !== 'all' && (
                    <span className="ml-2 badge bg-orange-100 text-orange-700">
                      {CATEGORIES.find(c => c.value === selectedCategory)?.emoji} {CATEGORIES.find(c => c.value === selectedCategory)?.label}
                    </span>
                  )}
                </p>
              </div>
              {filteredSellers.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <Store className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="font-medium">No hay tiendas en esta categoría aún</p>
                  <p className="text-sm">Sé el primero en vender aquí</p>
                  <Link href="/registro" className="btn-primary inline-flex mt-4 text-sm">Crear mi tienda</Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                  {filteredSellers.map(seller => <StoreCard key={seller.id} seller={seller} />)}
                </div>
              )}
            </section>
          )}

          {/* Vista productos */}
          {view === 'productos' && (
            <section className="max-w-7xl mx-auto px-4 mt-6 mb-10">
              {(() => {
                const prods = selectedCategory === 'all'
                  ? PRODUCTS
                  : PRODUCTS.filter(p => p.category === selectedCategory)
                return (
                  <>
                    <p className="text-sm text-gray-500 mb-4">{prods.length} productos</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                      {prods.map(p => <ProductCard key={p.id} product={p} />)}
                    </div>
                  </>
                )
              })()}
            </section>
          )}
        </>
      )}
    </div>
  )
}

export default function HomePage() {
  return (
    <Suspense>
      <HomeContent />
    </Suspense>
  )
}

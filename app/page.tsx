'use client'
import { useState, useMemo, Suspense } from 'react'
import ProductCard from '@/components/ProductCard'
import { PRODUCTS, SELLERS } from '@/lib/data'
import { CATEGORIES, Category } from '@/types'
import { Search, SlidersHorizontal, TrendingUp, Package, Users, Star } from 'lucide-react'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'

function HomeContent() {
  const searchParams = useSearchParams()
  const q = searchParams.get('q') || ''

  const [search, setSearch] = useState(q)
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all')
  const [sortBy, setSortBy] = useState<'relevancia' | 'precio-asc' | 'precio-desc' | 'rating'>('relevancia')

  const filtered = useMemo(() => {
    let list = [...PRODUCTS]
    if (search) {
      const query = search.toLowerCase()
      list = list.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.sellerStoreName.toLowerCase().includes(query) ||
        p.tags.some(t => t.toLowerCase().includes(query))
      )
    }
    if (selectedCategory !== 'all') {
      list = list.filter(p => p.category === selectedCategory)
    }
    switch (sortBy) {
      case 'precio-asc':  list.sort((a, b) => a.price - b.price); break
      case 'precio-desc': list.sort((a, b) => b.price - a.price); break
      case 'rating':      list.sort((a, b) => b.rating - a.rating); break
      default:            list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break
    }
    return list
  }, [search, selectedCategory, sortBy])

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
              Miles de productos únicos al detal y por mayor. Comprando local construimos país.
            </p>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2 text-sm">
                <Package className="w-4 h-4" /> Pedidos mayoristas
              </div>
              <div className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2 text-sm">
                <TrendingUp className="w-4 h-4" /> Factura con IVA incluido
              </div>
              <div className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2 text-sm">
                <Users className="w-4 h-4" /> +500 vendedores
              </div>
            </div>
          </div>
          <div className="hidden md:grid grid-cols-2 gap-3 w-72 shrink-0">
            {PRODUCTS.filter(p => p.featured).slice(0, 4).map(p => (
              <div key={p.id} className="rounded-xl overflow-hidden aspect-square relative shadow-lg">
                <Image src={p.images[0]} alt={p.name} fill className="object-cover" unoptimized />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-5 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { label: 'Emprendedores', value: '500+', icon: '🏪' },
            { label: 'Productos', value: '10,000+', icon: '📦' },
            { label: 'Pedidos entregados', value: '50,000+', icon: '🚚' },
            { label: 'Ciudades', value: '32', icon: '🗺️' },
          ].map(s => (
            <div key={s.label} className="flex flex-col items-center gap-1">
              <span className="text-2xl">{s.icon}</span>
              <span className="font-bold text-xl text-orange-500">{s.value}</span>
              <span className="text-xs text-gray-500">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Categorías */}
      <section className="max-w-7xl mx-auto px-4 mt-8">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition ${
              selectedCategory === 'all'
                ? 'bg-orange-500 text-white border-orange-500'
                : 'bg-white text-gray-700 border-gray-200 hover:border-orange-300'
            }`}
          >
            🛍️ Todos
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition ${
                selectedCategory === cat.value
                  ? 'bg-orange-500 text-white border-orange-500'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-orange-300'
              }`}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Filtros + Resultados */}
      <section className="max-w-7xl mx-auto px-4 mt-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Buscar en el catálogo..."
              className="border border-gray-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 w-64"
            />
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-gray-400" />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as typeof sortBy)}
              className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
            >
              <option value="relevancia">Relevancia</option>
              <option value="precio-asc">Precio: menor a mayor</option>
              <option value="precio-desc">Precio: mayor a menor</option>
              <option value="rating">Mejor calificados</option>
            </select>
          </div>
        </div>

        {/* Grid de productos */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-lg font-medium">No se encontraron productos</p>
            <p className="text-sm">Intenta con otra categoría o búsqueda</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-gray-500 mb-4">{filtered.length} productos encontrados</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </section>

      {/* Vendedores destacados */}
      <section className="max-w-7xl mx-auto px-4 mt-14 mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-5 flex items-center gap-2">
          <Users className="w-5 h-5 text-orange-500" /> Emprendedores Destacados
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {SELLERS.map(seller => (
            <div key={seller.id} className="card p-4 flex items-start gap-3">
              <Image
                src={seller.avatar || 'https://i.pravatar.cc/80'}
                alt={seller.name}
                width={56}
                height={56}
                className="rounded-full object-cover shrink-0"
                unoptimized
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="font-semibold text-sm truncate">{seller.storeName}</p>
                  {seller.verified && <span className="text-blue-500 text-xs">✓</span>}
                </div>
                <p className="text-xs text-gray-500 truncate">{seller.city}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs">{seller.rating}</span>
                  <span className="text-xs text-gray-400">· {seller.totalSales} ventas</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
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

'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { SELLERS, PRODUCTS } from '@/lib/data'
import { CATEGORIES, Seller, Product } from '@/types'
import { formatCOP } from '@/lib/utils'
import { useAuthStore } from '@/lib/authStore'
import {
  ShieldCheck, Users, Store, Package, TrendingUp,
  CheckCircle, XCircle, Eye, Trash2, Search,
  Lock, BarChart2, AlertTriangle, ExternalLink
} from 'lucide-react'
import toast from 'react-hot-toast'

type Tab = 'resumen' | 'tiendas' | 'productos' | 'usuarios'

const MOCK_USERS = [
  { id: 'user-1', name: 'Ana Compradora', email: 'usuario@demo.com', role: 'usuario', createdAt: '2024-01-10', orders: 5 },
  { id: 'user-2', name: 'Juan Pérez', email: 'juan@correo.com', role: 'usuario', createdAt: '2024-02-14', orders: 2 },
  { id: 'user-3', name: 'María García', email: 'vendedor@demo.com', role: 'vendedor', createdAt: '2023-01-15', orders: 0 },
  { id: 'user-4', name: 'Carlos Rodríguez', email: 'carlos@techcali.co', role: 'vendedor', createdAt: '2023-03-22', orders: 0 },
  { id: 'user-5', name: 'Luisa Martínez', email: 'luisa@sabores.co', role: 'vendedor', createdAt: '2023-06-10', orders: 0 },
]

export default function AdminPage() {
  const { session } = useAuthStore()

  // Todos los hooks primero
  const [tab, setTab] = useState<Tab>('resumen')
  const [sellers, setSellers] = useState<Seller[]>(SELLERS)
  const [products, setProducts] = useState<Product[]>(PRODUCTS)
  const [searchTienda, setSearchTienda] = useState('')
  const [searchProducto, setSearchProducto] = useState('')
  const [searchUsuario, setSearchUsuario] = useState('')

  // Guard — DESPUÉS de todos los hooks
  if (!session || session.role !== 'admin') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <Lock className="w-16 h-16 mx-auto text-gray-200 mb-4" />
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Acceso restringido</h2>
        <p className="text-gray-400 mb-6">Solo los administradores pueden acceder a este panel.</p>
        <Link href="/login" className="btn-primary inline-flex">Iniciar sesión</Link>
      </div>
    )
  }

  function toggleVerify(sellerId: string) {
    setSellers(prev => prev.map(s =>
      s.id === sellerId ? { ...s, verified: !s.verified } : s
    ))
    const seller = sellers.find(s => s.id === sellerId)
    toast.success(seller?.verified ? 'Verificación removida' : 'Tienda verificada ✅')
  }

  function deleteSeller(sellerId: string) {
    setSellers(prev => prev.filter(s => s.id !== sellerId))
    setProducts(prev => prev.filter(p => p.sellerId !== sellerId))
    toast.success('Tienda eliminada')
  }

  function deleteProduct(productId: string) {
    setProducts(prev => prev.filter(p => p.id !== productId))
    toast.success('Producto eliminado')
  }

  const filteredSellers = sellers.filter(s =>
    s.storeName.toLowerCase().includes(searchTienda.toLowerCase()) ||
    s.city.toLowerCase().includes(searchTienda.toLowerCase())
  )

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchProducto.toLowerCase()) ||
    p.sellerStoreName.toLowerCase().includes(searchProducto.toLowerCase())
  )

  const filteredUsers = MOCK_USERS.filter(u =>
    u.name.toLowerCase().includes(searchUsuario.toLowerCase()) ||
    u.email.toLowerCase().includes(searchUsuario.toLowerCase())
  )

  const totalRevenue = products.reduce((acc, p) => acc + p.price * p.reviews, 0)
  const verifiedCount = sellers.filter(s => s.verified).length
  const pendingCount = sellers.filter(s => !s.verified).length

  const TABS: { key: Tab; label: string; icon: React.ElementType; badge?: number }[] = [
    { key: 'resumen', label: 'Resumen', icon: BarChart2 },
    { key: 'tiendas', label: 'Tiendas', icon: Store, badge: sellers.length },
    { key: 'productos', label: 'Productos', icon: Package, badge: products.length },
    { key: 'usuarios', label: 'Usuarios', icon: Users, badge: MOCK_USERS.length },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="card p-5 mb-6 flex items-center gap-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold">Panel de Administración</h1>
          <p className="text-purple-200 text-sm">Colombia Apoya · {session.name}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6 overflow-x-auto">
        {TABS.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap ${
              tab === t.key ? 'bg-white shadow text-purple-600' : 'text-gray-600 hover:text-gray-900'
            }`}>
            <t.icon className="w-4 h-4" />
            {t.label}
            {t.badge !== undefined && (
              <span className={`badge text-xs ${tab === t.key ? 'bg-purple-100 text-purple-700' : 'bg-gray-200 text-gray-600'}`}>
                {t.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── RESUMEN ── */}
      {tab === 'resumen' && (
        <div className="space-y-6">
          {/* KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Tiendas activas', value: sellers.length, icon: Store, color: 'text-purple-600', bg: 'bg-purple-50' },
              { label: 'Productos', value: products.length, icon: Package, color: 'text-orange-500', bg: 'bg-orange-50' },
              { label: 'Usuarios', value: MOCK_USERS.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Ingresos est.', value: formatCOP(totalRevenue), icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
            ].map(stat => (
              <div key={stat.label} className={`card p-4 flex items-center gap-3 ${stat.bg}`}>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
                <div>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                  <p className={`font-bold text-lg ${stat.color}`}>{stat.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Alertas */}
          {pendingCount > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-amber-800">
                  {pendingCount} tienda{pendingCount > 1 ? 's' : ''} pendiente{pendingCount > 1 ? 's' : ''} de verificación
                </p>
                <p className="text-sm text-amber-600 mt-0.5">Revisa las tiendas y verifica las que cumplan los requisitos.</p>
                <button onClick={() => setTab('tiendas')}
                  className="mt-2 text-sm text-amber-700 font-medium underline">
                  Ver tiendas →
                </button>
              </div>
            </div>
          )}

          {/* Resumen tiendas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card p-5">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Store className="w-4 h-4 text-purple-500" /> Tiendas recientes
              </h3>
              <div className="space-y-3">
                {sellers.slice(0, 4).map(s => (
                  <div key={s.id} className="flex items-center gap-3">
                    <Image src={s.avatar || 'https://i.pravatar.cc/40'} alt={s.name}
                      width={36} height={36} className="rounded-xl object-cover" unoptimized />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{s.storeName}</p>
                      <p className="text-xs text-gray-400">{s.city} · {s.totalSales} ventas</p>
                    </div>
                    {s.verified
                      ? <CheckCircle className="w-4 h-4 text-blue-500 shrink-0" />
                      : <XCircle className="w-4 h-4 text-gray-300 shrink-0" />
                    }
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-5">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-purple-500" /> Por categoría
              </h3>
              <div className="space-y-2">
                {CATEGORIES.filter(c => products.some(p => p.category === c.value)).map(cat => {
                  const count = products.filter(p => p.category === cat.value).length
                  const pct = Math.round((count / products.length) * 100)
                  return (
                    <div key={cat.value}>
                      <div className="flex justify-between text-xs text-gray-600 mb-1">
                        <span>{cat.emoji} {cat.label}</span>
                        <span>{count} productos</span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-400 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── TIENDAS ── */}
      {tab === 'tiendas' && (
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input value={searchTienda} onChange={e => setSearchTienda(e.target.value)}
                placeholder="Buscar tienda..." className="input pl-9" />
            </div>
            <span className="badge bg-purple-100 text-purple-700">{filteredSellers.length} tiendas</span>
            <span className="badge bg-amber-100 text-amber-700">{pendingCount} sin verificar</span>
          </div>

          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-medium text-gray-500">Tienda</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500 hidden md:table-cell">Ciudad</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500 hidden md:table-cell">Ventas</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500">Estado</th>
                  <th className="text-right px-4 py-3 font-medium text-gray-500">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredSellers.map(seller => (
                  <tr key={seller.id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Image src={seller.avatar || 'https://i.pravatar.cc/40'} alt={seller.name}
                          width={36} height={36} className="rounded-xl object-cover shrink-0" unoptimized />
                        <div>
                          <p className="font-medium text-gray-800">{seller.storeName}</p>
                          <p className="text-xs text-gray-400">{seller.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{seller.city}</td>
                    <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{seller.totalSales}</td>
                    <td className="px-4 py-3">
                      {seller.verified
                        ? <span className="badge bg-blue-100 text-blue-700"><CheckCircle className="w-3 h-3" /> Verificada</span>
                        : <span className="badge bg-amber-100 text-amber-700"><XCircle className="w-3 h-3" /> Pendiente</span>
                      }
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <Link href={`/tienda/${seller.id}`} target="_blank"
                          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition">
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <button onClick={() => toggleVerify(seller.id)}
                          className={`p-1.5 rounded-lg transition ${seller.verified ? 'hover:bg-amber-50 text-blue-500 hover:text-amber-600' : 'hover:bg-blue-50 text-gray-400 hover:text-blue-600'}`}
                          title={seller.verified ? 'Quitar verificación' : 'Verificar tienda'}>
                          <CheckCircle className="w-4 h-4" />
                        </button>
                        <button onClick={() => deleteSeller(seller.id)}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── PRODUCTOS ── */}
      {tab === 'productos' && (
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input value={searchProducto} onChange={e => setSearchProducto(e.target.value)}
                placeholder="Buscar producto..." className="input pl-9" />
            </div>
            <span className="badge bg-orange-100 text-orange-700">{filteredProducts.length} productos</span>
          </div>

          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-medium text-gray-500">Producto</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500 hidden md:table-cell">Tienda</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500 hidden md:table-cell">Precio</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500 hidden md:table-cell">Stock</th>
                  <th className="text-right px-4 py-3 font-medium text-gray-500">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredProducts.map(product => (
                  <tr key={product.id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-xl overflow-hidden shrink-0 bg-gray-100">
                          <Image src={product.images[0]} alt={product.name} fill className="object-cover" unoptimized />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800 line-clamp-1">{product.name}</p>
                          <p className="text-xs text-gray-400 capitalize">{product.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{product.sellerStoreName}</td>
                    <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{formatCOP(product.price)}</td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className={`badge ${product.stock <= 5 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <Link href={`/producto/${product.id}`} target="_blank"
                          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition">
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button onClick={() => deleteProduct(product.id)}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── USUARIOS ── */}
      {tab === 'usuarios' && (
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input value={searchUsuario} onChange={e => setSearchUsuario(e.target.value)}
                placeholder="Buscar usuario..." className="input pl-9" />
            </div>
            <span className="badge bg-blue-100 text-blue-700">{filteredUsers.length} usuarios</span>
          </div>

          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-medium text-gray-500">Usuario</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500 hidden md:table-cell">Email</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500">Rol</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500 hidden md:table-cell">Desde</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredUsers.map(user => (
                  <tr key={user.id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-400 to-pink-400 flex items-center justify-center text-white font-bold text-sm shrink-0">
                          {user.name.charAt(0)}
                        </div>
                        <p className="font-medium text-gray-800">{user.name}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{user.email}</td>
                    <td className="px-4 py-3">
                      <span className={`badge ${
                        user.role === 'admin' ? 'bg-purple-100 text-purple-700'
                        : user.role === 'vendedor' ? 'bg-blue-100 text-blue-700'
                        : 'bg-green-100 text-green-700'
                      }`}>
                        {user.role === 'admin' ? '🛡️ Admin' : user.role === 'vendedor' ? '🏪 Vendedor' : '🛍️ Comprador'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-xs hidden md:table-cell">{user.createdAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

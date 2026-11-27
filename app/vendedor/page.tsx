'use client'
import { useState } from 'react'
import Image from 'next/image'
import { PRODUCTS, SELLERS } from '@/lib/data'
import { CATEGORIES, Product, Category } from '@/types'
import { formatCOP } from '@/lib/utils'
import {
  Store, Package, TrendingUp, Plus, Edit2, Trash2,
  Star, Eye, ChevronRight, BarChart2, CheckCircle
} from 'lucide-react'
import toast from 'react-hot-toast'
import { v4 as uuidv4 } from 'uuid'

function genId() {
  return `prod-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

const DEMO_SELLER = SELLERS[0]

type Tab = 'resumen' | 'productos' | 'nuevo'

const EMPTY_FORM = {
  name: '',
  description: '',
  category: 'ropa' as Category,
  price: '',
  wholesalePrice: '',
  wholesaleMinQty: '',
  stock: '',
  unit: 'und',
  imageUrl: '',
  tags: '',
}

export default function VendedorPage() {
  const [tab, setTab] = useState<Tab>('resumen')
  const [myProducts, setMyProducts] = useState<Product[]>(
    PRODUCTS.filter(p => p.sellerId === DEMO_SELLER.id)
  )
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const totalRevenue = myProducts.reduce((acc, p) => acc + p.price * p.reviews * 0.6, 0)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleEdit(product: Product) {
    setForm({
      name: product.name,
      description: product.description,
      category: product.category,
      price: String(product.price),
      wholesalePrice: String(product.wholesalePrice),
      wholesaleMinQty: String(product.wholesaleMinQty),
      stock: String(product.stock),
      unit: product.unit,
      imageUrl: product.images[0] || '',
      tags: product.tags.join(', '),
    })
    setEditingId(product.id)
    setTab('nuevo')
  }

  function handleDelete(productId: string) {
    setMyProducts(prev => prev.filter(p => p.id !== productId))
    toast.success('Producto eliminado')
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)

    setTimeout(() => {
      const newProduct: Product = {
        id: editingId || genId(),
        sellerId: DEMO_SELLER.id,
        sellerName: DEMO_SELLER.name,
        sellerStoreName: DEMO_SELLER.storeName,
        name: form.name,
        description: form.description,
        images: form.imageUrl ? [form.imageUrl] : ['https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=400'],
        category: form.category,
        price: Number(form.price),
        wholesalePrice: Number(form.wholesalePrice),
        wholesaleMinQty: Number(form.wholesaleMinQty),
        stock: Number(form.stock),
        unit: form.unit,
        tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
        rating: 0,
        reviews: 0,
        featured: false,
        createdAt: new Date().toISOString(),
      }

      if (editingId) {
        setMyProducts(prev => prev.map(p => p.id === editingId ? newProduct : p))
        toast.success('Producto actualizado ✅')
      } else {
        setMyProducts(prev => [newProduct, ...prev])
        toast.success('Producto publicado ✅')
      }

      setForm(EMPTY_FORM)
      setEditingId(null)
      setSubmitting(false)
      setTab('productos')
    }, 800)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header vendedor */}
      <div className="card p-5 mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <Image
          src={DEMO_SELLER.avatar || 'https://i.pravatar.cc/80'}
          alt={DEMO_SELLER.name}
          width={64}
          height={64}
          className="rounded-full object-cover"
          unoptimized
        />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold">{DEMO_SELLER.storeName}</h1>
            {DEMO_SELLER.verified && (
              <span className="badge bg-blue-100 text-blue-700">
                <CheckCircle className="w-3 h-3" /> Verificado
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500">{DEMO_SELLER.name} · {DEMO_SELLER.city}</p>
          <p className="text-xs text-gray-400 mt-0.5">{DEMO_SELLER.email}</p>
        </div>
        <button
          onClick={() => { setForm(EMPTY_FORM); setEditingId(null); setTab('nuevo') }}
          className="btn-primary flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" /> Publicar producto
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6 w-fit">
        {([
          { key: 'resumen', label: 'Resumen', icon: BarChart2 },
          { key: 'productos', label: 'Mis Productos', icon: Package },
          { key: 'nuevo', label: editingId ? 'Editar' : 'Nuevo Producto', icon: Plus },
        ] as { key: Tab; label: string; icon: React.ElementType }[]).map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition ${
              tab === t.key ? 'bg-white shadow text-orange-600' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <t.icon className="w-4 h-4" />
            {t.label}
          </button>
        ))}
      </div>

      {/* ── RESUMEN ── */}
      {tab === 'resumen' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Productos activos', value: myProducts.length, icon: Package, color: 'text-orange-500', bg: 'bg-orange-50' },
              { label: 'Ventas totales', value: DEMO_SELLER.totalSales, icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
              { label: 'Calificación', value: `${DEMO_SELLER.rating} ⭐`, icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-50' },
              { label: 'Ingresos est.', value: formatCOP(totalRevenue), icon: BarChart2, color: 'text-blue-600', bg: 'bg-blue-50' },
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

          <div className="card p-5">
            <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Package className="w-4 h-4 text-orange-500" /> Productos recientes
            </h2>
            <div className="space-y-3">
              {myProducts.slice(0, 4).map(p => (
                <div key={p.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-gray-100">
                    <Image src={p.images[0]} alt={p.name} fill className="object-cover" unoptimized />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{p.name}</p>
                    <p className="text-xs text-gray-500">Stock: {p.stock} · {formatCOP(p.price)}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" /> {p.rating}
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MIS PRODUCTOS ── */}
      {tab === 'productos' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-500">{myProducts.length} productos publicados</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {myProducts.map(product => (
              <div key={product.id} className="card flex flex-col">
                <div className="relative aspect-video overflow-hidden bg-gray-100">
                  <Image src={product.images[0]} alt={product.name} fill className="object-cover" unoptimized />
                  {product.featured && (
                    <span className="absolute top-2 left-2 badge bg-orange-500 text-white text-xs">⭐ Destacado</span>
                  )}
                </div>
                <div className="p-3 flex-1 flex flex-col">
                  <p className="font-semibold text-sm mb-1 line-clamp-2">{product.name}</p>
                  <div className="flex justify-between text-xs text-gray-500 mb-2">
                    <span>Detal: <strong className="text-gray-800">{formatCOP(product.price)}</strong></span>
                    <span>Mayor: <strong className="text-blue-600">{formatCOP(product.wholesalePrice)}</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                    <Package className="w-3 h-3" /> Stock: {product.stock}
                    <Eye className="w-3 h-3 ml-2" /> {product.reviews} reseñas
                  </div>
                  <div className="flex gap-2 mt-auto">
                    <button
                      onClick={() => handleEdit(product)}
                      className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg border border-gray-200 text-xs font-medium hover:bg-gray-50 transition"
                    >
                      <Edit2 className="w-3 h-3" /> Editar
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg border border-red-100 text-red-500 text-xs font-medium hover:bg-red-50 transition"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── NUEVO / EDITAR PRODUCTO ── */}
      {tab === 'nuevo' && (
        <form onSubmit={handleSubmit} className="card p-6 max-w-2xl mx-auto space-y-5">
          <h2 className="font-bold text-lg flex items-center gap-2">
            <Store className="w-5 h-5 text-orange-500" />
            {editingId ? 'Editar producto' : 'Publicar nuevo producto'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del producto *</label>
              <input name="name" value={form.name} onChange={handleChange} required className="input" placeholder="Ej: Blusa bordada artesanal" />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Descripción *</label>
              <textarea name="description" value={form.description} onChange={handleChange} required rows={3} className="input resize-none" placeholder="Describe tu producto detalladamente..." />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Categoría *</label>
              <select name="category" value={form.category} onChange={handleChange} className="input">
                {CATEGORIES.map(c => (
                  <option key={c.value} value={c.value}>{c.emoji} {c.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Unidad de venta *</label>
              <select name="unit" value={form.unit} onChange={handleChange} className="input">
                {['und', 'kg', 'g', 'lt', 'caja', 'par', 'docena', 'paquete'].map(u => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Precio detal (COP) *</label>
              <input name="price" type="number" min="0" value={form.price} onChange={handleChange} required className="input" placeholder="65000" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Precio mayorista (COP) *</label>
              <input name="wholesalePrice" type="number" min="0" value={form.wholesalePrice} onChange={handleChange} required className="input" placeholder="48000" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad mínima mayorista *</label>
              <input name="wholesaleMinQty" type="number" min="1" value={form.wholesaleMinQty} onChange={handleChange} required className="input" placeholder="6" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Stock disponible *</label>
              <input name="stock" type="number" min="0" value={form.stock} onChange={handleChange} required className="input" placeholder="50" />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">URL de imagen del producto</label>
              <input name="imageUrl" value={form.imageUrl} onChange={handleChange} className="input" placeholder="https://ejemplo.com/imagen.jpg" />
              {form.imageUrl && (
                <div className="mt-2 relative w-24 h-24 rounded-xl overflow-hidden border border-gray-200">
                  <Image src={form.imageUrl} alt="preview" fill className="object-cover" unoptimized />
                </div>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Etiquetas (separadas por coma)</label>
              <input name="tags" value={form.tags} onChange={handleChange} className="input" placeholder="artesanal, colombia, hecho a mano" />
            </div>
          </div>

          {/* IVA notice */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-sm text-blue-700">
            💡 Los precios ingresados son <strong>sin IVA</strong>. Al momento del pago, el comprador pagará el <strong>19% de IVA</strong> adicional y recibirá su factura por correo electrónico.
          </div>

          <div className="flex gap-3">
            <button type="button" onClick={() => { setForm(EMPTY_FORM); setEditingId(null); setTab('productos') }} className="btn-secondary flex-1">
              Cancelar
            </button>
            <button type="submit" disabled={submitting} className="btn-primary flex-1 flex items-center justify-center gap-2">
              {submitting ? (
                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
              {editingId ? 'Guardar cambios' : 'Publicar producto'}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

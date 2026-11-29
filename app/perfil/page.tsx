'use client'
import { useState } from 'react'
import { useAuthStore } from '@/lib/authStore'
import { useCartStore } from '@/lib/store'
import Link from 'next/link'
import Image from 'next/image'
import {
  User, Mail, Phone, MapPin, ShoppingBag,
  LogOut, Edit2, Save, Lock, ChevronRight, Package
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'

export default function PerfilPage() {
  const { session, logout } = useAuthStore()
  const cartItems = useCartStore(s => s.items)
  const router = useRouter()

  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(session?.name || '')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')

  // Guard — después de hooks
  if (!session) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <Lock className="w-16 h-16 mx-auto text-gray-200 mb-4" />
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Debes iniciar sesión</h2>
        <p className="text-gray-400 mb-6">Para ver tu perfil necesitas una cuenta.</p>
        <div className="flex gap-3 justify-center">
          <Link href="/login" className="btn-primary">Iniciar sesión</Link>
          <Link href="/registro" className="btn-secondary">Registrarse</Link>
        </div>
      </div>
    )
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setEditing(false)
    toast.success('Perfil actualizado ✅')
  }

  function handleLogout() {
    logout()
    toast.success('Sesión cerrada')
    router.push('/')
  }

  const roleBadge = {
    usuario: { label: '🛍️ Comprador', color: 'bg-green-100 text-green-700' },
    vendedor: { label: '🏪 Vendedor', color: 'bg-blue-100 text-blue-700' },
    admin: { label: '🛡️ Admin', color: 'bg-purple-100 text-purple-700' },
  }[session.role]

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Mi Perfil</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Columna izquierda — avatar y acciones */}
        <div className="space-y-4">
          {/* Avatar */}
          <div className="card p-6 flex flex-col items-center gap-3 text-center">
            {session.avatar ? (
              <Image src={session.avatar} alt={session.name} width={80} height={80}
                className="rounded-full object-cover" unoptimized />
            ) : (
              <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center">
                <User className="w-10 h-10 text-orange-400" />
              </div>
            )}
            <div>
              <p className="font-bold text-gray-800">{session.name}</p>
              <p className="text-xs text-gray-500 mt-0.5">{session.email}</p>
              <span className={`badge text-xs mt-2 ${roleBadge.color}`}>{roleBadge.label}</span>
            </div>
          </div>

          {/* Accesos rápidos según rol */}
          <div className="card overflow-hidden">
            {session.role === 'vendedor' && (
              <Link href="/vendedor"
                className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition border-b border-gray-50 text-sm font-medium text-gray-700">
                <span className="flex items-center gap-2"><Package className="w-4 h-4 text-blue-500" /> Mi Tienda</span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </Link>
            )}
            {session.role === 'admin' && (
              <Link href="/admin"
                className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition border-b border-gray-50 text-sm font-medium text-gray-700">
                <span className="flex items-center gap-2"><Lock className="w-4 h-4 text-purple-500" /> Panel Admin</span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </Link>
            )}
            <Link href="/carrito"
              className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition border-b border-gray-50 text-sm font-medium text-gray-700">
              <span className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-orange-500" /> Carrito
                {cartItems.length > 0 && (
                  <span className="bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItems.reduce((a, i) => a + i.quantity, 0)}
                  </span>
                )}
              </span>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </Link>
            <button onClick={handleLogout}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-red-50 transition text-sm font-medium text-red-600">
              <span className="flex items-center gap-2"><LogOut className="w-4 h-4" /> Cerrar sesión</span>
              <ChevronRight className="w-4 h-4 text-red-300" />
            </button>
          </div>
        </div>

        {/* Columna derecha — datos */}
        <div className="md:col-span-2 space-y-4">
          {/* Datos personales */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-gray-800 flex items-center gap-2">
                <User className="w-4 h-4 text-orange-500" /> Datos personales
              </h2>
              {!editing ? (
                <button onClick={() => setEditing(true)}
                  className="flex items-center gap-1.5 text-sm text-orange-500 hover:text-orange-600 font-medium">
                  <Edit2 className="w-3.5 h-3.5" /> Editar
                </button>
              ) : null}
            </div>

            {!editing ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <User className="w-4 h-4 text-gray-400 shrink-0" />
                  <div>
                    <p className="text-xs text-gray-400">Nombre</p>
                    <p className="font-medium text-gray-700">{session.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-gray-400 shrink-0" />
                  <div>
                    <p className="text-xs text-gray-400">Correo electrónico</p>
                    <p className="font-medium text-gray-700">{session.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                  <div>
                    <p className="text-xs text-gray-400">Teléfono</p>
                    <p className="font-medium text-gray-700">{phone || 'No registrado'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                  <div>
                    <p className="text-xs text-gray-400">Ciudad</p>
                    <p className="font-medium text-gray-700">{city || 'No registrada'}</p>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre completo</label>
                  <input value={name} onChange={e => setName(e.target.value)} className="input" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Correo electrónico</label>
                  <input value={session.email} disabled className="input opacity-60 cursor-not-allowed" />
                  <p className="text-xs text-gray-400 mt-1">El correo no se puede cambiar</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono / WhatsApp</label>
                  <input value={phone} onChange={e => setPhone(e.target.value)} className="input" placeholder="300 123 4567" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ciudad</label>
                  <input value={city} onChange={e => setCity(e.target.value)} className="input" placeholder="Bogotá" />
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setEditing(false)} className="btn-secondary flex-1">Cancelar</button>
                  <button type="submit" className="btn-primary flex-1 flex items-center justify-center gap-2">
                    <Save className="w-4 h-4" /> Guardar
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Resumen de actividad */}
          <div className="card p-6">
            <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-orange-500" /> Actividad
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-orange-50 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-orange-500">
                  {cartItems.reduce((a, i) => a + i.quantity, 0)}
                </p>
                <p className="text-xs text-gray-500 mt-1">Artículos en carrito</p>
              </div>
              <div className="bg-green-50 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-green-500">0</p>
                <p className="text-xs text-gray-500 mt-1">Pedidos realizados</p>
              </div>
            </div>
            {cartItems.length > 0 && (
              <Link href="/carrito"
                className="mt-4 w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold py-2.5 rounded-xl transition">
                <ShoppingBag className="w-4 h-4" /> Ver carrito
              </Link>
            )}
          </div>

          {/* Seguridad */}
          <div className="card p-6">
            <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Lock className="w-4 h-4 text-orange-500" /> Seguridad
            </h2>
            <div className="flex items-center justify-between py-3 border-b border-gray-50">
              <div>
                <p className="text-sm font-medium text-gray-700">Contraseña</p>
                <p className="text-xs text-gray-400">Última actualización: nunca</p>
              </div>
              <button onClick={() => toast('Función disponible próximamente', { icon: '🔒' })}
                className="text-sm text-orange-500 font-medium hover:underline">
                Cambiar
              </button>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium text-gray-700">Cerrar todas las sesiones</p>
                <p className="text-xs text-gray-400">Cierra sesión en todos los dispositivos</p>
              </div>
              <button onClick={handleLogout}
                className="text-sm text-red-500 font-medium hover:underline">
                Cerrar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

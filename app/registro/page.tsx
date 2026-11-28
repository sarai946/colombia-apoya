'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuthStore } from '@/lib/authStore'
import { UserRole } from '@/types'
import { User, Store, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { v4 as uuidv4 } from 'uuid'

export default function RegistroPage() {
  const router = useRouter()
  const login = useAuthStore(s => s.login)
  const [role, setRole] = useState<'usuario' | 'vendedor'>('usuario')
  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '', confirmPassword: '',
    storeName: '', storeDescription: '',
  })
  const [loading, setLoading] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (form.password !== form.confirmPassword) {
      toast.error('Las contraseñas no coinciden')
      return
    }
    if (role === 'vendedor' && !form.storeName) {
      toast.error('El nombre de tu tienda es obligatorio')
      return
    }
    setLoading(true)
    setTimeout(() => {
      const session = {
        id: uuidv4(),
        name: form.name,
        email: form.email,
        role: role as UserRole,
        storeName: role === 'vendedor' ? form.storeName : undefined,
      }
      login(session)
      toast.success(`¡Cuenta creada! Bienvenido, ${form.name} 🎉`)
      if (role === 'vendedor') router.push('/vendedor')
      else router.push('/')
    }, 700)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-5xl mb-2">🇨🇴</div>
          <h1 className="text-2xl font-extrabold text-gray-800">Crear cuenta</h1>
          <p className="text-gray-500 text-sm mt-1">Únete a Colombia Apoya</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Selector de rol */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { key: 'usuario', label: 'Soy comprador', icon: User, desc: 'Quiero comprar productos' },
              { key: 'vendedor', label: 'Soy vendedor', icon: Store, desc: 'Quiero vender mis productos' },
            ].map(r => (
              <button key={r.key} type="button"
                onClick={() => setRole(r.key as 'usuario' | 'vendedor')}
                className={`flex flex-col items-center gap-1.5 p-4 rounded-xl border-2 text-sm transition ${
                  role === r.key
                    ? 'border-orange-500 bg-orange-50 text-orange-700'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}>
                <r.icon className="w-6 h-6" />
                <span className="font-semibold">{r.label}</span>
                <span className="text-xs opacity-70 text-center">{r.desc}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre completo *</label>
              <input name="name" required value={form.name} onChange={handleChange}
                className="input" placeholder="Juan Carlos Pérez" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Correo electrónico *</label>
              <input name="email" type="email" required value={form.email} onChange={handleChange}
                className="input" placeholder="tucorreo@ejemplo.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono / WhatsApp *</label>
              <input name="phone" required value={form.phone} onChange={handleChange}
                className="input" placeholder="300 123 4567" />
            </div>

            {role === 'vendedor' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de tu tienda *</label>
                  <input name="storeName" required value={form.storeName} onChange={handleChange}
                    className="input" placeholder="Ej: Modas María" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Descripción de tu tienda</label>
                  <textarea name="storeDescription" value={form.storeDescription}
                    onChange={e => setForm(f => ({ ...f, storeDescription: e.target.value }))}
                    className="input resize-none" rows={2}
                    placeholder="¿Qué vendes? ¿En qué ciudad?" />
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña *</label>
              <input name="password" type="password" required value={form.password} onChange={handleChange}
                className="input" placeholder="Mínimo 6 caracteres" minLength={6} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirmar contraseña *</label>
              <input name="confirmPassword" type="password" required value={form.confirmPassword} onChange={handleChange}
                className="input" placeholder="Repite tu contraseña" />
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 mt-2">
              {loading
                ? <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                : <ArrowRight className="w-4 h-4" />}
              Crear cuenta
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-4">
            ¿Ya tienes cuenta?{' '}
            <Link href="/login" className="text-orange-500 font-medium hover:underline">Inicia sesión</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

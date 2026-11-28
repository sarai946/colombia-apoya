'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuthStore, DEMO_USERS } from '@/lib/authStore'
import { Eye, EyeOff, LogIn, Store, User, ShieldCheck } from 'lucide-react'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const router = useRouter()
  const login = useAuthStore(s => s.login)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      const found = DEMO_USERS.find(u => u.email === email && u.password === password)
      if (!found) {
        toast.error('Correo o contraseña incorrectos')
        setLoading(false)
        return
      }
      login({
        id: found.id,
        name: found.name,
        email: found.email,
        role: found.role,
        avatar: found.avatar,
        storeName: (found as { storeName?: string }).storeName,
      })
      toast.success(`¡Bienvenido, ${found.name}! 🎉`)
      if (found.role === 'admin') router.push('/admin')
      else if (found.role === 'vendedor') router.push('/vendedor')
      else router.push('/')
    }, 600)
  }

  function quickLogin(email: string) {
    setEmail(email)
    setPassword('123456')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-2">🇨🇴</div>
          <h1 className="text-2xl font-extrabold text-gray-800">Colombia Apoya</h1>
          <p className="text-gray-500 text-sm mt-1">Inicia sesión en tu cuenta</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Correo electrónico</label>
              <input
                type="email" required
                value={email} onChange={e => setEmail(e.target.value)}
                className="input" placeholder="tucorreo@ejemplo.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'} required
                  value={password} onChange={e => setPassword(e.target.value)}
                  className="input pr-10" placeholder="••••••"
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2">
              {loading
                ? <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                : <LogIn className="w-4 h-4" />}
              Iniciar sesión
            </button>
          </form>

          <div className="mt-4 text-center text-sm text-gray-500">
            ¿No tienes cuenta?{' '}
            <Link href="/registro" className="text-orange-500 font-medium hover:underline">
              Regístrate aquí
            </Link>
          </div>

          {/* Accesos demo */}
          <div className="mt-6 border-t border-gray-100 pt-5">
            <p className="text-xs text-center text-gray-400 mb-3">── Accesos de demostración ──</p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Usuario', email: 'usuario@demo.com', icon: User, color: 'bg-green-50 text-green-700 border-green-200' },
                { label: 'Vendedor', email: 'vendedor@demo.com', icon: Store, color: 'bg-blue-50 text-blue-700 border-blue-200' },
                { label: 'Admin', email: 'admin@demo.com', icon: ShieldCheck, color: 'bg-purple-50 text-purple-700 border-purple-200' },
              ].map(d => (
                <button key={d.label} onClick={() => quickLogin(d.email)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-xl border text-xs font-medium transition hover:opacity-80 ${d.color}`}>
                  <d.icon className="w-4 h-4" />
                  {d.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-center text-gray-400 mt-2">Contraseña: <strong>123456</strong></p>
          </div>
        </div>
      </div>
    </div>
  )
}

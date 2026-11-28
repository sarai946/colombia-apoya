'use client'
import Link from 'next/link'
import { ShoppingCart, Store, Search, Menu, X, User, LogOut, ShieldCheck, ChevronDown } from 'lucide-react'
import { useCartStore } from '@/lib/store'
import { useAuthStore } from '@/lib/authStore'
import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

export default function Navbar() {
  const items = useCartStore(s => s.items)
  const totalItems = items.reduce((acc, i) => acc + i.quantity, 0)
  const { session, logout } = useAuthStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const [search, setSearch] = useState('')
  const router = useRouter()
  const dropRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setUserMenu(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (search.trim()) {
      router.push(`/?q=${encodeURIComponent(search.trim())}`)
      setMenuOpen(false)
    }
  }

  function handleLogout() {
    logout()
    setUserMenu(false)
    router.push('/')
  }

  const roleLabel = session?.role === 'vendedor' ? 'Vendedor' : session?.role === 'admin' ? 'Admin' : 'Comprador'
  const roleBadgeColor = session?.role === 'admin'
    ? 'bg-purple-100 text-purple-700'
    : session?.role === 'vendedor'
    ? 'bg-blue-100 text-blue-700'
    : 'bg-green-100 text-green-700'

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="text-2xl">🇨🇴</span>
          <span className="font-bold text-orange-500 text-lg hidden sm:block">Colombia Apoya</span>
        </Link>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex-1 max-w-xl hidden md:flex">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar productos, tiendas..."
              className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
          </div>
        </form>

        {/* Links desktop */}
        <div className="hidden md:flex items-center gap-1">
          {/* Vender - solo si no está logueado o es vendedor */}
          {(!session || session.role === 'vendedor') && (
            <Link href="/vendedor" className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-orange-500 px-3 py-2 rounded-lg hover:bg-orange-50 transition">
              <Store className="w-4 h-4" /> {session?.role === 'vendedor' ? 'Mi Tienda' : 'Vender'}
            </Link>
          )}

          {/* Admin */}
          {session?.role === 'admin' && (
            <Link href="/admin" className="flex items-center gap-1.5 text-sm font-medium text-purple-700 hover:text-purple-800 px-3 py-2 rounded-lg hover:bg-purple-50 transition">
              <ShieldCheck className="w-4 h-4" /> Admin
            </Link>
          )}

          {/* Carrito */}
          <Link href="/carrito" className="relative flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-orange-500 px-3 py-2 rounded-lg hover:bg-orange-50 transition">
            <ShoppingCart className="w-4 h-4" />
            Carrito
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {totalItems > 9 ? '9+' : totalItems}
              </span>
            )}
          </Link>

          {/* Usuario */}
          {session ? (
            <div className="relative" ref={dropRef}>
              <button onClick={() => setUserMenu(!userMenu)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-gray-50 transition border border-gray-200">
                {session.avatar
                  ? <Image src={session.avatar} alt={session.name} width={28} height={28} className="rounded-full" unoptimized />
                  : <div className="w-7 h-7 rounded-full bg-orange-100 flex items-center justify-center">
                      <User className="w-4 h-4 text-orange-500" />
                    </div>
                }
                <span className="text-sm font-medium text-gray-700 max-w-[100px] truncate">{session.name.split(' ')[0]}</span>
                <ChevronDown className="w-3 h-3 text-gray-400" />
              </button>
              {userMenu && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="font-semibold text-sm text-gray-800">{session.name}</p>
                    <p className="text-xs text-gray-500 truncate">{session.email}</p>
                    <span className={`badge text-xs mt-1 ${roleBadgeColor}`}>{roleLabel}</span>
                  </div>
                  {session.role === 'vendedor' && (
                    <Link href="/vendedor" onClick={() => setUserMenu(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition">
                      <Store className="w-4 h-4" /> Mi Tienda
                    </Link>
                  )}
                  {session.role === 'admin' && (
                    <Link href="/admin" onClick={() => setUserMenu(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-purple-700 hover:bg-purple-50 transition">
                      <ShieldCheck className="w-4 h-4" /> Panel Admin
                    </Link>
                  )}
                  <Link href="/perfil" onClick={() => setUserMenu(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition">
                    <User className="w-4 h-4" /> Mi Perfil
                  </Link>
                  <button onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition">
                    <LogOut className="w-4 h-4" /> Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/login" className="btn-primary text-sm py-2 px-4">
              Ingresar
            </Link>
          )}
        </div>

        {/* Mobile icons */}
        <div className="flex md:hidden items-center gap-2">
          <Link href="/carrito" className="relative p-2">
            <ShoppingCart className="w-5 h-5 text-gray-700" />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 bg-orange-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
                {totalItems > 9 ? '9+' : totalItems}
              </span>
            )}
          </Link>
          <button onClick={() => setMenuOpen(!menuOpen)} className="p-2">
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-2">
          <form onSubmit={handleSearch} className="flex gap-2">
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar..." className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
            <button type="submit" className="bg-orange-500 text-white px-4 py-2 rounded-xl text-sm font-medium">Ir</button>
          </form>
          {session ? (
            <>
              <div className="flex items-center gap-2 py-2 border-b border-gray-100">
                <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                  <User className="w-4 h-4 text-orange-500" />
                </div>
                <div>
                  <p className="text-sm font-medium">{session.name}</p>
                  <span className={`badge text-xs ${roleBadgeColor}`}>{roleLabel}</span>
                </div>
              </div>
              {session.role === 'vendedor' && (
                <Link href="/vendedor" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 py-2 text-sm font-medium text-gray-700">
                  <Store className="w-4 h-4" /> Mi Tienda
                </Link>
              )}
              {session.role === 'admin' && (
                <Link href="/admin" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 py-2 text-sm font-medium text-purple-700">
                  <ShieldCheck className="w-4 h-4" /> Panel Admin
                </Link>
              )}
              <button onClick={handleLogout} className="flex items-center gap-2 py-2 text-sm font-medium text-red-600 w-full">
                <LogOut className="w-4 h-4" /> Cerrar sesión
              </button>
            </>
          ) : (
            <div className="flex gap-2">
              <Link href="/login" onClick={() => setMenuOpen(false)} className="flex-1 btn-primary text-center text-sm py-2">Ingresar</Link>
              <Link href="/registro" onClick={() => setMenuOpen(false)} className="flex-1 btn-secondary text-center text-sm py-2">Registrarse</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  )
}

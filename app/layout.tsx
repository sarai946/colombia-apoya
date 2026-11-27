import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: 'Colombia Apoya | Marketplace de Emprendedores',
  description: 'Apoya a los emprendedores colombianos. Compra productos únicos al detal y por mayor.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <footer className="bg-gray-900 text-white mt-16">
          <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🇨🇴</span>
                <span className="font-bold text-lg">Colombia Apoya</span>
              </div>
              <p className="text-gray-400 text-sm">
                Plataforma para pequeños y medianos emprendedores colombianos. Compramos local, crecemos juntos.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Compradores</h4>
              <ul className="space-y-1 text-gray-400 text-sm">
                <li>Cómo comprar</li>
                <li>Pedidos mayoristas</li>
                <li>Rastrear pedido</li>
                <li>Devoluciones</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Vendedores</h4>
              <ul className="space-y-1 text-gray-400 text-sm">
                <li>Registrar tienda</li>
                <li>Publicar productos</li>
                <li>Panel de ventas</li>
                <li>Soporte</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 text-center py-4 text-gray-500 text-xs">
            © 2026 Colombia Apoya a Colombiano. Hecho con 🧡 en Colombia.
          </div>
        </footer>
        <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      </body>
    </html>
  )
}

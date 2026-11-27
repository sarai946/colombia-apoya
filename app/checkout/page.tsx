'use client'
import { useState } from 'react'
import { useCartStore } from '@/lib/store'
import { formatCOP } from '@/lib/utils'
import { Address } from '@/types'
import {
  CreditCard, MapPin, Mail, Phone, User, Lock,
  ShieldCheck, Package, ChevronLeft, Loader2
} from 'lucide-react'
import Link from 'next/link'
import toast from 'react-hot-toast'

type Step = 'datos' | 'pago' | 'confirmado'

const DEPARTMENTS = [
  'Amazonas', 'Antioquia', 'Arauca', 'Atlántico', 'Bolívar', 'Boyacá', 'Caldas',
  'Caquetá', 'Casanare', 'Cauca', 'Cesar', 'Chocó', 'Córdoba', 'Cundinamarca',
  'Guainía', 'Guaviare', 'Huila', 'La Guajira', 'Magdalena', 'Meta', 'Nariño',
  'Norte de Santander', 'Putumayo', 'Quindío', 'Risaralda', 'San Andrés',
  'Santander', 'Sucre', 'Tolima', 'Valle del Cauca', 'Vaupés', 'Vichada',
]

const EMPTY_ADDRESS: Address = {
  fullName: '',
  street: '',
  city: '',
  department: '',
  postalCode: '',
  phone: '',
}

export default function CheckoutPage() {
  const { items, subtotal, iva, total, clearCart } = useCartStore()
  const [step, setStep] = useState<Step>('datos')
  const [loading, setLoading] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')
  const [address, setAddress] = useState<Address>(EMPTY_ADDRESS)
  const [contact, setContact] = useState({ email: '', phone: '' })
  const [payment, setPayment] = useState({
    method: 'tarjeta',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    nequiPhone: '',
    daviplataPhone: '',
  })

  // Carrito vacío
  if (items.length === 0 && step !== 'confirmado') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <Package className="w-16 h-16 mx-auto text-gray-200 mb-4" />
        <h2 className="text-xl font-bold text-gray-500">No tienes productos en el carrito</h2>
        <Link href="/" className="btn-primary inline-flex mt-6">Ir al catálogo</Link>
      </div>
    )
  }

  // Pantalla de confirmación
  if (step === 'confirmado') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="text-3xl font-extrabold text-gray-800 mb-2">¡Pedido confirmado!</h1>
        <p className="text-gray-500 mb-6">
          Tu pedido <strong className="text-orange-500">#{orderNumber}</strong> fue procesado exitosamente.
        </p>
        <div className="card p-6 text-left space-y-3 mb-6">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-green-500" />
            <div>
              <p className="font-semibold text-sm">Factura enviada por correo</p>
              <p className="text-xs text-gray-500">
                Enviamos tu factura con el desglose del IVA (19%) a{' '}
                <strong>{contact.email}</strong>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Package className="w-5 h-5 text-orange-500" />
            <div>
              <p className="font-semibold text-sm">Preparando tu pedido</p>
              <p className="text-xs text-gray-500">El vendedor confirmará en las próximas 24 horas</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-blue-500" />
            <div>
              <p className="font-semibold text-sm">Pago asegurado</p>
              <p className="text-xs text-gray-500">Tu transacción está protegida</p>
            </div>
          </div>
        </div>
        <div className="bg-orange-50 rounded-2xl p-4 mb-6 text-sm text-orange-800">
          <strong>Resumen:</strong> Subtotal {formatCOP(subtotal)} + IVA 19% {formatCOP(iva)}{' '}
          = <strong>Total {formatCOP(total)}</strong>
        </div>
        <Link href="/" className="btn-primary inline-flex items-center gap-2">
          Seguir comprando
        </Link>
      </div>
    )
  }

  async function handlePay(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: address.fullName,
          customerEmail: contact.email,
          customerPhone: contact.phone,
          shippingAddress: address,
          items: items.map(i => ({
            productId: i.product.id,
            productName: i.product.name,
            sellerId: i.product.sellerId,
            sellerName: i.product.sellerName,
            quantity: i.quantity,
            unitPrice: i.unitPrice,
            orderType: i.orderType,
            subtotal: i.unitPrice * i.quantity,
          })),
          subtotal,
          iva,
          total,
          paymentMethod: payment.method,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setOrderNumber(data.data.orderNumber)
        clearCart()
        setStep('confirmado')
        toast.success('¡Pedido confirmado! Revisa tu correo 📧')
      } else {
        toast.error(data.error || 'Error al procesar el pedido')
      }
    } catch {
      toast.error('Error de conexión. Intenta de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Indicador de pasos */}
      <div className="flex items-center gap-2 mb-8">
        <Link href="/carrito" className="text-gray-400 hover:text-gray-600 mr-2">
          <ChevronLeft className="w-5 h-5" />
        </Link>
        {(['datos', 'pago'] as Step[]).map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            {i > 0 && <div className="w-8 h-px bg-gray-200" />}
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${
              step === s ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-500'
            }`}>
              <span>{i + 1}</span>
              <span className="hidden sm:inline">
                {s === 'datos' ? 'Datos de envío' : 'Pago'}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">

          {/* PASO 1 — Datos */}
          {step === 'datos' && (
            <form
              onSubmit={e => { e.preventDefault(); setStep('pago') }}
              className="card p-6 space-y-5"
            >
              <h2 className="font-bold text-lg flex items-center gap-2">
                <MapPin className="w-5 h-5 text-orange-500" /> Datos de envío y contacto
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <User className="inline w-3 h-3 mr-1" /> Nombre completo *
                  </label>
                  <input
                    required
                    value={address.fullName}
                    onChange={e => setAddress(a => ({ ...a, fullName: e.target.value }))}
                    className="input"
                    placeholder="Juan Carlos Pérez"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <Mail className="inline w-3 h-3 mr-1" /> Correo electrónico *
                  </label>
                  <input
                    type="email"
                    required
                    value={contact.email}
                    onChange={e => setContact(c => ({ ...c, email: e.target.value }))}
                    className="input"
                    placeholder="juan@correo.com"
                  />
                  <p className="text-xs text-gray-400 mt-1">📧 La factura llegará a este correo</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <Phone className="inline w-3 h-3 mr-1" /> Teléfono *
                  </label>
                  <input
                    required
                    value={contact.phone}
                    onChange={e => setContact(c => ({ ...c, phone: e.target.value }))}
                    className="input"
                    placeholder="300 123 4567"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Dirección de envío *
                  </label>
                  <input
                    required
                    value={address.street}
                    onChange={e => setAddress(a => ({ ...a, street: e.target.value }))}
                    className="input"
                    placeholder="Calle 45 # 32-10, Apto 201"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ciudad *</label>
                  <input
                    required
                    value={address.city}
                    onChange={e => setAddress(a => ({ ...a, city: e.target.value }))}
                    className="input"
                    placeholder="Bogotá"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Departamento *</label>
                  <select
                    required
                    value={address.department}
                    onChange={e => setAddress(a => ({ ...a, department: e.target.value }))}
                    className="input"
                  >
                    <option value="">Selecciona...</option>
                    {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Código postal</label>
                  <input
                    value={address.postalCode}
                    onChange={e => setAddress(a => ({ ...a, postalCode: e.target.value }))}
                    className="input"
                    placeholder="110111"
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                Continuar al pago <ChevronLeft className="w-4 h-4 rotate-180" />
              </button>
            </form>
          )}

          {/* PASO 2 — Pago */}
          {step === 'pago' && (
            <form onSubmit={handlePay} className="card p-6 space-y-5">
              <h2 className="font-bold text-lg flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-orange-500" /> Método de pago
              </h2>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { key: 'tarjeta',   label: 'Tarjeta',    icon: '💳' },
                  { key: 'nequi',     label: 'Nequi',      icon: '🟣' },
                  { key: 'daviplata', label: 'Daviplata',  icon: '🔴' },
                ].map(m => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setPayment(p => ({ ...p, method: m.key }))}
                    className={`py-3 rounded-xl border-2 text-sm font-medium transition flex flex-col items-center gap-1 ${
                      payment.method === m.key
                        ? 'border-orange-500 bg-orange-50 text-orange-700'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-xl">{m.icon}</span>
                    {m.label}
                  </button>
                ))}
              </div>

              {payment.method === 'tarjeta' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Número de tarjeta *
                    </label>
                    <input
                      required
                      value={payment.cardNumber}
                      onChange={e => setPayment(p => ({
                        ...p,
                        cardNumber: e.target.value.replace(/\D/g, '').slice(0, 16),
                      }))}
                      className="input font-mono"
                      placeholder="0000 0000 0000 0000"
                      maxLength={16}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nombre en la tarjeta *
                    </label>
                    <input
                      required
                      value={payment.cardName}
                      onChange={e => setPayment(p => ({
                        ...p,
                        cardName: e.target.value.toUpperCase(),
                      }))}
                      className="input"
                      placeholder="JUAN CARLOS PEREZ"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Vencimiento *
                      </label>
                      <input
                        required
                        value={payment.expiry}
                        onChange={e => setPayment(p => ({ ...p, expiry: e.target.value }))}
                        className="input font-mono"
                        placeholder="MM/AA"
                        maxLength={5}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                        CVV * <Lock className="w-3 h-3 text-gray-400" />
                      </label>
                      <input
                        required
                        type="password"
                        value={payment.cvv}
                        onChange={e => setPayment(p => ({
                          ...p,
                          cvv: e.target.value.replace(/\D/g, '').slice(0, 4),
                        }))}
                        className="input font-mono"
                        placeholder="•••"
                        maxLength={4}
                      />
                    </div>
                  </div>
                </div>
              )}

              {payment.method === 'nequi' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Número Nequi *
                  </label>
                  <input
                    required
                    value={payment.nequiPhone}
                    onChange={e => setPayment(p => ({ ...p, nequiPhone: e.target.value }))}
                    className="input"
                    placeholder="300 123 4567"
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    Te llegará una notificación a tu app Nequi
                  </p>
                </div>
              )}

              {payment.method === 'daviplata' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Número Daviplata *
                  </label>
                  <input
                    required
                    value={payment.daviplataPhone}
                    onChange={e => setPayment(p => ({ ...p, daviplataPhone: e.target.value }))}
                    className="input"
                    placeholder="310 987 6543"
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    Te llegará una notificación a tu app Daviplata
                  </p>
                </div>
              )}

              <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 rounded-xl p-3">
                <ShieldCheck className="w-4 h-4 text-green-500 shrink-0" />
                Pago 100% seguro. Tu información está cifrada y protegida.
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('datos')}
                  className="btn-secondary flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" /> Volver
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  {loading
                    ? <Loader2 className="w-4 h-4 animate-spin" />
                    : <Lock className="w-4 h-4" />
                  }
                  Pagar {formatCOP(total)}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Resumen lateral */}
        <div className="card p-5 h-fit sticky top-20">
          <h3 className="font-bold mb-4">Tu pedido</h3>
          <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
            {items.map(item => (
              <div key={item.product.id} className="flex gap-2 items-center">
                <div className="w-12 h-12 shrink-0 rounded-lg overflow-hidden bg-gray-100">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium truncate">{item.product.name}</p>
                  <p className="text-xs text-gray-400">×{item.quantity} · {item.orderType}</p>
                </div>
                <p className="text-xs font-semibold shrink-0">
                  {formatCOP(item.unitPrice * item.quantity)}
                </p>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 mt-4 pt-4 space-y-1.5 text-sm">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal</span><span>{formatCOP(subtotal)}</span>
            </div>
            <div className="flex justify-between text-orange-600 font-medium">
              <span>IVA 19%</span><span>{formatCOP(iva)}</span>
            </div>
            <div className="flex justify-between font-bold text-base pt-2 border-t border-gray-100">
              <span>Total</span>
              <span className="text-orange-600">{formatCOP(total)}</span>
            </div>
          </div>
          <div className="mt-3 text-xs text-green-600 flex items-center gap-1">
            <Mail className="w-3 h-3" /> Factura con IVA enviada al correo
          </div>
        </div>
      </div>
    </div>
  )
}

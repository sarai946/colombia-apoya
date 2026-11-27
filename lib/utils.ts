export const IVA_RATE = 0.19

/** Formatea un número como pesos colombianos */
export function formatCOP(amount: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

/** Genera un número de orden único */
export function generateOrderNumber(): string {
  const date = new Date()
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  const rand = Math.floor(Math.random() * 90000) + 10000
  return `COL-${y}${m}${d}-${rand}`
}

/** Genera un número de factura */
export function generateInvoiceNumber(): string {
  const rand = Math.floor(Math.random() * 900000) + 100000
  return `FAC-${rand}`
}

/** Calcula IVA sobre un subtotal */
export function calcIVA(subtotal: number): number {
  return subtotal * IVA_RATE
}

/** Formatea una fecha a español */
export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/** Trunca un texto a N caracteres */
export function truncate(text: string, n: number): string {
  return text.length > n ? text.slice(0, n) + '…' : text
}

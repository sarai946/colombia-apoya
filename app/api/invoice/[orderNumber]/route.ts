import { NextRequest, NextResponse } from 'next/server'
import { buildInvoiceHTML } from '@/lib/invoice'
import { Invoice } from '@/types'

/**
 * GET /api/invoice/:orderNumber
 * Devuelve el HTML de la factura para previsualización en navegador.
 * En producción consultaría la DB para obtener los datos del pedido.
 */
export async function GET(
  req: NextRequest,
  { params }: { params: { orderNumber: string } }
) {
  const { orderNumber } = params

  // Demo: construye factura ficticia para previsualización
  const invoice: Invoice = {
    invoiceNumber: `FAC-DEMO-${orderNumber}`,
    orderId: 'demo-id',
    orderNumber,
    issueDate: new Date().toISOString(),
    customerName: 'Cliente de Demostración',
    customerEmail: 'cliente@ejemplo.com',
    customerPhone: '300 000 0000',
    customerAddress: 'Calle 45 # 32-10, Bogotá, Cundinamarca',
    items: [
      {
        description: 'Blusa Campesina Bordada',
        quantity: 3,
        unitPrice: 65000,
        subtotal: 195000,
        orderType: 'detal',
      },
      {
        description: 'Café Colombiano Premium (caja)',
        quantity: 10,
        unitPrice: 25000,
        subtotal: 250000,
        orderType: 'mayorista',
      },
    ],
    subtotal: 445000,
    ivaRate: 0.19,
    ivaAmount: 84550,
    total: 529550,
  }

  const html = buildInvoiceHTML(invoice)

  return new NextResponse(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  })
}

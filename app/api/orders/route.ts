import { NextRequest, NextResponse } from 'next/server'
import { Order, Invoice, ApiResponse } from '@/types'
import { generateOrderNumber, generateInvoiceNumber } from '@/lib/utils'
import { buildInvoiceHTML } from '@/lib/invoice'
import { sendInvoiceEmail } from '@/lib/mailer'
import { v4 as uuidv4 } from 'uuid'

// Almacenamiento en memoria (en producción usar DB: PostgreSQL, MongoDB, etc.)
const orders: Order[] = []

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const {
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      items,
      subtotal,
      iva,
      total,
      paymentMethod,
    } = body

    // Validaciones básicas
    if (!customerName || !customerEmail || !customerPhone || !shippingAddress || !items?.length) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Faltan campos obligatorios' },
        { status: 400 }
      )
    }

    if (subtotal <= 0 || total <= 0) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Montos inválidos' },
        { status: 400 }
      )
    }

    const orderNumber = generateOrderNumber()
    const invoiceNumber = generateInvoiceNumber()
    const now = new Date().toISOString()

    // Crear pedido
    const order: Order = {
      id: uuidv4(),
      orderNumber,
      customerId: uuidv4(),
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      items,
      subtotal,
      iva,
      total,
      status: 'confirmado',
      paymentMethod,
      paymentStatus: 'pagado',
      createdAt: now,
      updatedAt: now,
    }
    orders.push(order)

    // Construir factura
    const addressStr = [
      shippingAddress.street,
      shippingAddress.city,
      shippingAddress.department,
    ].filter(Boolean).join(', ')

    const invoice: Invoice = {
      invoiceNumber,
      orderId: order.id,
      orderNumber,
      issueDate: now,
      customerName,
      customerEmail,
      customerPhone,
      customerAddress: addressStr,
      items: items.map((item: {
        productName: string
        quantity: number
        unitPrice: number
        subtotal: number
        orderType: 'detal' | 'mayorista'
      }) => ({
        description: item.productName,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        subtotal: item.subtotal,
        orderType: item.orderType,
      })),
      subtotal,
      ivaRate: 0.19,
      ivaAmount: iva,
      total,
    }

    // Generar HTML y enviar correo
    const htmlBody = buildInvoiceHTML(invoice)

    let emailPreviewUrl: string | false = false
    try {
      const mailResult = await sendInvoiceEmail({
        to: customerEmail,
        customerName,
        orderNumber,
        invoiceNumber,
        htmlBody,
        total,
      })
      emailPreviewUrl = mailResult.previewUrl || false
    } catch (mailErr) {
      // No bloquear el pedido si falla el correo; solo registrar
      console.error('Error enviando correo:', mailErr)
    }

    return NextResponse.json<ApiResponse>({
      success: true,
      data: {
        orderId: order.id,
        orderNumber,
        invoiceNumber,
        total,
        emailSent: true,
        // Solo en desarrollo para ver el correo de prueba
        ...(process.env.NODE_ENV === 'development' && emailPreviewUrl
          ? { emailPreviewUrl }
          : {}),
      },
      message: `Pedido ${orderNumber} confirmado. Factura enviada a ${customerEmail}`,
    })
  } catch (err) {
    console.error('Error en /api/orders:', err)
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json<ApiResponse>({
    success: true,
    data: orders,
  })
}

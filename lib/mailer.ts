import nodemailer from 'nodemailer'

/**
 * Crea el transporter de nodemailer.
 * En producción usar variables de entorno reales.
 * En desarrollo usa Ethereal (correo de prueba automático).
 */
export async function getTransporter() {
  if (process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    // Producción: Gmail, SendGrid, etc.
    return nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT || 587),
      secure: process.env.EMAIL_SECURE === 'true',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })
  }

  // Desarrollo: Ethereal (correo de prueba, no llega realmente)
  const testAccount = await nodemailer.createTestAccount()
  const transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  })
  console.log('📧 [Ethereal test] User:', testAccount.user)
  return transporter
}

export interface SendInvoiceParams {
  to: string
  customerName: string
  orderNumber: string
  invoiceNumber: string
  htmlBody: string
  total: number
}

export async function sendInvoiceEmail(params: SendInvoiceParams) {
  const transporter = await getTransporter()

  // BCC: el administrador recibe copia silenciosa de cada factura
  const bcc = process.env.EMAIL_BCC || undefined

  const info = await transporter.sendMail({
    from: `"Colombia Apoya 🇨🇴" <${process.env.EMAIL_USER || 'edilbertogonmzaleztapiass@gmail.com'}>`,
    to: params.to,
    bcc,
    subject: `Factura ${params.invoiceNumber} - Pedido ${params.orderNumber} ✅`,
    html: params.htmlBody,
    text: `
Colombia Apoya - Factura de Compra
===================================
Factura N°: ${params.invoiceNumber}
Pedido N°: ${params.orderNumber}
Cliente: ${params.customerName}
Total (IVA 19% incluido): $${params.total.toLocaleString('es-CO')} COP

Gracias por apoyar a los emprendedores colombianos.
    `.trim(),
  })

  // En desarrollo: muestra URL de previsualización de Ethereal
  const previewUrl = nodemailer.getTestMessageUrl(info)
  if (previewUrl) {
    console.log('📧 [Preview URL] Ver correo de prueba:', previewUrl)
  }

  return { messageId: info.messageId, previewUrl }
}

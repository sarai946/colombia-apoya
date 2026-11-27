import { Invoice } from '@/types'
import { formatCOP, formatDate } from '@/lib/utils'

/**
 * Genera el HTML de la factura para enviar por correo.
 * También sirve como plantilla visual.
 */
export function buildInvoiceHTML(inv: Invoice): string {
  const rows = inv.items.map(item => `
    <tr>
      <td style="padding:8px 10px;border-bottom:1px solid #f3f4f6;font-size:13px;">${item.description}</td>
      <td style="padding:8px 10px;border-bottom:1px solid #f3f4f6;font-size:13px;text-align:center;">
        <span style="background:${item.orderType === 'mayorista' ? '#dbeafe' : '#f3f4f6'};
                     color:${item.orderType === 'mayorista' ? '#1d4ed8' : '#374151'};
                     padding:2px 8px;border-radius:999px;font-size:11px;">
          ${item.orderType === 'mayorista' ? 'Por mayor' : 'Al detal'}
        </span>
      </td>
      <td style="padding:8px 10px;border-bottom:1px solid #f3f4f6;font-size:13px;text-align:center;">${item.quantity}</td>
      <td style="padding:8px 10px;border-bottom:1px solid #f3f4f6;font-size:13px;text-align:right;">${formatCOP(item.unitPrice)}</td>
      <td style="padding:8px 10px;border-bottom:1px solid #f3f4f6;font-size:13px;text-align:right;font-weight:600;">${formatCOP(item.subtotal)}</td>
    </tr>
  `).join('')

  return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Factura ${inv.invoiceNumber}</title>
</head>
<body style="margin:0;padding:0;background:#f9fafb;font-family:'Helvetica Neue',Arial,sans-serif;">
  <div style="max-width:680px;margin:32px auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">

    <!-- Header -->
    <div style="background:linear-gradient(135deg,#f97316,#fb923c);padding:32px 36px;color:#fff;">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
        <div>
          <div style="font-size:28px;font-weight:900;letter-spacing:-0.5px;">🇨🇴 Colombia Apoya</div>
          <div style="font-size:13px;opacity:0.85;margin-top:4px;">Marketplace de Emprendedores Colombianos</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:22px;font-weight:800;">FACTURA</div>
          <div style="font-size:14px;opacity:0.9;">${inv.invoiceNumber}</div>
        </div>
      </div>
    </div>

    <!-- Franja bandera Colombia -->
    <div style="height:6px;background:linear-gradient(90deg,#FCD116 33.3%,#003893 33.3%,#003893 66.6%,#CE1126 66.6%);"></div>

    <!-- Info pedido + cliente -->
    <div style="padding:28px 36px;display:grid;grid-template-columns:1fr 1fr;gap:24px;">
      <div>
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#9ca3af;margin-bottom:6px;">Datos del pedido</div>
        <table style="font-size:13px;border-collapse:collapse;">
          <tr><td style="color:#6b7280;padding:2px 0;padding-right:12px;">N° Pedido:</td><td style="font-weight:600;">${inv.orderNumber}</td></tr>
          <tr><td style="color:#6b7280;padding:2px 0;">Fecha:</td><td style="font-weight:600;">${formatDate(inv.issueDate)}</td></tr>
          <tr><td style="color:#6b7280;padding:2px 0;">IVA:</td><td style="font-weight:600;color:#f97316;">${(inv.ivaRate * 100).toFixed(0)}%</td></tr>
        </table>
      </div>
      <div>
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#9ca3af;margin-bottom:6px;">Facturado a</div>
        <div style="font-size:13px;line-height:1.6;">
          <div style="font-weight:700;font-size:14px;">${inv.customerName}</div>
          <div style="color:#6b7280;">${inv.customerEmail}</div>
          <div style="color:#6b7280;">${inv.customerPhone}</div>
          <div style="color:#6b7280;">${inv.customerAddress}</div>
        </div>
      </div>
    </div>

    <!-- Tabla de productos -->
    <div style="padding:0 36px 24px;">
      <table style="width:100%;border-collapse:collapse;border-radius:12px;overflow:hidden;">
        <thead>
          <tr style="background:#f9fafb;">
            <th style="padding:10px 10px;text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#6b7280;">Producto</th>
            <th style="padding:10px 10px;text-align:center;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#6b7280;">Tipo</th>
            <th style="padding:10px 10px;text-align:center;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#6b7280;">Cant.</th>
            <th style="padding:10px 10px;text-align:right;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#6b7280;">Precio unit.</th>
            <th style="padding:10px 10px;text-align:right;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#6b7280;">Subtotal</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>

    <!-- Totales -->
    <div style="padding:0 36px 32px;">
      <div style="margin-left:auto;max-width:280px;">
        <div style="display:flex;justify-content:space-between;padding:6px 0;font-size:13px;color:#6b7280;border-bottom:1px solid #f3f4f6;">
          <span>Subtotal (sin IVA)</span>
          <span>${formatCOP(inv.subtotal)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;padding:6px 0;font-size:13px;color:#f97316;font-weight:600;border-bottom:1px solid #f3f4f6;">
          <span>IVA (${(inv.ivaRate * 100).toFixed(0)}%)</span>
          <span>${formatCOP(inv.ivaAmount)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;padding:12px 16px;background:#fff7ed;border-radius:12px;margin-top:8px;">
          <span style="font-weight:800;font-size:16px;">TOTAL A PAGAR</span>
          <span style="font-weight:900;font-size:18px;color:#f97316;">${formatCOP(inv.total)}</span>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div style="background:#f9fafb;border-top:1px solid #f3f4f6;padding:20px 36px;text-align:center;">
      <p style="font-size:12px;color:#9ca3af;margin:0 0 4px;">
        Esta factura fue generada electrónicamente por <strong style="color:#f97316;">Colombia Apoya</strong>
      </p>
      <p style="font-size:11px;color:#d1d5db;margin:0;">
        IVA incluido según Estatuto Tributario Colombiano · Art. 468 · Tarifa general 19%
      </p>
      <p style="font-size:11px;color:#d1d5db;margin:4px 0 0;">
        🇨🇴 Hecho con amor por emprendedores colombianos · colombiaapoya.co
      </p>
    </div>
  </div>
</body>
</html>
  `.trim()
}

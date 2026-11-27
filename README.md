# 🇨🇴 Colombia Apoya — Marketplace de Emprendedores

Plataforma tipo Temu/Shein para pequeños y medianos emprendedores colombianos.
Los usuarios pueden comprar al detal o por mayor; al pagar se cobra **IVA del 19%**
y la factura completa llega automáticamente al correo del comprador.

---

## 🚀 Cómo ejecutar

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno (opcional para correo real)
# Editar .env.local con tus credenciales SMTP

# 3. Iniciar en desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

---

## 📋 Páginas

| Ruta | Descripción |
|------|-------------|
| `/` | Catálogo en cuadros con filtros y categorías |
| `/producto/[id]` | Detalle del producto, selector detal/mayorista, IVA en tiempo real |
| `/carrito` | Resumen del carrito con cantidades y totales |
| `/checkout` | Datos de envío → Pago (tarjeta / Nequi / Daviplata) |
| `/vendedor` | Dashboard del emprendedor: resumen, productos, publicar/editar |

## 🔌 API Routes

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/api/products` | Listar productos (filtros: `category`, `q`, `sellerId`, `featured`) |
| `POST` | `/api/products` | Crear producto |
| `POST` | `/api/orders` | Crear pedido + enviar factura por correo |
| `GET` | `/api/orders` | Listar pedidos |
| `GET` | `/api/invoice/[orderNumber]` | Previsualizar factura en HTML |

---

## 📧 Factura por correo

Al finalizar el pago, el sistema:
1. Genera un número de factura único (`FAC-XXXXXX`)
2. Construye un correo HTML profesional con:
   - Desglose de productos (tipo: detal / mayorista)
   - Subtotal sin IVA
   - **IVA 19%** desglosado
   - **Total a pagar**
3. Lo envía al correo del comprador via SMTP

### Configurar correo real

Edita `.env.local`:

```env
# Gmail (habilitar "Contraseñas de aplicación")
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=tu@gmail.com
EMAIL_PASS=xxxx_xxxx_xxxx_xxxx
```

> En desarrollo sin configurar, se usa **Ethereal** (correo de prueba). La URL
> de previsualización del correo aparece en la consola del servidor.

---

## 🧱 Stack tecnológico

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Zustand** — estado del carrito (persiste en localStorage)
- **Nodemailer** — envío de correos SMTP
- **jsPDF** — generación de PDF (disponible para extensión futura)
- **lucide-react** — iconografía
- **react-hot-toast** — notificaciones

---

## 💡 Próximos pasos para producción

- [ ] Base de datos real (PostgreSQL + Prisma o MongoDB)
- [ ] Autenticación (NextAuth.js o Clerk)
- [ ] Pasarela de pago real (Wompi, PayU, Mercado Pago Colombia)
- [ ] Upload de imágenes (Cloudinary o S3)
- [ ] Panel de administración general
- [ ] Sistema de envíos y rastreo

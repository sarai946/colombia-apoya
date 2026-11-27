import { NextRequest, NextResponse } from 'next/server'
import { PRODUCTS } from '@/lib/data'
import { Product, ApiResponse } from '@/types'

// En memoria: empezamos con los datos de muestra
let products = [...PRODUCTS]

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const category = searchParams.get('category')
  const q = searchParams.get('q')
  const sellerId = searchParams.get('sellerId')
  const featured = searchParams.get('featured')

  let result = [...products]

  if (category) result = result.filter(p => p.category === category)
  if (sellerId) result = result.filter(p => p.sellerId === sellerId)
  if (featured === 'true') result = result.filter(p => p.featured)
  if (q) {
    const query = q.toLowerCase()
    result = result.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.tags.some(t => t.toLowerCase().includes(query))
    )
  }

  return NextResponse.json<ApiResponse<Product[]>>({ success: true, data: result })
}

export async function POST(req: NextRequest) {
  try {
    const body: Product = await req.json()
    if (!body.name || !body.price || !body.sellerId) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'name, price y sellerId son obligatorios' },
        { status: 400 }
      )
    }
    products = [body, ...products]
    return NextResponse.json<ApiResponse<Product>>(
      { success: true, data: body, message: 'Producto publicado' },
      { status: 201 }
    )
  } catch {
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Error interno' },
      { status: 500 }
    )
  }
}

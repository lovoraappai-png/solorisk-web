import { NextResponse } from 'next/server'
import Razorpay from 'razorpay'
import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase/service'
import { orderLimiter } from '@/lib/rate-limit'
import { createHash } from 'crypto'

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
})

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Rate limit per user
  const { success } = await orderLimiter.limit(user.id)
  if (!success) {
    return NextResponse.json({ error: 'Too many order attempts. Please wait.' }, { status: 429 })
  }

  const body = await request.json()
  const items: { productId: string; quantity: number }[] = body.items

  if (!Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: 'Cart is empty' }, { status: 400 })
  }

  const service = createServiceClient()

  // Fetch product prices from DB — NEVER trust client prices
  const productIds = items.map((i) => i.productId)
  const { data: products, error: productError } = await service
    .from('products')
    .select('id, price, title, status')
    .in('id', productIds)

  if (productError || !products?.length) {
    return NextResponse.json({ error: 'Products not found' }, { status: 404 })
  }

  const unavailable = products.filter((p) => p.status !== 'active')
  if (unavailable.length > 0) {
    return NextResponse.json(
      { error: `Some products are unavailable: ${unavailable.map((p) => p.title).join(', ')}` },
      { status: 400 }
    )
  }

  const priceMap = new Map(products.map((p) => [p.id, Number(p.price)]))
  let subtotal = 0
  const orderItemsData: {
    product_id: string
    product_name: string
    price: number
    quantity: number
  }[] = []

  for (const item of items) {
    const price = priceMap.get(item.productId)
    if (!price) continue
    const qty = Math.max(1, item.quantity ?? 1)
    subtotal += price * qty
    const product = products.find((p) => p.id === item.productId)
    if (product) {
      orderItemsData.push({
        product_id: product.id,
        product_name: product.title,
        price,
        quantity: qty,
      })
    }
  }

  const PLATFORM_FEE = 5
  const total = subtotal + PLATFORM_FEE
  const amountPaise = Math.round(total * 100)

  // Idempotency key based on user + cart contents
  const cartHash = createHash('sha256')
    .update(JSON.stringify(items.sort((a, b) => a.productId.localeCompare(b.productId))))
    .digest('hex')
    .slice(0, 16)
  const idempotencyKey = `${user.id}:${cartHash}`

  // Check for existing pending order with same key
  const { data: existingOrder } = await service
    .from('orders')
    .select('*')
    .eq('idempotency_key', idempotencyKey)
    .eq('status', 'pending')
    .maybeSingle()

  if (existingOrder) {
    return NextResponse.json({
      orderId: existingOrder.id,
      razorpayOrderId: existingOrder.razorpay_order_id,
      amount: amountPaise,
      currency: 'INR',
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    })
  }

  // Create Razorpay order
  const razorpayOrder = await razorpay.orders.create({
    amount: amountPaise,
    currency: 'INR',
    receipt: idempotencyKey.slice(0, 40),
  })

  // Create order in DB
  const { data: order, error: orderError } = await service
    .from('orders')
    .insert({
      user_id: user.id,
      amount: total,
      status: 'pending',
      razorpay_order_id: razorpayOrder.id,
      idempotency_key: idempotencyKey,
    })
    .select()
    .single()

  if (orderError || !order) {
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }

  // Insert order items
  await service.from('order_items').insert(
    orderItemsData.map((item) => ({ ...item, order_id: order.id }))
  )

  return NextResponse.json({
    orderId: order.id,
    razorpayOrderId: razorpayOrder.id,
    amount: amountPaise,
    currency: 'INR',
    keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
  })
}

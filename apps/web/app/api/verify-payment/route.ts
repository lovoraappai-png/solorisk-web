import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase/service'
import { createHmac } from 'crypto'

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = body

  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  if (!orderId || !uuidRegex.test(orderId)) {
    return NextResponse.json({ error: 'Invalid order ID format' }, { status: 400 })
  }

  // Verify Razorpay signature
  const expectedSignature = createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest('hex')

  if (expectedSignature !== razorpaySignature) {
    return NextResponse.json({ error: 'Invalid payment signature' }, { status: 400 })
  }

  const service = createServiceClient()

  // Verify the order belongs to this user
  const { data: order } = await service
    .from('orders')
    .select('*')
    .eq('id', orderId)
    .eq('user_id', user.id)
    .single()

  if (!order) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 })
  }

  if (order.status === 'completed') {
    return NextResponse.json({ success: true, alreadyCompleted: true })
  }

  // Update order to completed — trigger will create user_purchases
  const { error } = await service
    .from('orders')
    .update({
      status: 'completed',
      razorpay_payment_id: razorpayPaymentId,
    })
    .eq('id', orderId)

  if (error) {
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 })
  }

  // Fetch order items to send confirmation email
  const { data: orderItems } = await service
    .from('order_items')
    .select('product_name, price, quantity')
    .eq('order_id', orderId)

  // Send confirmation email (non-blocking)
  const { sendPurchaseConfirmation } = await import('@/lib/email')
  sendPurchaseConfirmation({
    to: user.email!,
    orderId,
    items: (orderItems ?? []).map((item: any) => ({
      product_name: item.product_name,
      price: Number(item.price),
      quantity: Number(item.quantity),
    })),
    total: Number(order.amount),
  }).catch((err) => console.error('Email send error:', err))

  return NextResponse.json({ success: true })
}

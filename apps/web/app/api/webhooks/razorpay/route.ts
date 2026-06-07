import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'
import { createHmac } from 'crypto'

export async function POST(request: Request) {
  // Read raw body as text BEFORE parsing — signature verification requires raw body
  const rawBody = await request.text()
  const signature = request.headers.get('x-razorpay-signature') ?? ''

  const expectedSignature = createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET!)
    .update(rawBody)
    .digest('hex')

  if (expectedSignature !== signature) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const event = JSON.parse(rawBody)
  const service = createServiceClient()

  if (event.event === 'payment.captured') {
    const paymentEntity = event.payload.payment.entity
    const razorpayOrderId = paymentEntity.order_id
    const razorpayPaymentId = paymentEntity.id

    const { data: order } = await service
      .from('orders')
      .select('id, status')
      .eq('razorpay_order_id', razorpayOrderId)
      .maybeSingle()

    if (order && order.status !== 'completed') {
      await service
        .from('orders')
        .update({
          status: 'completed',
          razorpay_payment_id: razorpayPaymentId,
        })
        .eq('id', order.id)
    }
  }

  if (event.event === 'payment.failed') {
    const paymentEntity = event.payload.payment.entity
    const razorpayOrderId = paymentEntity.order_id

    await service
      .from('orders')
      .update({ status: 'failed' })
      .eq('razorpay_order_id', razorpayOrderId)
      .eq('status', 'pending')
  }

  return NextResponse.json({ received: true })
}

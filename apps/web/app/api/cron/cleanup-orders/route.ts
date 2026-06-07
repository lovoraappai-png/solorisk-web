import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'

export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const service = createServiceClient()

  // Mark orders pending for more than 30 minutes as failed
  const cutoff = new Date(Date.now() - 30 * 60 * 1000).toISOString()
  const { error, count } = await service
    .from('orders')
    .update({ status: 'failed' })
    .eq('status', 'pending')
    .lt('created_at', cutoff)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({
    success: true,
    expiredOrders: count ?? 0,
    timestamp: new Date().toISOString(),
  })
}

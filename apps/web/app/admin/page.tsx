import { createServiceClient } from '@/lib/supabase/service'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import AdminOverviewClient from './admin-overview-client'

export default async function OverviewPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const service = createServiceClient()

  const [
    { count: totalOrders },
    { count: totalProducts },
    { count: totalUsers },
    { data: revenueData },
    { data: recentOrders },
  ] = await Promise.all([
    service.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'completed'),
    service.from('products').select('*', { count: 'exact', head: true }).eq('status', 'active'),
    service.from('profiles').select('*', { count: 'exact', head: true }),
    service.from('orders').select('amount').eq('status', 'completed'),
    service
      .from('orders')
      .select('*, profiles(full_name, email), order_items(product_name, price, quantity)')
      .order('created_at', { ascending: false })
      .limit(5),
  ])

  const totalRevenue = revenueData?.reduce((sum, o) => sum + Number(o.amount), 0) ?? 0

  return (
    <AdminOverviewClient
      stats={{
        totalRevenue,
        totalOrders: totalOrders ?? 0,
        totalProducts: totalProducts ?? 0,
        totalUsers: totalUsers ?? 0,
      }}
      recentOrders={recentOrders ?? []}
    />
  )
}

import { requireAdmin } from '@/lib/supabase/admin-guard'
import { createServiceClient } from '@/lib/supabase/service'
import { NextResponse } from 'next/server'

export async function GET() {
  const { errorResponse } = await requireAdmin()
  if (errorResponse) return errorResponse

  const service = createServiceClient()
  const { data, error } = await service
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

export async function POST(request: Request) {
  const { userId, errorResponse } = await requireAdmin()
  if (errorResponse) return errorResponse

  const body = await request.json()
  const {
    title, description, price, category, subcategory,
    tags, features, r2_key, cover_r2_key, is_new,
    is_sale, discount, status,
  } = body

  if (!title || !description || !price || !category || !r2_key) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const service = createServiceClient()
  const { data, error } = await service
    .from('products')
    .insert({
      title, description, price, category,
      subcategory: subcategory || null,
      tags: tags ?? [],
      features: features ?? [],
      r2_key,
      cover_r2_key: cover_r2_key || null,
      is_new: is_new ?? false,
      is_sale: is_sale ?? false,
      discount: discount ?? 0,
      status: status ?? 'active',
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error }, { status: 500 })

  await service.rpc('insert_audit_log', {
    p_actor_id: userId,
    p_action: 'product_created',
    p_target_type: 'product',
    p_target_id: data.id,
    p_metadata: { title },
  })

  return NextResponse.json(data, { status: 201 })
}

export async function PATCH(request: Request) {
  const { userId, errorResponse } = await requireAdmin()
  if (errorResponse) return errorResponse

  const body = await request.json()
  const { id, ...updates } = body

  if (!id) return NextResponse.json({ error: 'Missing product id' }, { status: 400 })

  const service = createServiceClient()
  const { data, error } = await service
    .from('products')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) return NextResponse.json({ error }, { status: 500 })

  await service.rpc('insert_audit_log', {
    p_actor_id: userId,
    p_action: 'product_updated',
    p_target_type: 'product',
    p_target_id: id,
    p_metadata: updates,
  })

  return NextResponse.json(data)
}

export async function DELETE(request: Request) {
  const { userId, errorResponse } = await requireAdmin()
  if (errorResponse) return errorResponse

  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'Missing product id' }, { status: 400 })

  const service = createServiceClient()
  // Soft delete — set status to inactive
  const { error } = await service
    .from('products')
    .update({ status: 'inactive' })
    .eq('id', id)

  if (error) return NextResponse.json({ error }, { status: 500 })

  await service.rpc('insert_audit_log', {
    p_actor_id: userId,
    p_action: 'product_deactivated',
    p_target_type: 'product',
    p_target_id: id,
  })

  return NextResponse.json({ success: true })
}

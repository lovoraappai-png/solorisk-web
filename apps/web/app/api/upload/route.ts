import { requireAdmin } from '@/lib/supabase/admin-guard'
import { validateUpload, getUploadUrl } from '@/lib/r2'
import { uploadLimiter } from '@/lib/rate-limit'
import { createServiceClient } from '@/lib/supabase/service'
import { NextResponse } from 'next/server'
import { randomUUID } from 'crypto'

export async function POST(request: Request) {
  const { userId, errorResponse } = await requireAdmin()
  if (errorResponse) return errorResponse

  // Rate limit
  const { success } = await uploadLimiter.limit(userId!)
  if (!success) {
    return NextResponse.json({ error: 'Upload rate limit exceeded' }, { status: 429 })
  }

  const body = await request.json()
  const { contentType, size, uploadType } = body as {
    contentType: string
    size: number
    uploadType: 'template' | 'cover'
  }

  if (!['template', 'cover'].includes(uploadType)) {
    return NextResponse.json({ error: 'Invalid uploadType' }, { status: 400 })
  }

  const validation = validateUpload(uploadType, contentType, size)
  if (!validation.valid) {
    return NextResponse.json({ error: validation.error }, { status: 400 })
  }

  const ext = uploadType === 'cover' ? contentType.split('/')[1] : 'zip'
  const key = `${uploadType}s/${randomUUID()}.${ext}`
  const uploadUrl = await getUploadUrl(key, contentType)

  // Log the upload action
  const service = createServiceClient()
  await service.rpc('insert_audit_log', {
    p_actor_id: userId,
    p_action: 'upload_initiated',
    p_target_type: uploadType,
    p_target_id: key,
  })

  return NextResponse.json({ uploadUrl, key })
}

import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase/service'
import { getDownloadUrl } from '@/lib/r2'
import { downloadLimiter } from '@/lib/rate-limit'

export async function GET(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const productId = searchParams.get('productId')

  if (!productId) {
    return NextResponse.json({ error: 'Missing productId' }, { status: 400 })
  }

  // Rate limit
  const { success } = await downloadLimiter.limit(user.id)
  if (!success) {
    return NextResponse.json(
      { error: 'Download rate limit exceeded. Try again later.' },
      { status: 429 }
    )
  }

  const service = createServiceClient()

  // Atomically claim the download using the DB function
  const { data, error } = await service.rpc('claim_download', {
    p_user_id: user.id,
    p_product_id: productId,
  })

  if (error) {
    if (error.message.includes('not_purchased')) {
      return NextResponse.json({ error: 'You have not purchased this product.' }, { status: 403 })
    }
    if (error.message.includes('limit_exceeded')) {
      return NextResponse.json(
        { error: 'Download limit reached for this product.' },
        { status: 403 }
      )
    }
    return NextResponse.json({ error: 'Download failed.' }, { status: 500 })
  }

  const r2Key = data?.[0]?.r2_key
  if (!r2Key) {
    return NextResponse.json({ error: 'File not found.' }, { status: 404 })
  }

  const downloadUrl = await getDownloadUrl(r2Key, 60)

  // Redirect directly to the signed R2 URL
  return NextResponse.redirect(downloadUrl)
}

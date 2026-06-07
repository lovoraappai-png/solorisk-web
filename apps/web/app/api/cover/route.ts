import { NextResponse } from 'next/server'
import { getDownloadUrl } from '@/lib/r2'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const key = searchParams.get('key')

  if (!key || !key.startsWith('covers/')) {
    return NextResponse.json({ error: 'Invalid key' }, { status: 400 })
  }

  try {
    const url = await getDownloadUrl(key, 3600)
    // Redirect to the signed URL with long cache
    return NextResponse.redirect(url, {
      headers: { 'Cache-Control': 'public, max-age=3600' },
    })
  } catch {
    return NextResponse.json({ error: 'Cover not found' }, { status: 404 })
  }
}

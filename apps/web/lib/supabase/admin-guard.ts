import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

// Call at the top of any admin API route.
// Returns { userId, error } — if error is set, return it immediately.
export async function requireAdmin(): Promise<
  { userId: string; errorResponse: null } | { userId: null; errorResponse: NextResponse }
> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return {
      userId: null,
      errorResponse: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    }
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'admin') {
    return {
      userId: null,
      errorResponse: NextResponse.json({ error: 'Forbidden' }, { status: 403 }),
    }
  }

  return { userId: user.id, errorResponse: null }
}

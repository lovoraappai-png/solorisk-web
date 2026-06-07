import { createClient } from '@supabase/supabase-js'

// Use ONLY in server-side API routes that need to bypass RLS.
// NEVER import this in client components or pages.
export function createServiceClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  )
}

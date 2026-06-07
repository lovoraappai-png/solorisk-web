Here is the complete, production-ready implementation prompt with every gap filled in.

---

```
# SoloRisk — Complete Production Implementation Prompt (ERROR-FREE FINAL)

You are an expert full-stack engineer. Implement the following tasks IN ORDER.
Do NOT skip tasks. Do NOT change any UI/styling/design. Only add functionality,
fix broken flows, and wire up real data. Verify each task compiles before moving
to the next.

Tech stack: Next.js 15 (App Router), Supabase, Cloudflare R2, Razorpay, Resend,
Upstash Redis, TypeScript, Tailwind CSS.

---

## TASK 1 — Database Schema

Run the following SQL in your Supabase SQL editor.

```sql
-- ============================================================
-- EXTEND PROFILES
-- ============================================================
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS deleted_at timestamptz;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS deletion_requested_at timestamptz;

-- ============================================================
-- PRODUCTS
-- ============================================================
CREATE TABLE IF NOT EXISTS products (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  description text NOT NULL,
  price decimal(10,2) NOT NULL CHECK (price > 0),
  category text NOT NULL CHECK (category IN ('Website','Mobile Apps','Extensions','AI Agents')),
  subcategory text,
  tags text[] DEFAULT '{}',
  features text[] DEFAULT '{}',
  r2_key text NOT NULL,
  cover_r2_key text,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive')),
  is_new boolean DEFAULT false,
  is_sale boolean DEFAULT false,
  discount int DEFAULT 0 CHECK (discount >= 0 AND discount <= 90),
  popularity int DEFAULT 0,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- ============================================================
-- ORDERS
-- ============================================================
CREATE TABLE IF NOT EXISTS orders (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  amount decimal(10,2) NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  razorpay_order_id text UNIQUE,
  razorpay_payment_id text,
  idempotency_key text,
  created_at timestamptz DEFAULT now() NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS orders_idempotency_key_idx
  ON orders(idempotency_key) WHERE status != 'failed';

-- ============================================================
-- ORDER ITEMS (quantity column included)
-- ============================================================
CREATE TABLE IF NOT EXISTS order_items (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
  product_id uuid REFERENCES products(id) NOT NULL,
  product_name text NOT NULL,
  price decimal(10,2) NOT NULL,
  quantity int NOT NULL DEFAULT 1 CHECK (quantity > 0),
  created_at timestamptz DEFAULT now() NOT NULL
);

-- ============================================================
-- USER PURCHASES
-- ============================================================
CREATE TABLE IF NOT EXISTS user_purchases (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  product_id uuid REFERENCES products(id) NOT NULL,
  order_id uuid REFERENCES orders(id) NOT NULL,
  download_count int DEFAULT 0,
  max_downloads int DEFAULT 5,
  created_at timestamptz DEFAULT now() NOT NULL,
  UNIQUE(user_id, product_id)
);

-- ============================================================
-- AUDIT LOG
-- ============================================================
CREATE TABLE IF NOT EXISTS audit_log (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  actor_id uuid REFERENCES profiles(id),
  action text NOT NULL,
  target_type text NOT NULL,
  target_id text NOT NULL,
  metadata jsonb,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  -- Products
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Products viewable by all' AND tablename = 'products') THEN
    CREATE POLICY "Products viewable by all" ON products FOR SELECT USING (status = 'active');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Admins manage products' AND tablename = 'products') THEN
    CREATE POLICY "Admins manage products" ON products FOR ALL USING (
      EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
    );
  END IF;
  -- Orders
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users view own orders' AND tablename = 'orders') THEN
    CREATE POLICY "Users view own orders" ON orders FOR SELECT USING (auth.uid() = user_id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Admins view all orders' AND tablename = 'orders') THEN
    CREATE POLICY "Admins view all orders" ON orders FOR SELECT USING (
      EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
    );
  END IF;
  -- Order items
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users view own order_items' AND tablename = 'order_items') THEN
    CREATE POLICY "Users view own order_items" ON order_items FOR SELECT USING (
      EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid())
    );
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Admins view all order_items' AND tablename = 'order_items') THEN
    CREATE POLICY "Admins view all order_items" ON order_items FOR SELECT USING (
      EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
    );
  END IF;
  -- User purchases
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users view own purchases' AND tablename = 'user_purchases') THEN
    CREATE POLICY "Users view own purchases" ON user_purchases FOR SELECT USING (auth.uid() = user_id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Admins view all purchases' AND tablename = 'user_purchases') THEN
    CREATE POLICY "Admins view all purchases" ON user_purchases FOR SELECT USING (
      EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
    );
  END IF;
  -- Audit log
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Admins view audit log' AND tablename = 'audit_log') THEN
    CREATE POLICY "Admins view audit log" ON audit_log FOR SELECT USING (
      EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
    );
  END IF;
END $$;

-- ============================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================

-- Auto-create user_purchases when order is completed.
-- ON CONFLICT: update order_id so re-purchases track the latest order.
CREATE OR REPLACE FUNCTION public.handle_order_completed()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'completed' AND OLD.status != 'completed' THEN
    INSERT INTO user_purchases (user_id, product_id, order_id)
    SELECT NEW.user_id, oi.product_id, NEW.id
    FROM order_items oi
    WHERE oi.order_id = NEW.id
    ON CONFLICT (user_id, product_id) DO UPDATE
      SET order_id = EXCLUDED.order_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_order_completed ON orders;
CREATE TRIGGER on_order_completed
  AFTER UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION public.handle_order_completed();

-- Atomic download claim with race-condition protection.
CREATE OR REPLACE FUNCTION public.claim_download(
  p_user_id uuid,
  p_product_id uuid
)
RETURNS TABLE(r2_key text) AS $$
DECLARE
  v_purchase_id uuid;
  v_r2_key text;
  v_count int;
  v_max int;
BEGIN
  SELECT up.id, p.r2_key, up.download_count, up.max_downloads
  INTO v_purchase_id, v_r2_key, v_count, v_max
  FROM user_purchases up
  JOIN products p ON p.id = up.product_id
  WHERE up.user_id = p_user_id AND up.product_id = p_product_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'not_purchased';
  END IF;

  IF v_count >= v_max THEN
    RAISE EXCEPTION 'limit_exceeded';
  END IF;

  UPDATE user_purchases
  SET download_count = download_count + 1
  WHERE id = v_purchase_id;

  RETURN QUERY SELECT v_r2_key;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Audit log helper.
CREATE OR REPLACE FUNCTION public.insert_audit_log(
  p_actor_id uuid,
  p_action text,
  p_target_type text,
  p_target_id text,
  p_metadata jsonb DEFAULT NULL
)
RETURNS void AS $$
BEGIN
  INSERT INTO audit_log (actor_id, action, target_type, target_id, metadata)
  VALUES (p_actor_id, p_action, p_target_type, p_target_id, p_metadata);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

---

## TASK 2 — Supabase Client Helpers

### 2a. Anon client (already exists — no change needed)
`apps/web/lib/supabase/client.ts` — leave as-is.

### 2b. Server anon client (already exists — no change needed)
`apps/web/lib/supabase/server.ts` — leave as-is.

### 2c. NEW: Service role client for API routes

Create `apps/web/lib/supabase/service.ts`:

```typescript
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
```

### 2d. Admin auth guard helper

Create `apps/web/lib/supabase/admin-guard.ts`:

```typescript
import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

// Call at the top of any admin API route.
// Returns { userId, error } — if error is set, return it immediately.
export async function requireAdmin(): Promise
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
```

---

## TASK 3 — Google-Only Auth

### 3a. Replace login page

Replace the entire contents of `apps/web/app/login/page.tsx`:

```tsx
'use client'

import React, { useState, useEffect, Suspense } from 'react'
import { motion } from 'motion/react'
import { FcGoogle } from 'react-icons/fc'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { X } from 'lucide-react'

function LoginContent() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const searchParams = useSearchParams()
  const supabase = createClient()

  useEffect(() => {
    const urlError = searchParams.get('error')
    if (urlError) setError(urlError)
    const urlMsg = searchParams.get('message')
    if (urlMsg) setMessage(urlMsg)
  }, [searchParams])

  const handleGoogleLogin = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const next = searchParams.get('next') ?? '/profile'
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
        },
      })
      if (error) throw error
    } catch (err: any) {
      setError(err.message || 'An error occurred during Google login')
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent -z-10" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-lg"
      >
        <div className="bg-background border border-border/40 rounded-[2.5rem] shadow-2xl p-8 md:p-12 relative overflow-hidden">
          <Link
            href="/"
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-secondary/20 transition-colors text-muted-foreground hover:text-foreground z-10"
          >
            <X className="size-6" />
          </Link>

          <div className="text-center mb-10">
            <Link href="/" className="inline-block text-2xl font-black tracking-tighter mb-4">
              SOLO RISK
            </Link>
            <h1 className="text-3xl font-black tracking-tighter uppercase mb-2">Welcome Back</h1>
            <p className="text-muted-foreground font-medium">Elevate your digital presence.</p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-[10px] font-black uppercase tracking-widest text-center"
            >
              {error}
            </motion.div>
          )}

          {message && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest text-center"
            >
              {message}
            </motion.div>
          )}

          <Button
            onClick={handleGoogleLogin}
            variant="outline"
            className="w-full h-14 rounded-xl border-border/40 font-bold gap-3 flex items-center justify-center hover:bg-secondary/10 transition-all active:scale-[0.98] focus:ring-2 focus:ring-primary/20"
            disabled={isLoading}
          >
            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                className="size-4 border-b-2 border-foreground rounded-full"
              />
            ) : (
              <>
                <FcGoogle className="size-5" />
                <span className="text-sm">Continue with Google</span>
              </>
            )}
          </Button>

          <p className="mt-10 text-center text-xs font-medium text-muted-foreground">
            By continuing, you agree to Solo Risk&apos;s{' '}
            <Link href="#" className="text-foreground hover:underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="#" className="text-foreground hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </motion.div>
    </main>
  )
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="size-8 border-b-2 border-primary rounded-full animate-spin" />
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  )
}
```

### 3b. Update auth callback

Replace `apps/web/app/auth/callback/route.ts`:

```typescript
import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase/service'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/profile'

  if (code) {
    const supabase = await createClient()
    const { data, error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error && data.user) {
      // Use service client to bypass RLS for role assignment
      const service = createServiceClient()
      const adminEmails = (process.env.ADMIN_EMAILS ?? '')
        .split(',')
        .map((e) => e.trim())
        .filter(Boolean)

      if (adminEmails.includes(data.user.email ?? '')) {
        await service
          .from('profiles')
          .update({ role: 'admin' })
          .eq('id', data.user.id)
      }

      const forwardedHost = request.headers.get('x-forwarded-host')
      if (process.env.NODE_ENV === 'development') {
        return NextResponse.redirect(`${origin}${next}`)
      } else if (forwardedHost) {
        return NextResponse.redirect(`https://${forwardedHost}${next}`)
      }
      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  return NextResponse.redirect(`${origin}/login?error=Could not authenticate user`)
}
```

### 3c. Delete password reset page

Delete the file `apps/web/app/auth/reset-password/page.tsx`.

### 3d. Fix logout to clear all local state

In `apps/web/lib/auth-provider.tsx`, replace the `signOut` function:

```typescript
const signOut = async () => {
  try {
    await supabase.auth.signOut()
    ;['cart', 'wishlist', 'recentlyViewed', 'productReviews', 'cookie-consent'].forEach(
      (key) => localStorage.removeItem(key)
    )
    setUser(null)
    setProfile(null)
    router.push('/')
    router.refresh()
  } catch (error) {
    console.error('Error during signOut:', error)
  }
}
```

### 3e. Update profile settings tab — replace password section

In `apps/web/app/profile/page.tsx`, in the `activeTab === "settings"` block,
replace the "Password Management" div with:

```tsx
<div className="p-6 rounded-2xl bg-secondary/10 border border-border/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
  <div className="flex items-center gap-4">
    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center">
      <Shield className="size-6 text-primary" />
    </div>
    <div>
      <p className="font-bold">Authentication</p>
      <p className="text-xs text-muted-foreground">
        Your account is secured via Google OAuth.
      </p>
    </div>
  </div>
  
    href="https://myaccount.google.com/security"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Button
      variant="outline"
      className="rounded-xl font-black uppercase tracking-widest text-[10px] px-6"
    >
      Manage Google Account
    </Button>
  </a>
</div>
```

---

## TASK 4 — Cloudflare R2 Client

Install: `pnpm add @aws-sdk/client-s3 @aws-sdk/s3-request-presigner --filter web`

Create `apps/web/lib/r2.ts`:

```typescript
import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
} from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'

const r2Client = new S3Client({
  region: 'auto',
  endpoint: `https://${process.env.CLOUDFLARE_R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY!,
  },
})

const BUCKET = process.env.CLOUDFLARE_R2_BUCKET_NAME!

export const ALLOWED_TYPES = {
  template: [
    'application/zip',
    'application/x-zip-compressed',
    'application/octet-stream',
  ],
  cover: ['image/webp', 'image/jpeg', 'image/png'],
}

export const MAX_SIZE_BYTES = {
  template: 100 * 1024 * 1024, // 100 MB
  cover: 5 * 1024 * 1024,       // 5 MB
}

export function validateUpload(
  type: 'template' | 'cover',
  contentType: string,
  size: number
): { valid: boolean; error?: string } {
  if (!ALLOWED_TYPES[type].includes(contentType)) {
    return {
      valid: false,
      error: `Invalid file type for ${type}. Allowed: ${ALLOWED_TYPES[type].join(', ')}`,
    }
  }
  if (size > MAX_SIZE_BYTES[type]) {
    return {
      valid: false,
      error: `File too large. Max ${MAX_SIZE_BYTES[type] / 1024 / 1024}MB for ${type}.`,
    }
  }
  return { valid: true }
}

export async function getUploadUrl(
  key: string,
  contentType: string,
  expiresIn = 300
): Promise<string> {
  return getSignedUrl(
    r2Client,
    new PutObjectCommand({ Bucket: BUCKET, Key: key, ContentType: contentType }),
    { expiresIn }
  )
}

export async function getDownloadUrl(
  key: string,
  expiresIn = 60
): Promise<string> {
  return getSignedUrl(
    r2Client,
    new GetObjectCommand({ Bucket: BUCKET, Key: key }),
    { expiresIn }
  )
}

export async function deleteObject(key: string): Promise<void> {
  await r2Client.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key }))
}
```

---

## TASK 5 — Rate Limiting

Install: `pnpm add @upstash/ratelimit @upstash/redis --filter web`

Create `apps/web/lib/rate-limit.ts`:

```typescript
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
})

// 10 downloads per user per hour
export const downloadLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, '1 h'),
  prefix: 'rl:download',
})

// 5 order creation attempts per user per 10 minutes
export const orderLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, '10 m'),
  prefix: 'rl:order',
})

// 20 file uploads per admin per hour
export const uploadLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(20, '1 h'),
  prefix: 'rl:upload',
})
```

---

## TASK 6 — Environment Validation

Create `apps/web/lib/env.ts`:

```typescript
const REQUIRED_ENV_VARS = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
  'NEXT_PUBLIC_RAZORPAY_KEY_ID',
  'RAZORPAY_KEY_ID',
  'RAZORPAY_KEY_SECRET',
  'RAZORPAY_WEBHOOK_SECRET',
  'CLOUDFLARE_R2_ACCOUNT_ID',
  'CLOUDFLARE_R2_ACCESS_KEY_ID',
  'CLOUDFLARE_R2_SECRET_ACCESS_KEY',
  'CLOUDFLARE_R2_BUCKET_NAME',
  'RESEND_API_KEY',
  'RESEND_FROM_EMAIL',
  'RESEND_FROM_NAME',
  'UPSTASH_REDIS_REST_URL',
  'UPSTASH_REDIS_REST_TOKEN',
  'CRON_SECRET',
  'ADMIN_EMAILS',
  'NEXT_PUBLIC_APP_URL',
] as const

if (typeof window === 'undefined') {
  const missing = REQUIRED_ENV_VARS.filter((key) => !process.env[key])
  if (missing.length > 0) {
    throw new Error(
      `[SoloRisk] Missing required environment variables:\n  ${missing.join('\n  ')}`
    )
  }
}

export {}
```

Add this import to the TOP of `apps/web/app/layout.tsx` (before all other imports):

```typescript
import '@/lib/env'
```

---

## TASK 7 — Security Headers + Razorpay Script

Replace the entire contents of `apps/web/next.config.ts`:

```typescript
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  typescript: { ignoreBuildErrors: false },
  eslint: { ignoreDuringBuilds: true },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
      { protocol: 'https', hostname: 'api.dicebear.com' },
      { protocol: 'https', hostname: 'cvvwgxioeubakkilbkhp.supabase.co' },
    ],
  },
  output: 'standalone',
  transpilePackages: ['motion'],
  turbopack: {},
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ]
  },
  webpack: (config, { dev }) => {
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = { ignored: /.*/ }
    }
    return config
  },
}

export default nextConfig
```

### 7b. Add Razorpay global type

In `apps/web/types/global.d.ts`, replace with:

```typescript
declare module '*.css'

interface RazorpayOptions {
  key: string
  amount: number
  currency: string
  name: string
  description?: string
  order_id: string
  handler: (response: {
    razorpay_order_id: string
    razorpay_payment_id: string
    razorpay_signature: string
  }) => void
  prefill?: {
    name?: string
    email?: string
  }
  theme?: { color?: string }
  modal?: { ondismiss?: () => void }
}

interface RazorpayInstance {
  open(): void
  on(event: string, callback: () => void): void
}

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance
  }
}
```

### 7c. Load Razorpay script in layout

In `apps/web/app/layout.tsx`, add a `<Script>` tag inside the `<body>`. Add the
import `import Script from 'next/script'` at the top, then inside the body:

```tsx
<Script
  src="https://checkout.razorpay.com/v1/checkout.js"
  strategy="lazyOnload"
/>
```

Place it as the last child inside `<body>`, after `<CookieConsent />`.

---

## TASK 8 — Replace MOCK_PRODUCTS with Supabase

### 8a. Update data.ts — remove MOCK_PRODUCTS, keep CATEGORIES

Replace `apps/web/lib/data.ts` with:

```typescript
export const CATEGORIES = [
  {
    name: 'Website',
    description: 'Full-stack and frontend templates for modern web apps.',
    subcategories: ['All', 'Frontend Only', 'Backend Only'],
  },
  {
    name: 'Mobile Apps',
    description: 'Cross-platform mobile kits for iOS and Android.',
  },
  {
    name: 'Extensions',
    description: 'Browser add-ons and productivity tools.',
  },
  {
    name: 'AI Agents',
    description: 'Smart automation and natural language bots.',
  },
]

// Product type used throughout the app
export interface Product {
  id: string
  title: string
  description: string
  price: number
  category: string
  subcategory?: string | null
  tags: string[]
  features: string[]
  r2_key: string
  cover_r2_key?: string | null
  status: 'active' | 'inactive'
  is_new: boolean
  is_sale: boolean
  discount: number
  popularity: number
  created_at: string
}
```

### 8b. Update product listing page

Replace `apps/web/app/product/page.tsx`:

```tsx
import React, { Suspense } from 'react'
import { createClient } from '@/lib/supabase/server'
import { ProductFilterSidebar } from '@/components/product-filter-sidebar'
import { ProductSearchSort } from '@/components/product-search-sort'
import { ProductList } from '@/components/product-list'
import { RecentlyViewedList } from '@/components/recently-viewed-list'
import { SkeletonCard } from '@/components/skeleton-card'

const ITEMS_PER_PAGE = 6

export default async function ProductPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const selectedCategory = (params.category as string) || 'All'
  const selectedSubcategory = (params.subcategory as string) || 'All'
  const sortBy = (params.sort as string) || 'newest'
  const searchQuery = (params.q as string) || ''
  const currentPage = parseInt((params.page as string) || '1')

  const supabase = await createClient()
  let query = supabase
    .from('products')
    .select('*')
    .eq('status', 'active')

  if (selectedCategory !== 'All') {
    query = query.eq('category', selectedCategory)
  }
  if (
    selectedCategory === 'Website' &&
    selectedSubcategory !== 'All'
  ) {
    query = query.eq('subcategory', selectedSubcategory)
  }
  if (searchQuery) {
    query = query.or(
      `title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`
    )
  }

  if (sortBy === 'price_asc') query = query.order('price', { ascending: true })
  else if (sortBy === 'price_desc') query = query.order('price', { ascending: false })
  else if (sortBy === 'popularity') query = query.order('popularity', { ascending: false })
  else query = query.order('created_at', { ascending: false })

  const { data: allProducts } = await query
  const products = allProducts ?? []

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedProducts = products.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  return (
    <main className="relative w-full min-h-screen bg-background flex flex-col pt-24 px-4 sm:px-6 lg:px-8 pb-20 selection:bg-foreground selection:text-background overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        <Suspense fallback={<div className="h-20 w-full bg-secondary/10 animate-pulse rounded-full mb-12" />}>
          <ProductSearchSort />
        </Suspense>
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
          <Suspense fallback={<div className="w-64 h-[500px] bg-secondary/5 animate-pulse rounded-[2rem]" />}>
            <ProductFilterSidebar />
          </Suspense>
          <Suspense
            fallback={
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
              </div>
            }
          >
            <ProductList
              products={paginatedProducts}
              currentPage={currentPage}
              totalPages={totalPages}
            />
          </Suspense>
        </div>
        <RecentlyViewedList />
      </div>
    </main>
  )
}
```

### 8c. Update product detail page

Replace `apps/web/app/product/[id]/page.tsx`:

```tsx
import React from 'react'
import { notFound } from 'next/navigation'
import { FiArrowLeft, FiShield, FiTag, FiCpu, FiLayers } from 'react-icons/fi'
import Link from 'next/link'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { CATEGORIES } from '@/lib/data'
import { ProductActions } from '@/components/product-actions'
import { ReviewSection } from '@/components/review-section'
import { RecentlyViewedTracker } from '@/components/recently-viewed-tracker'
import { createClient } from '@/lib/supabase/server'
import Image from 'next/image'

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .eq('status', 'active')
    .single()

  if (!product) notFound()

  const { data: relatedProducts } = await supabase
    .from('products')
    .select('*')
    .eq('status', 'active')
    .eq('category', product.category)
    .neq('id', product.id)
    .limit(3)

  const finalRelated = relatedProducts ?? []

  const coverUrl = product.cover_r2_key
    ? `/api/cover?key=${encodeURIComponent(product.cover_r2_key)}`
    : null

  return (
    <main className="min-h-screen bg-background pt-32 pb-20 px-6">
      <RecentlyViewedTracker productId={product.id} />
      <div className="container mx-auto max-w-7xl">
        <div className="mb-12">
          <Link
            href="/product"
            className="group flex items-center gap-2 text-muted-foreground hover:text-foreground font-bold text-xs uppercase tracking-widest transition-colors"
          >
            <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            Back to Collection
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-32">
          {/* Visual Showcase */}
          <div className="relative">
            <div className="aspect-square bg-secondary/20 rounded-[3rem] border border-border/40 flex items-center justify-center relative overflow-hidden group">
              {coverUrl ? (
                <Image
                  src={coverUrl}
                  alt={product.title}
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <span className="text-[12rem] font-black text-foreground/5 select-none transition-transform duration-700 group-hover:scale-110">
                  SR
                </span>
              )}
              {product.is_sale && (
                <div className="absolute top-10 left-10 -rotate-12 group-hover:rotate-0 transition-transform z-10">
                  <span className="px-6 py-2 bg-red-500 text-white font-black text-sm uppercase tracking-widest rounded-xl shadow-2xl">
                    Special Offer
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {product.tags?.map((tag: string, tIdx: number) => (
                <span
                  key={`product-tag-${tag}-${tIdx}`}
                  className="px-4 py-2 rounded-xl bg-secondary text-foreground text-[10px] font-black uppercase tracking-widest border border-border/40 flex items-center gap-2"
                >
                  <FiCpu className="size-3 text-primary" /> {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div>
              <div className="flex items-center gap-4 mb-6 flex-wrap">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest border border-primary/20 cursor-help">
                        {product.category}
                      </span>
                    </TooltipTrigger>
                    <TooltipContent className="bg-foreground text-background font-bold text-[10px] uppercase tracking-widest p-3">
                      <p>{CATEGORIES.find((c) => c.name === product.category)?.description}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
                {product.is_new && (
                  <span className="px-4 py-1.5 rounded-full bg-blue-500 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20">
                    New Arrival
                  </span>
                )}
                {product.is_sale && (
                  <span className="px-4 py-1.5 rounded-full bg-red-500 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-500/20">
                    Sale -{product.discount}%
                  </span>
                )}
                {product.popularity > 110 && (
                  <span className="px-4 py-1.5 rounded-full bg-amber-500 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-amber-500/20">
                    Popular Choice
                  </span>
                )}
                <span className="text-muted-foreground font-medium text-sm flex items-center gap-1">
                  <FiTag className="size-3" /> Digital License
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-none uppercase">
                {product.title}
              </h1>

              <div className="flex items-baseline gap-4 mb-10 border-b border-border/40 pb-10">
                <span className="text-6xl font-black tracking-tighter text-foreground">
                  ${product.price}
                </span>
                <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">
                  USD One-Time Payment
                </span>
              </div>
            </div>

            <div className="space-y-12">
              <div className="space-y-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  Overview
                </h3>
                <p className="text-xl text-muted-foreground leading-relaxed font-medium">
                  {product.description}
                </p>
              </div>
              <div className="space-y-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  Premium Features
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.features?.map((feature: string, fIdx: number) => (
                    <div
                      key={`feat-${feature}-${fIdx}`}
                      className="flex items-center gap-3 p-4 rounded-2xl bg-secondary/40 border border-border/20 group hover:border-primary/40 transition-colors"
                    >
                      <div className="size-8 rounded-xl bg-background flex items-center justify-center text-primary border border-border/40 group-hover:bg-primary group-hover:text-background transition-colors">
                        <FiLayers className="size-4" />
                      </div>
                      <span className="font-bold text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <ProductActions product={product} />
            </div>
          </div>
        </div>

        <ReviewSection productId={product.id} />

        {/* Related Products */}
        <section className="border-t border-border/40 pt-20">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-black tracking-tighter uppercase mb-2">
                Related Assets
              </h2>
              <p className="text-muted-foreground font-medium">
                Complement your project with these hand-picked assets.
              </p>
            </div>
            <Link
              href="/product"
              className="hidden sm:flex items-center gap-2 font-bold text-xs uppercase tracking-widest hover:text-primary transition-colors"
            >
              Explore All <FiLayers className="size-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {finalRelated.map((p: any) => (
              <Link
                key={`related-product-${p.id}`}
                href={`/product/${p.id}`}
                className="group p-8 border border-border/40 rounded-[2.5rem] bg-secondary/5 hover:bg-background transition-all hover:shadow-xl hover:border-primary/20"
              >
                <div className="aspect-[4/3] bg-card rounded-2xl flex items-center justify-center text-foreground/5 font-black text-4xl mb-6 group-hover:text-primary/5 transition-colors">
                  SR
                </div>
                <div className="flex justify-between items-start gap-4 mb-4">
                  <h4 className="font-bold text-lg tracking-tight group-hover:text-primary transition-colors">
                    {p.title}
                  </h4>
                  <span className="font-black text-xl">${p.price}</span>
                </div>
                <p className="text-muted-foreground text-xs font-medium line-clamp-2">
                  {p.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
```

### 8d. Update home page

Replace `apps/web/app/page.tsx`:

```tsx
import React from 'react'
import { FiArrowRight, FiStar, FiClock } from 'react-icons/fi'
import Link from 'next/link'
import { HomeHero } from '@/components/home-hero'
import { ProductCard } from '@/components/product-card'
import { FeatureGrid } from '@/components/feature-grid'
import { createClient } from '@/lib/supabase/server'

export default async function Home() {
  const supabase = await createClient()

  const { data: topSellers } = await supabase
    .from('products')
    .select('*')
    .eq('status', 'active')
    .order('popularity', { ascending: false })
    .limit(3)

  const { data: recentlyAdded } = await supabase
    .from('products')
    .select('*')
    .eq('status', 'active')
    .order('created_at', { ascending: false })
    .limit(3)

  return (
    <main className="relative w-full flex flex-col pt-16 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent -z-10 pointer-events-none" />
      <HomeHero />
      <section className="py-32 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-32">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <div className="flex items-center gap-3 text-primary mb-4">
                  <FiStar className="size-6" />
                  <span className="text-xs font-black uppercase tracking-[0.3em]">Market Favorites</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">
                  Top <span className="text-muted-foreground">Sellers.</span>
                </h2>
              </div>
              <Link
                href="/product?sort=popularity"
                className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors"
              >
                View All <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {(topSellers ?? []).map((product, idx) => (
                <ProductCard key={`top-${product.id}`} product={product} delay={idx * 0.1} />
              ))}
            </div>
          </div>

          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <div className="flex items-center gap-3 text-primary mb-4">
                  <FiClock className="size-6" />
                  <span className="text-xs font-black uppercase tracking-[0.3em]">Just Landed</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">
                  Newly <span className="text-muted-foreground">Added.</span>
                </h2>
              </div>
              <Link
                href="/product?sort=newest"
                className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors"
              >
                View All <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {(recentlyAdded ?? []).map((product, idx) => (
                <ProductCard key={`recent-${product.id}`} product={product} delay={idx * 0.1} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <FeatureGrid />
    </main>
  )
}
```

### 8e. Update ProductActions to accept full product object

Replace `apps/web/components/product-actions.tsx`:

```tsx
'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { FiShoppingCart, FiCreditCard, FiHeart, FiShield } from 'react-icons/fi'
import { Button } from '@/components/ui/button'
import { useWishlist } from '@/lib/wishlist-context'
import { useCart } from '@/lib/cart-context'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import type { Product } from '@/lib/data'

interface ProductActionsProps {
  product: Product
}

export function ProductActions({ product }: ProductActionsProps) {
  const { toggleWishlist, isInWishlist } = useWishlist()
  const { addItem } = useCart()
  const router = useRouter()
  const [isFlying, setIsFlying] = useState(false)

  const handleAddToCart = () => {
    addItem(product)
    setIsFlying(true)
    setTimeout(() => setIsFlying(false), 1000)
  }

  const handleBuyNow = () => {
    addItem(product)
    router.push('/cart')
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row gap-4 pt-8">
        <Button
          onClick={handleAddToCart}
          className="relative h-16 flex-1 rounded-2xl text-lg font-black uppercase tracking-tight bg-foreground text-background hover:scale-[1.02] transition-all overflow-hidden"
        >
          <AnimatePresence>
            {isFlying && (
              <motion.div
                initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                animate={{ x: 300, y: -500, scale: 0.1, opacity: 0 }}
                transition={{ duration: 0.8, ease: 'easeIn' }}
                className="absolute inset-0 bg-primary flex items-center justify-center z-10"
              >
                <FiShoppingCart className="size-8" />
              </motion.div>
            )}
          </AnimatePresence>
          <FiShoppingCart className="mr-2" /> Add to Cart
        </Button>
        <Button
          onClick={handleBuyNow}
          className="h-16 flex-1 rounded-2xl text-lg font-black uppercase tracking-tight bg-primary text-primary-foreground hover:scale-[1.02] transition-all"
        >
          <FiCreditCard className="mr-2" /> Buy Now
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={() => toggleWishlist(product.id)}
          className={cn(
            'h-16 w-16 rounded-2xl transition-all border-border/40 shrink-0',
            isInWishlist(product.id)
              ? 'text-red-500 bg-red-500/5 border-red-500/20'
              : 'hover:bg-secondary'
          )}
        >
          <FiHeart className={cn('size-6', isInWishlist(product.id) && 'fill-current')} />
        </Button>
      </div>
      <div className="flex items-center gap-3 text-muted-foreground/60 justify-center sm:justify-start">
        <FiShield className="size-4" />
        <span className="text-[10px] font-bold uppercase tracking-widest">
          Enterprise Grade Security & Support Included
        </span>
      </div>
    </div>
  )
}
```

### 8f. Update cart context (UUID IDs + localStorage migration)

Replace `apps/web/lib/cart-context.tsx`:

```tsx
'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import type { Product } from '@/lib/data'

export interface CartItem {
  id: string        // UUID from Supabase
  title: string
  category: string
  price: number
  quantity: number
}

interface CartContextType {
  items: CartItem[]
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, delta: number) => void
  clearCart: () => void
  totalItems: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    let validatedItems: CartItem[] = []
    const saved = localStorage.getItem('cart')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        // Migration: clear old number-ID carts
        if (parsed.length > 0 && typeof parsed[0].id === 'number') {
          localStorage.removeItem('cart')
          validatedItems = []
        } else {
          // Deduplicate by id
          const seen = new Set<string>()
          validatedItems = parsed.filter((item: any) => {
            if (!item.id || typeof item.id !== 'string') return false
            if (seen.has(item.id)) return false
            seen.add(item.id)
            return true
          })
        }
      } catch (e) {
        console.error('Failed to parse cart', e)
      }
    }
    requestAnimationFrame(() => {
      if (validatedItems.length > 0) setItems(validatedItems)
      setIsLoaded(true)
    })
  }, [])

  useEffect(() => {
    if (isLoaded) localStorage.setItem('cart', JSON.stringify(items))
  }, [items, isLoaded])

  const addItem = useCallback((product: Product, quantity: number = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          category: product.category,
          price: product.price,
          quantity,
        },
      ]
    })
  }, [])

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== productId))
  }, [])

  const updateQuantity = useCallback((productId: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    )
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0)

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) throw new Error('useCart must be used within a CartProvider')
  return context
}
```

### 8g. Update wishlist context (UUID IDs + migration)

Replace `apps/web/lib/wishlist-context.tsx`:

```tsx
'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'

interface WishlistContextType {
  wishlist: string[]
  toggleWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([])

  useEffect(() => {
    const saved = localStorage.getItem('wishlist')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        // Migration: clear old number-ID wishlists
        if (parsed.length > 0 && typeof parsed[0] === 'number') {
          localStorage.removeItem('wishlist')
          setWishlist([])
          return
        }
        const uniqueIds = Array.from(new Set(parsed)).filter(
          (id): id is string => typeof id === 'string'
        )
        requestAnimationFrame(() => setWishlist(uniqueIds))
      } catch (e) {
        console.error('Failed to parse wishlist', e)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    )
  }, [])

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  )

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (context === undefined)
    throw new Error('useWishlist must be used within a WishlistProvider')
  return context
}
```

### 8h. Update store context (recently-viewed UUIDs + migration)

Replace `apps/web/lib/store-context.tsx`:

```tsx
'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'

export interface Review {
  productId: string
  userName: string
  userAvatar?: string
  rating: number
  comment: string
  date: string
}

interface StoreContextType {
  recentlyViewed: string[]
  addToRecentlyViewed: (productId: string) => void
  reviews: Review[]
  addReview: (review: Review) => void
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([])
  const [reviews, setReviews] = useState<Review[]>([])

  useEffect(() => {
    const savedViewed = localStorage.getItem('recentlyViewed')
    const savedReviews = localStorage.getItem('productReviews')

    if (savedViewed) {
      try {
        const parsed = JSON.parse(savedViewed)
        // Migration: clear old number-ID recently viewed
        if (parsed.length > 0 && typeof parsed[0] === 'number') {
          localStorage.removeItem('recentlyViewed')
        } else {
          requestAnimationFrame(() => setRecentlyViewed(parsed))
        }
      } catch (e) {
        console.error(e)
      }
    }
    if (savedReviews) {
      try {
        const parsed = JSON.parse(savedReviews)
        requestAnimationFrame(() => setReviews(parsed))
      } catch (e) {
        console.error(e)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed))
  }, [recentlyViewed])

  useEffect(() => {
    localStorage.setItem('productReviews', JSON.stringify(reviews))
  }, [reviews])

  const addToRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((id) => id !== productId)
      return [productId, ...filtered].slice(0, 5)
    })
  }, [])

  const addReview = useCallback((review: Review) => {
    setReviews((prev) => [review, ...prev])
  }, [])

  return (
    <StoreContext.Provider
      value={{ recentlyViewed, addToRecentlyViewed, reviews, addReview }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (context === undefined)
    throw new Error('useStore must be used within a StoreProvider')
  return context
}
```

---

## TASK 9 — File Upload API

Create `apps/web/app/api/upload/route.ts`:

```typescript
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
```

---

## TASK 10 — Admin Product CRUD API

Create `apps/web/app/api/products/route.ts`:

```typescript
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
```

---

## TASK 11 — Razorpay Order Creation

Install: `pnpm add razorpay --filter web`

Create `apps/web/app/api/create-order/route.ts`:

```typescript
import { NextResponse } from 'next/server'
import Razorpay from 'razorpay'
import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase/service'
import { orderLimiter } from '@/lib/rate-limit'
import { createHash } from 'crypto'

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
})

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Rate limit per user
  const { success } = await orderLimiter.limit(user.id)
  if (!success) {
    return NextResponse.json({ error: 'Too many order attempts. Please wait.' }, { status: 429 })
  }

  const body = await request.json()
  const items: { productId: string; quantity: number }[] = body.items

  if (!Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: 'Cart is empty' }, { status: 400 })
  }

  const service = createServiceClient()

  // Fetch product prices from DB — NEVER trust client prices
  const productIds = items.map((i) => i.productId)
  const { data: products, error: productError } = await service
    .from('products')
    .select('id, price, title, status')
    .in('id', productIds)

  if (productError || !products?.length) {
    return NextResponse.json({ error: 'Products not found' }, { status: 404 })
  }

  const unavailable = products.filter((p) => p.status !== 'active')
  if (unavailable.length > 0) {
    return NextResponse.json(
      { error: `Some products are unavailable: ${unavailable.map((p) => p.title).join(', ')}` },
      { status: 400 }
    )
  }

  const priceMap = new Map(products.map((p) => [p.id, Number(p.price)]))
  let subtotal = 0
  const orderItemsData: {
    product_id: string
    product_name: string
    price: number
    quantity: number
  }[] = []

  for (const item of items) {
    const price = priceMap.get(item.productId)
    if (!price) continue
    const qty = Math.max(1, item.quantity ?? 1)
    subtotal += price * qty
    const product = products.find((p) => p.id === item.productId)
    if (product) {
      orderItemsData.push({
        product_id: product.id,
        product_name: product.title,
        price,
        quantity: qty,
      })
    }
  }

  const PLATFORM_FEE = 5
  const total = subtotal + PLATFORM_FEE
  const amountPaise = Math.round(total * 100)

  // Idempotency key based on user + cart contents
  const cartHash = createHash('sha256')
    .update(JSON.stringify(items.sort((a, b) => a.productId.localeCompare(b.productId))))
    .digest('hex')
    .slice(0, 16)
  const idempotencyKey = `${user.id}:${cartHash}`

  // Check for existing pending order with same key
  const { data: existingOrder } = await service
    .from('orders')
    .select('*')
    .eq('idempotency_key', idempotencyKey)
    .eq('status', 'pending')
    .maybeSingle()

  if (existingOrder) {
    return NextResponse.json({
      orderId: existingOrder.id,
      razorpayOrderId: existingOrder.razorpay_order_id,
      amount: amountPaise,
      currency: 'INR',
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    })
  }

  // Create Razorpay order
  const razorpayOrder = await razorpay.orders.create({
    amount: amountPaise,
    currency: 'INR',
    receipt: idempotencyKey.slice(0, 40),
  })

  // Create order in DB
  const { data: order, error: orderError } = await service
    .from('orders')
    .insert({
      user_id: user.id,
      amount: total,
      status: 'pending',
      razorpay_order_id: razorpayOrder.id,
      idempotency_key: idempotencyKey,
    })
    .select()
    .single()

  if (orderError || !order) {
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }

  // Insert order items
  await service.from('order_items').insert(
    orderItemsData.map((item) => ({ ...item, order_id: order.id }))
  )

  return NextResponse.json({
    orderId: order.id,
    razorpayOrderId: razorpayOrder.id,
    amount: amountPaise,
    currency: 'INR',
    keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
  })
}
```

---

## TASK 12 — Payment Verification API

Create `apps/web/app/api/verify-payment/route.ts`:

```typescript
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
    items: orderItems ?? [],
    total: order.amount,
  }).catch((err) => console.error('Email send error:', err))

  return NextResponse.json({ success: true })
}
```

---

## TASK 13 — Cart Page Checkout Integration

Replace the `handleCheckout` function in `apps/web/app/cart/page.tsx`:

```tsx
const handleCheckout = async () => {
  setIsCheckingOut(true)
  try {
    const res = await fetch('/api/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: items.map((i) => ({ productId: i.id, quantity: i.quantity })),
      }),
    })

    if (!res.ok) {
      const err = await res.json()
      alert(err.error || 'Failed to create order')
      setIsCheckingOut(false)
      return
    }

    const { orderId, razorpayOrderId, amount, currency, keyId } = await res.json()

    const rzp = new window.Razorpay({
      key: keyId,
      amount,
      currency,
      name: 'Solo Risk',
      description: 'Digital Assets Purchase',
      order_id: razorpayOrderId,
      handler: async (response) => {
        const verifyRes = await fetch('/api/verify-payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderId,
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
          }),
        })
        if (verifyRes.ok) {
          router.push(`/order/confirmation?orderId=${orderId}`)
        } else {
          alert('Payment verification failed. Contact support.')
        }
      },
      prefill: {},
      theme: { color: '#000000' },
      modal: {
        ondismiss: () => setIsCheckingOut(false),
      },
    })
    rzp.open()
  } catch (err) {
    console.error(err)
    setIsCheckingOut(false)
  }
}
```

---

## TASK 14 — Razorpay Webhook

Create `apps/web/app/api/webhooks/razorpay/route.ts`:

```typescript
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
```

---

## TASK 15 — Purchase Confirmation Email

Install: `pnpm add resend --filter web`

Create `apps/web/lib/email.ts`:

```typescript
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY!)

interface OrderItem {
  product_name: string
  price: number
  quantity: number
}

interface PurchaseConfirmationParams {
  to: string
  orderId: string
  items: OrderItem[]
  total: number
}

export async function sendPurchaseConfirmation({
  to,
  orderId,
  items,
  total,
}: PurchaseConfirmationParams): Promise<void> {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL!
  const fromEmail = process.env.RESEND_FROM_EMAIL!
  const fromName = process.env.RESEND_FROM_NAME!

  const itemRows = items
    .map(
      (item) => `
      <tr>
        <td style="padding:8px 12px;border-bottom:1px solid #f0f0f0;">
          ${item.product_name}${item.quantity > 1 ? ` x${item.quantity}` : ''}
        </td>
        <td style="padding:8px 12px;border-bottom:1px solid #f0f0f0;text-align:right;">
          $${(item.price * item.quantity).toFixed(2)}
        </td>
      </tr>`
    )
    .join('')

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Order Confirmation</title>
</head>
<body style="margin:0;padding:0;background-color:#f9f9f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9f9f9;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.06);">
          <!-- Header -->
          <tr>
            <td style="background:#000000;padding:32px 40px;">
              <h1 style="margin:0;color:#ffffff;font-size:24px;font-weight:900;letter-spacing:-0.5px;">SOLO RISK</h1>
              <p style="margin:8px 0 0;color:rgba(255,255,255,0.6);font-size:13px;text-transform:uppercase;letter-spacing:2px;">Order Confirmation</p>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <h2 style="margin:0 0 8px;font-size:22px;font-weight:800;color:#000;">Payment Successful</h2>
              <p style="margin:0 0 32px;color:#666;font-size:15px;line-height:1.6;">
                Thank you for your purchase. Your digital assets are ready to download from your profile dashboard.
              </p>

              <p style="margin:0 0 8px;font-size:11px;font-weight:700;color:#999;text-transform:uppercase;letter-spacing:1.5px;">Order ID</p>
              <p style="margin:0 0 24px;font-size:13px;font-weight:600;color:#333;font-family:monospace;">${orderId}</p>

              <!-- Items table -->
              <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #f0f0f0;border-radius:8px;overflow:hidden;margin-bottom:24px;">
                <thead>
                  <tr style="background:#f9f9f9;">
                    <th style="padding:10px 12px;text-align:left;font-size:11px;font-weight:700;color:#999;text-transform:uppercase;letter-spacing:1px;">Product</th>
                    <th style="padding:10px 12px;text-align:right;font-size:11px;font-weight:700;color:#999;text-transform:uppercase;letter-spacing:1px;">Price</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemRows}
                </tbody>
                <tfoot>
                  <tr style="background:#f9f9f9;">
                    <td style="padding:12px;font-weight:800;font-size:14px;">Total</td>
                    <td style="padding:12px;font-weight:900;font-size:16px;text-align:right;">$${total.toFixed(2)}</td>
                  </tr>
                </tfoot>
              </table>

              <a href="${appUrl}/profile"
                 style="display:inline-block;background:#000;color:#fff;text-decoration:none;padding:14px 28px;border-radius:10px;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:1px;">
                Go to Downloads
              </a>

              <p style="margin:32px 0 0;font-size:13px;color:#999;line-height:1.6;">
                If you have any issues, reply to this email or contact us at
                <a href="mailto:solorisk.business@gmail.com" style="color:#000;">solorisk.business@gmail.com</a>
              </p>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background:#f9f9f9;padding:24px 40px;text-align:center;">
              <p style="margin:0;font-size:11px;color:#bbb;">
                © ${new Date().getFullYear()} Solo Risk. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

  await resend.emails.send({
    from: `${fromName} <${fromEmail}>`,
    to,
    subject: `Order Confirmed — Solo Risk #${orderId.slice(0, 8).toUpperCase()}`,
    html,
  })
}
```

---

## TASK 16 — Download API

Create `apps/web/app/api/download/route.ts`:

```typescript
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
```

---

## TASK 17 — Product Cover Image API

Create `apps/web/app/api/cover/route.ts`:

```typescript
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
```

---

## TASK 18 — Order Confirmation Page (Real Data)

Replace `apps/web/app/order/confirmation/page.tsx`:

```tsx
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import OrderConfirmationClient from './order-confirmation-client'

export default async function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>
}) {
  const { orderId } = await searchParams

  if (!orderId) redirect('/product')

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: order } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .eq('id', orderId)
    .eq('user_id', user.id)
    .single()

  if (!order || order.status !== 'completed') redirect('/product')

  return <OrderConfirmationClient order={order} />
}
```

Create `apps/web/app/order/confirmation/order-confirmation-client.tsx`:

```tsx
'use client'

import React from 'react'
import { motion } from 'motion/react'
import { FiCheckCircle, FiPackage, FiTruck, FiCalendar, FiArrowRight, FiDownload } from 'react-icons/fi'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { formatDate, formatCurrency } from '@/lib/utils'

export default function OrderConfirmationClient({ order }: { order: any }) {
  return (
    <main className="min-h-screen bg-background pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="relative inline-block mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="size-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto"
            >
              <FiCheckCircle className="size-12 text-primary" />
            </motion.div>
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full -z-10" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4">
            Payment <span className="text-primary">Successful.</span>
          </h1>
          <p className="text-muted-foreground font-medium text-lg max-w-xl mx-auto leading-relaxed">
            Your order has been confirmed. Download your assets from your profile.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-8 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-secondary/5 border border-border/40 rounded-[2.5rem] p-8 md:p-10"
            >
              <h2 className="text-xl font-black uppercase tracking-tight mb-8 flex items-center gap-3">
                <FiPackage className="text-primary" /> Order Summary
              </h2>
              <div className="space-y-6">
                {order.order_items.map((item: any) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div className="flex gap-4">
                      <div className="size-12 bg-background border border-border/40 rounded-xl flex items-center justify-center font-black text-xs text-muted-foreground">
                        SR
                      </div>
                      <div>
                        <p className="font-bold">{item.product_name}</p>
                        {item.quantity > 1 && (
                          <p className="text-xs text-muted-foreground uppercase tracking-widest">
                            Qty: {item.quantity}
                          </p>
                        )}
                      </div>
                    </div>
                    <p className="font-black">{formatCurrency(item.price * item.quantity)}</p>
                  </div>
                ))}
                <Separator className="bg-border/40 my-6" />
                <div className="space-y-4">
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatCurrency(order.amount - 5)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-muted-foreground">Platform Fee</span>
                    <span>{formatCurrency(5)}</span>
                  </div>
                  <div className="flex justify-between text-xl font-black pt-4">
                    <span>Total Amount</span>
                    <span className="text-primary">{formatCurrency(order.amount)}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-secondary/20 rounded-[2rem] p-8 flex flex-col sm:flex-row justify-between items-center gap-6"
            >
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-2xl bg-foreground text-background flex items-center justify-center">
                  <FiDownload className="size-6" />
                </div>
                <div>
                  <h3 className="font-black uppercase text-xs tracking-widest mb-1">
                    Download Assets
                  </h3>
                  <p className="text-sm text-muted-foreground font-medium">
                    Access your files in your profile dashboard.
                  </p>
                </div>
              </div>
              <Link href="/profile">
                <Button
                  variant="outline"
                  className="rounded-xl font-bold uppercase tracking-tight py-6 px-8 border-foreground hover:bg-foreground hover:text-background transition-all"
                >
                  Go to Downloads
                </Button>
              </Link>
            </motion.div>
          </div>

          <div className="md:col-span-4 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-foreground text-background rounded-[2.5rem] p-8"
            >
              <div className="space-y-8">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-background/50 mb-2">
                    Order ID
                  </p>
                  <p className="font-black tracking-tight text-sm font-mono">
                    {order.id.slice(0, 8).toUpperCase()}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-background/50 mb-2">
                    Order Date
                  </p>
                  <p className="font-black tracking-tight">{formatDate(order.created_at)}</p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-background/50 mb-2 flex items-center gap-1">
                    <FiCalendar className="size-3" /> Delivery
                  </p>
                  <p className="font-black tracking-tight text-primary">Instant via email</p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-background/50 mb-2 flex items-center gap-1">
                    <FiTruck className="size-3" /> Method
                  </p>
                  <p className="font-black tracking-tight uppercase">Digital Transfer</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-16 text-center"
        >
          <Link
            href="/product"
            className="inline-flex items-center gap-3 text-sm font-black uppercase tracking-widest hover:text-primary transition-colors group"
          >
            <FiArrowRight className="rotate-180 group-hover:-translate-x-2 transition-transform" />
            Back to Marketplace
          </Link>
        </motion.div>
      </div>
    </main>
  )
}
```

---

## TASK 19 — Profile Downloads Tab

In `apps/web/app/profile/page.tsx`, replace the `activeTab === "downloads"` block:

```tsx
{activeTab === "downloads" && (
  <DownloadsTab userId={user.id} />
)}
```

Create the `DownloadsTab` component inline in the same file above the
`ProfilePage` function, or extract it. Here it is as an inline component:

```tsx
function DownloadsTab({ userId }: { userId: string }) {
  const [purchases, setPurchases] = React.useState<any[]>([])
  const [loading, setLoading] = React.useState(true)
  const [downloading, setDownloading] = React.useState<string | null>(null)

  React.useEffect(() => {
    async function fetchPurchases() {
      const supabase = createClient()
      const { data } = await supabase
        .from('user_purchases')
        .select('*, products(id, title, category)')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
      setPurchases(data ?? [])
      setLoading(false)
    }
    fetchPurchases()
  }, [userId])

  const handleDownload = async (productId: string) => {
    setDownloading(productId)
    try {
      const res = await fetch(`/api/download?productId=${productId}`)
      if (res.redirected) {
        window.location.href = res.url
      } else if (!res.ok) {
        const err = await res.json()
        alert(err.error || 'Download failed')
      }
    } catch {
      alert('Download failed')
    } finally {
      setDownloading(null)
    }
  }

  if (loading) {
    return (
      <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
        <h3 className="text-xl font-black uppercase tracking-tighter mb-8">Your Downloads</h3>
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="h-20 bg-secondary/20 rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
      <h3 className="text-xl font-black uppercase tracking-tighter mb-8">Your Downloads</h3>
      {purchases.length === 0 ? (
        <div className="text-center py-16 opacity-50 border border-dashed border-border/60 rounded-3xl">
          <Download className="size-12 mx-auto mb-4 opacity-20" />
          <p className="text-lg font-black uppercase tracking-tighter mb-1">No Downloads Yet</p>
          <p className="text-sm">Purchased digital items will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {purchases.map((purchase) => {
            const exhausted = purchase.download_count >= purchase.max_downloads
            return (
              <div
                key={purchase.id}
                className="flex items-center justify-between p-5 rounded-2xl border border-border/40 bg-secondary/5"
              >
                <div>
                  <p className="font-bold">{purchase.products?.title}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">
                    {purchase.products?.category}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-1">
                    Downloads: {purchase.download_count} / {purchase.max_downloads}
                  </p>
                </div>
                <Button
                  onClick={() => handleDownload(purchase.products.id)}
                  disabled={exhausted || downloading === purchase.products.id}
                  variant={exhausted ? 'outline' : 'default'}
                  className="rounded-xl font-bold uppercase tracking-tighter text-[10px] px-4 h-10"
                >
                  {exhausted
                    ? 'Limit Reached'
                    : downloading === purchase.products.id
                    ? 'Downloading...'
                    : 'Download'}
                </Button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
```

Make sure `Download` is imported from `lucide-react` at the top of the file
(it already is in the existing profile page).

---

## TASK 20 — Admin Panel Real Data

### 20a. Admin Overview Page

Replace `apps/web/app/admin/page.tsx`:

```tsx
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
```

Create `apps/web/app/admin/admin-overview-client.tsx`:

```tsx
'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { DollarSign, ShoppingBag, Users, ShoppingCart, Activity, ArrowUpRight } from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'
import Link from 'next/link'

interface Props {
  stats: {
    totalRevenue: number
    totalOrders: number
    totalProducts: number
    totalUsers: number
  }
  recentOrders: any[]
}

export default function AdminOverviewClient({ stats, recentOrders }: Props) {
  const STATS = [
    { label: 'Total Revenue', value: formatCurrency(stats.totalRevenue), icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { label: 'Total Orders', value: stats.totalOrders.toString(), icon: ShoppingCart, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Active Products', value: stats.totalProducts.toString(), icon: ShoppingBag, color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
    { label: 'Total Users', value: stats.totalUsers.toString(), icon: Users, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  ]

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.3em] mb-2">
          <Activity className="size-4" />
          <span>Dashboard</span>
        </div>
        <h1 className="text-3xl font-black tracking-tighter uppercase">Overview</h1>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.07 }}
            className="bg-card border border-border/60 rounded-2xl p-5"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`size-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`size-5 ${stat.color}`} />
              </div>
            </div>
            <div className="text-2xl font-black tracking-tight mb-1">{stat.value}</div>
            <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="bg-card border border-border/60 rounded-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/40">
          <h2 className="text-sm font-black uppercase tracking-widest">Recent Orders</h2>
          <Link href="/admin/orders" className="flex items-center gap-1 text-xs font-bold text-primary hover:underline">
            View All <ArrowUpRight className="size-3" />
          </Link>
        </div>
        {recentOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center px-6">
            <ShoppingCart className="size-6 text-muted-foreground mb-4" />
            <p className="text-sm font-bold text-muted-foreground">No orders yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/40 bg-secondary/20">
                  {['Order', 'Customer', 'Items', 'Amount', 'Status', 'Date'].map((h) => (
                    <th key={h} className="text-left px-6 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-border/20 hover:bg-secondary/10 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs">{order.id.slice(0, 8).toUpperCase()}</td>
                    <td className="px-6 py-4 font-medium">{order.profiles?.full_name || order.profiles?.email || '—'}</td>
                    <td className="px-6 py-4 text-muted-foreground">{order.order_items?.length ?? 0}</td>
                    <td className="px-6 py-4 font-black">{formatCurrency(order.amount)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                        order.status === 'completed' ? 'bg-emerald-500/10 text-emerald-600'
                        : order.status === 'failed' ? 'bg-red-500/10 text-red-600'
                        : 'bg-orange-500/10 text-orange-600'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground text-xs">{formatDate(order.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>
    </div>
  )
}
```

### 20b. Admin Products Page with Full CRUD

Replace `apps/web/app/admin/products/page.tsx`:

```tsx
'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ShoppingBag, Plus, Search, ArrowLeft, Pencil, Trash2 } from 'lucide-react'
import { ProductFormDialog } from '@/components/admin/ProductFormDialog'
import { formatCurrency } from '@/lib/utils'
import { useRouter } from 'next/navigation'

export default function ProductsPage() {
  const [search, setSearch] = useState('')
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editProduct, setEditProduct] = useState<any | null>(null)
  const router = useRouter()

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    const res = await fetch('/api/products')
    if (res.ok) {
      const data = await res.json()
      setProducts(data)
    }
    setLoading(false)
  }, [])

  useEffect(() => { fetchProducts() }, [fetchProducts])

  const handleDeactivate = async (id: string) => {
    if (!confirm('Deactivate this product? It will be hidden from the store.')) return
    await fetch(`/api/products?id=${id}`, { method: 'DELETE' })
    fetchProducts()
  }

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <ProductFormDialog
        open={dialogOpen}
        onOpenChange={(open) => { setDialogOpen(open); if (!open) setEditProduct(null) }}
        existingProduct={editProduct}
        onSuccess={fetchProducts}
      />

      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider mb-4 border-b border-border/40 pb-4">
          <Link href="/admin" className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="size-3.5" /> Back to Dashboard
          </Link>
          <span className="text-muted-foreground/30 hidden sm:inline">|</span>
          <div className="flex items-center gap-1.5 text-primary">
            <ShoppingBag className="size-3.5" /> Catalogue
          </div>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tighter uppercase">Products</h1>
            <p className="text-muted-foreground font-medium text-sm mt-1">
              {products.length} products in your catalogue
            </p>
          </div>
          <button
            onClick={() => { setEditProduct(null); setDialogOpen(true) }}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:bg-primary/90 transition-all hover:scale-105 active:scale-100"
          >
            <Plus className="size-4" /> Add Product
          </button>
        </div>
      </motion.div>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full pl-11 pr-4 py-3 bg-card border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card border border-border/60 rounded-2xl overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/40 bg-secondary/20">
                {['Product', 'Category', 'Price', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="text-left px-6 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center text-muted-foreground">
                    Loading...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <div className="flex flex-col items-center justify-center py-20 text-center px-6">
                      <ShoppingBag className="size-6 text-muted-foreground mb-4" />
                      <p className="text-sm font-bold text-muted-foreground">No products yet</p>
                      <p className="text-xs text-muted-foreground/60 mt-1">
                        Click &quot;Add Product&quot; to add your first product.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((product) => (
                  <tr key={product.id} className="border-b border-border/20 hover:bg-secondary/10 transition-colors">
                    <td className="px-6 py-4 font-bold">{product.title}</td>
                    <td className="px-6 py-4 text-muted-foreground">{product.category}</td>
                    <td className="px-6 py-4 font-black">{formatCurrency(product.price)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                        product.status === 'active' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-red-500/10 text-red-600'
                      }`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => { setEditProduct(product); setDialogOpen(true) }}
                          className="p-2 rounded-lg hover:bg-secondary/50 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button
                          onClick={() => handleDeactivate(product.id)}
                          className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
```

### 20c. ProductFormDialog (Create + Edit, with `watch` fix)

Create `apps/web/components/admin/ProductFormDialog.tsx`:

```tsx
'use client'

import React, { useState, useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

const productFormSchema = z.object({
  title: z.string().min(3, 'Min 3 chars').max(100),
  description: z.string().min(10, 'Min 10 chars').max(2000),
  price: z.number({ invalid_type_error: 'Enter a number' }).positive().max(9999),
  category: z.enum(['Website', 'Mobile Apps', 'Extensions', 'AI Agents']),
  subcategory: z.string().optional(),
  tags: z.string(),
  features: z.string(),
  is_new: z.boolean().default(false),
  is_sale: z.boolean().default(false),
  discount: z.number().min(0).max(90).default(0),
})

type FormValues = z.infer<typeof productFormSchema>

interface ProductFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  existingProduct?: any | null   // null = create mode, object = edit mode
  onSuccess?: () => void
}

export function ProductFormDialog({
  open,
  onOpenChange,
  existingProduct,
  onSuccess,
}: ProductFormDialogProps) {
  const isEditMode = Boolean(existingProduct)

  const [uploading, setUploading] = useState(false)
  const [templateKey, setTemplateKey] = useState('')
  const [coverKey, setCoverKey] = useState('')
  const [formError, setFormError] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      title: '',
      description: '',
      price: 0,
      category: 'Website',
      subcategory: '',
      tags: '',
      features: '',
      is_new: false,
      is_sale: false,
      discount: 0,
    },
  })

  // Correctly use useWatch from react-hook-form — no missing import
  const isSale = useWatch({ control, name: 'is_sale' })

  // Populate form when editing
  useEffect(() => {
    if (existingProduct) {
      reset({
        title: existingProduct.title ?? '',
        description: existingProduct.description ?? '',
        price: existingProduct.price ?? 0,
        category: existingProduct.category ?? 'Website',
        subcategory: existingProduct.subcategory ?? '',
        tags: (existingProduct.tags ?? []).join(', '),
        features: (existingProduct.features ?? []).join('\n'),
        is_new: existingProduct.is_new ?? false,
        is_sale: existingProduct.is_sale ?? false,
        discount: existingProduct.discount ?? 0,
      })
      setTemplateKey(existingProduct.r2_key ?? '')
      setCoverKey(existingProduct.cover_r2_key ?? '')
    } else {
      reset({
        title: '', description: '', price: 0, category: 'Website',
        subcategory: '', tags: '', features: '',
        is_new: false, is_sale: false, discount: 0,
      })
      setTemplateKey('')
      setCoverKey('')
    }
    setFormError('')
  }, [existingProduct, reset, open])

  const uploadFile = async (file: File, type: 'template' | 'cover'): Promise<string> => {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contentType: file.type, size: file.size, uploadType: type }),
    })
    if (!res.ok) {
      const err = await res.json()
      throw new Error(err.error || 'Failed to get upload URL')
    }
    const { uploadUrl, key } = await res.json()
    const uploadRes = await fetch(uploadUrl, {
      method: 'PUT',
      body: file,
      headers: { 'Content-Type': file.type },
    })
    if (!uploadRes.ok) throw new Error('Failed to upload file to R2')
    return key
  }

  const handleTemplateUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setFormError('')
    try {
      const key = await uploadFile(file, 'template')
      setTemplateKey(key)
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Template upload failed')
    } finally {
      setUploading(false)
    }
  }

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setFormError('')
    try {
      const key = await uploadFile(file, 'cover')
      setCoverKey(key)
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Cover upload failed')
    } finally {
      setUploading(false)
    }
  }

  const onSubmit = async (data: FormValues) => {
    setFormError('')
    if (!templateKey) {
      setFormError('Template ZIP file is required')
      return
    }

    const payload = {
      ...(isEditMode ? { id: existingProduct.id } : {}),
      title: data.title,
      description: data.description,
      price: data.price,
      category: data.category,
      subcategory: data.subcategory || null,
      tags: data.tags.split(',').map((t) => t.trim()).filter(Boolean),
      features: data.features.split('\n').map((f) => f.trim()).filter(Boolean),
      r2_key: templateKey,
      cover_r2_key: coverKey || null,
      is_new: data.is_new,
      is_sale: data.is_sale,
      discount: data.discount,
      status: 'active',
    }

    try {
      const res = await fetch('/api/products', {
        method: isEditMode ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error?.message ?? err.error ?? 'Failed to save product')
      }
      onOpenChange(false)
      onSuccess?.()
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unknown error')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2rem]">
        <DialogHeader>
          <DialogTitle className="font-black uppercase tracking-tighter">
            {isEditMode ? 'Edit Product' : 'Add New Product'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-2">
          {formError && (
            <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm">
              {formError}
            </div>
          )}

          <div className="space-y-1.5">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              Title *
            </Label>
            <Input {...register('title')} placeholder="Aura Dashboard" />
            {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              Description *
            </Label>
            <Textarea rows={4} {...register('description')} placeholder="A sleek admin dashboard..." />
            {errors.description && <p className="text-xs text-destructive">{errors.description.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                Price (USD) *
              </Label>
              <Input type="number" step="0.01" min="0" {...register('price', { valueAsNumber: true })} />
              {errors.price && <p className="text-xs text-destructive">{errors.price.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                Category *
              </Label>
              <select
                {...register('category')}
                className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm font-medium"
              >
                <option value="Website">Website</option>
                <option value="Mobile Apps">Mobile Apps</option>
                <option value="Extensions">Extensions</option>
                <option value="AI Agents">AI Agents</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              Subcategory
            </Label>
            <Input {...register('subcategory')} placeholder="Frontend Only" />
          </div>

          <div className="space-y-1.5">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              Tags (comma separated)
            </Label>
            <Input {...register('tags')} placeholder="React, Tailwind, Next.js" />
          </div>

          <div className="space-y-1.5">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              Features (one per line)
            </Label>
            <Textarea
              rows={4}
              {...register('features')}
              placeholder={"Responsive design\nDark mode\nFramer Motion animations"}
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              Template ZIP file {!isEditMode && '*'}
            </Label>
            <input
              type="file"
              accept=".zip,application/zip,application/x-zip-compressed"
              onChange={handleTemplateUpload}
              disabled={uploading}
              className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-secondary/50 file:text-foreground hover:file:bg-secondary/80 cursor-pointer"
            />
            {templateKey && (
              <p className="text-xs text-emerald-600 font-bold">✓ Template uploaded</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              Cover image (optional)
            </Label>
            <input
              type="file"
              accept="image/webp,image/jpeg,image/png"
              onChange={handleCoverUpload}
              disabled={uploading}
              className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-secondary/50 file:text-foreground hover:file:bg-secondary/80 cursor-pointer"
            />
            {coverKey && (
              <p className="text-xs text-emerald-600 font-bold">✓ Cover uploaded</p>
            )}
          </div>

          <div className="flex gap-6 pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                {...register('is_new')}
                className="rounded border-border"
              />
              <span className="text-sm font-bold">Mark as New</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                {...register('is_sale')}
                className="rounded border-border"
              />
              <span className="text-sm font-bold">On Sale</span>
            </label>
          </div>

          {/* Conditionally rendered discount field — uses useWatch, not watch() */}
          {isSale && (
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                Discount (%)
              </Label>
              <Input
                type="number"
                step="1"
                min="0"
                max="90"
                {...register('discount', { valueAsNumber: true })}
              />
              {errors.discount && (
                <p className="text-xs text-destructive">{errors.discount.message}</p>
              )}
            </div>
          )}

          <DialogFooter className="pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="rounded-xl font-bold"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || uploading}
              className="rounded-xl font-black uppercase tracking-tight"
            >
              {isSubmitting
                ? isEditMode ? 'Saving...' : 'Creating...'
                : isEditMode ? 'Save Changes' : 'Create Product'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
```

---

## TASK 21 — Wishlist Add to Cart Fix

In `apps/web/app/wishlist/page.tsx`, import `useCart` and update the
"Add to Cart" button. At the top add:

```tsx
import { useCart } from '@/lib/cart-context'
import { MOCK_PRODUCTS } from '@/lib/data'  // REMOVE this line
```

Replace the component logic:

```tsx
export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useWishlist()
  const { addItem } = useCart()
  const [products, setProducts] = React.useState<any[]>([])

  React.useEffect(() => {
    if (wishlist.length === 0) { setProducts([]); return }
    const supabase = createClient()
    supabase
      .from('products')
      .select('*')
      .in('id', wishlist)
      .eq('status', 'active')
      .then(({ data }) => setProducts(data ?? []))
  }, [wishlist])

  const wishlistItems = products
```

Then update the "Add to Cart" button in the JSX:

```tsx
<Button
  className="h-12 px-6 rounded-2xl font-bold uppercase text-xs"
  onClick={(e) => { e.stopPropagation(); addItem(product) }}
>
  <FiShoppingCart className="mr-2" /> Add to Cart
</Button>
```

Add `import { createClient } from '@/lib/supabase/client'` and
`import React from 'react'` at the top.

---

## TASK 22 — Stale Order Cleanup Cron

Create `apps/web/app/api/cron/cleanup-orders/route.ts`:

```typescript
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
```

Create `vercel.json` in the **monorepo root** (same level as `package.json`):

```json
{
  "crons": [
    {
      "path": "/api/cron/cleanup-orders",
      "schedule": "*/30 * * * *"
    }
  ]
}
```

---

## TASK 23 — Health Check

Create `apps/web/app/api/health/route.ts`:

```typescript
import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'

export async function GET() {
  const checks: Record<string, 'ok' | 'error'> = {}

  try {
    const service = createServiceClient()
    await service.from('profiles').select('id').limit(1)
    checks.database = 'ok'
  } catch {
    checks.database = 'error'
  }

  const allOk = Object.values(checks).every((v) => v === 'ok')

  return NextResponse.json(
    {
      status: allOk ? 'ok' : 'degraded',
      checks,
      timestamp: new Date().toISOString(),
    },
    { status: allOk ? 200 : 503 }
  )
}
```

---

## ENVIRONMENT VARIABLES

Create `.env.local` in `apps/web/`:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# Admin emails — comma separated, exact match
ADMIN_EMAILS=you@gmail.com,other@gmail.com

# App URL — used in emails and cron
NEXT_PUBLIC_APP_URL=https://yourdomain.com

# Razorpay
# NEXT_PUBLIC_ key is used in the browser Razorpay modal
# RAZORPAY_KEY_ID is the same value but server-side only (double entry is intentional)
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxx
RAZORPAY_KEY_ID=rzp_test_xxxx
RAZORPAY_KEY_SECRET=xxxx
RAZORPAY_WEBHOOK_SECRET=xxxx

# Cloudflare R2
CLOUDFLARE_R2_ACCOUNT_ID=xxxx
CLOUDFLARE_R2_ACCESS_KEY_ID=xxxx
CLOUDFLARE_R2_SECRET_ACCESS_KEY=xxxx
CLOUDFLARE_R2_BUCKET_NAME=solorisk-assets

# Resend email
RESEND_API_KEY=re_xxxx
RESEND_FROM_EMAIL=orders@yourdomain.com
RESEND_FROM_NAME=Solo Risk

# Upstash Redis
UPSTASH_REDIS_REST_URL=https://xxxx.upstash.io
UPSTASH_REDIS_REST_TOKEN=xxxx

# Cron security token — generate with: openssl rand -hex 32
CRON_SECRET=xxxx
```

---

## EXECUTION RULES

1. Implement tasks in the exact order listed.
2. After each task, verify the project compiles: `pnpm build:web`.
3. Do not change any UI styling, colors, fonts, or layout.
4. Never import `createServiceClient` in any client component or page.
5. All API routes that write data must call `requireAdmin()` first.
6. Test payment flow with Razorpay test keys before switching to live keys.
7. Register the webhook URL in Razorpay dashboard:
   `https://yourdomain.com/api/webhooks/razorpay`

---

## VERIFICATION CHECKLIST

[ ] `pnpm build:web` passes with zero TypeScript errors
[ ] Missing env var throws a clear startup error
[ ] Google login button redirects through OAuth → /profile
[ ] Admin email login → role becomes 'admin' → /admin link appears
[ ] Admin can create product with ZIP + cover → appears on /product page
[ ] Admin can edit product title/price → change reflected immediately
[ ] Admin can deactivate product → disappears from store
[ ] User can add product to cart (UUID IDs, not numbers)
[ ] Old number-ID localStorage cart is cleared on first load
[ ] Checkout opens Razorpay modal (test mode)
[ ] Payment success → /order/confirmation?orderId=xxx shows real order data
[ ] Confirmation email arrives with correct items and total
[ ] Profile Downloads tab shows purchased items with download counts
[ ] Download button fetches signed R2 URL and triggers file download
[ ] Download limit (5) shows "Limit Reached" and disables button
[ ] Webhook endpoint returns 400 for invalid signature
[ ] Health check at /api/health returns { status: "ok" }
[ ] Cron endpoint returns 401 without correct CRON_SECRET header
[ ] Logout clears cart, wishlist, and recentlyViewed from localStorage
```
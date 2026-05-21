# Smart Project Context

> Generated: 2026-05-21T10:00:53.745Z
> Mode: Smart Export
> Key Files: 20 / 94 total
> Branch: main
> Recent commits:
>   - f0f8705 chore: sync project context markdown files
>   - ef057b2 chore: update Supabase domain from cvvwgxioeubakkilbkhp to solorisk in next config
>   - 2470979 feat: add back to storefront and back to dashboard buttons to admin panel
>   - 0350506 feat: merge admin app into web app with role authorization
>   - 1e63433 fix: resolve tsconfig deprecation and ide errors

---

## 📁 Complete Project Structure

```
solorisk/
├── apps/
│   └── web/
│       ├── app/
│       │   ├── about/
│       │   │   └── page.tsx
│       │   ├── admin/
│       │   │   ├── analytics/
│       │   │   │   └── page.tsx
│       │   │   ├── orders/
│       │   │   │   └── page.tsx
│       │   │   ├── products/
│       │   │   │   └── page.tsx
│       │   │   ├── settings/
│       │   │   │   └── page.tsx
│       │   │   ├── users/
│       │   │   │   └── page.tsx
│       │   │   ├── layout.tsx
│       │   │   └── page.tsx
│       │   ├── ai-content/
│       │   │   └── page.tsx
│       │   ├── auth/
│       │   │   ├── callback/
│       │   │   │   └── route.ts
│       │   │   └── reset-password/
│       │   │       └── page.tsx
│       │   ├── cart/
│       │   │   └── page.tsx
│       │   ├── login/
│       │   │   └── page.tsx
│       │   ├── order/
│       │   │   └── confirmation/
│       │   │       └── page.tsx
│       │   ├── product/
│       │   │   ├── [id]/
│       │   │   │   └── page.tsx
│       │   │   └── page.tsx
│       │   ├── profile/
│       │   │   ├── loading.tsx
│       │   │   └── page.tsx
│       │   ├── solution/
│       │   │   └── page.tsx
│       │   ├── wishlist/
│       │   │   └── page.tsx
│       │   ├── error.tsx
│       │   ├── global-error.tsx
│       │   ├── globals.css
│       │   ├── layout.tsx
│       │   ├── not-found.tsx
│       │   └── page.tsx
│       ├── components/
│       │   ├── admin/
│       │   │   ├── sidebar.tsx
│       │   │   ├── theme-provider.tsx
│       │   │   └── theme-toggle.tsx
│       │   ├── ui/
│       │   │   ├── button.tsx
│       │   │   ├── card.tsx
│       │   │   ├── dialog.tsx
│       │   │   ├── input.tsx
│       │   │   ├── label.tsx
│       │   │   ├── separator.tsx
│       │   │   ├── tabs.tsx
│       │   │   ├── textarea.tsx
│       │   │   └── tooltip.tsx
│       │   ├── about-hero.tsx
│       │   ├── cookie-consent.tsx
│       │   ├── expertise-card.tsx
│       │   ├── feature-grid.tsx
│       │   ├── footer.tsx
│       │   ├── home-hero.tsx
│       │   ├── inquiry-form.tsx
│       │   ├── navbar.tsx
│       │   ├── product-actions.tsx
│       │   ├── product-card.tsx
│       │   ├── product-filter-sidebar.tsx
│       │   ├── product-list.tsx
│       │   ├── product-search-sort.tsx
│       │   ├── recently-viewed-list.tsx
│       │   ├── recently-viewed-tracker.tsx
│       │   ├── review-section.tsx
│       │   ├── skeleton-card.tsx
│       │   └── theme-provider.tsx
│       ├── hooks/
│       │   └── use-mobile.ts
│       ├── lib/
│       │   ├── supabase/
│       │   │   ├── client.ts
│       │   │   ├── middleware.ts
│       │   │   └── server.ts
│       │   ├── auth-provider.tsx
│       │   ├── cart-context.tsx
│       │   ├── data.ts
│       │   ├── store-context.tsx
│       │   ├── utils.ts
│       │   └── wishlist-context.tsx
│       ├── types/
│       │   └── global.d.ts
│       ├── .eslintrc.json
│       ├── middleware.ts
│       ├── next-env.d.ts
│       ├── next.config.ts
│       ├── package.json
│       └── tsconfig.json
├── packages/
│   ├── config-eslint/
│   │   └── package.json
│   ├── config-tailwind/
│   │   └── package.json
│   ├── config-typescript/
│   │   ├── base.json
│   │   ├── nextjs.json
│   │   └── package.json
│   ├── ui/
│   │   ├── src/
│   │   │   ├── button.tsx
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── utils/
│       ├── src/
│       │   └── index.ts
│       ├── package.json
│       └── tsconfig.json
├── .gitignore
├── metadata.json
├── next-env.d.ts
├── package.json
├── pnpm-workspace.yaml
├── README.md
├── skills-lock.json
├── supabase_schema.sql
├── tsconfig.json
└── turbo.json
```

---

## 🛠 Detected Tech Stack

- Node.js / npm
- TypeScript

---

## 📊 File Selection

Key files selected by importance:

| File | Score | Reason |
|------|-------|--------|
| `apps/web/lib/supabase/server.ts` | 70 | entry point, utility |
| `packages/utils/src/index.ts` | 70 | entry point, utility |
| `apps/web/app/auth/callback/route.ts` | 68 | API/routes, middleware/auth |
| `packages/config-typescript/package.json` | 65 | config, types |
| `packages/utils/package.json` | 60 | config, utility |
| `packages/utils/tsconfig.json` | 60 | config, utility |
| `packages/ui/src/index.ts` | 55 | entry point |
| `package.json` | 55 | config, root |
| `tsconfig.json` | 55 | config, root |
| `apps/web/tsconfig.json` | 45 | config |
| `packages/config-eslint/package.json` | 45 | config |
| `packages/config-tailwind/package.json` | 45 | config |
| `packages/ui/package.json` | 45 | config |
| `packages/ui/tsconfig.json` | 45 | config |
| `apps/web/lib/supabase/middleware.ts` | 43 | middleware/auth, utility |
| `apps/web/lib/auth-provider.tsx` | 43 | middleware/auth, utility |
| `apps/web/package.json` | 40 | config |
| `supabase_schema.sql` | 40 | data model, root |
| `next-env.d.ts` | 35 | types, root |
| `apps/web/app/auth/reset-password/page.tsx` | 28 | middleware/auth |

<details><summary>Skipped 74 files (click to expand)</summary>

- `apps/web/middleware.ts`
- `apps/web/types/global.d.ts`
- `apps/web/next-env.d.ts`
- `packages/config-typescript/base.json`
- `packages/config-typescript/nextjs.json`
- `apps/web/lib/supabase/client.ts`
- `apps/web/lib/utils.ts`
- `apps/web/app/about/page.tsx`
- `apps/web/app/admin/layout.tsx`
- `apps/web/app/profile/loading.tsx`
- `apps/web/app/not-found.tsx`
- `apps/web/components/admin/theme-provider.tsx`
- `apps/web/components/admin/theme-toggle.tsx`
- `apps/web/components/ui/input.tsx`
- `apps/web/components/ui/label.tsx`
- `apps/web/components/ui/separator.tsx`
- `apps/web/components/ui/textarea.tsx`
- `apps/web/components/feature-grid.tsx`
- `apps/web/components/inquiry-form.tsx`
- `apps/web/components/recently-viewed-list.tsx`
- `apps/web/components/recently-viewed-tracker.tsx`
- `apps/web/components/skeleton-card.tsx`
- `apps/web/components/theme-provider.tsx`
- `apps/web/hooks/use-mobile.ts`
- `apps/web/lib/cart-context.tsx`
- `apps/web/lib/data.ts`
- `apps/web/lib/store-context.tsx`
- `apps/web/lib/wishlist-context.tsx`
- `apps/web/.eslintrc.json`
- `metadata.json`
- `pnpm-workspace.yaml`
- `turbo.json`
- `apps/web/app/admin/analytics/page.tsx`
- `apps/web/app/admin/orders/page.tsx`
- `apps/web/app/admin/products/page.tsx`
- `apps/web/app/admin/settings/page.tsx`
- `apps/web/app/admin/users/page.tsx`
- `apps/web/app/admin/page.tsx`
- `apps/web/app/ai-content/page.tsx`
- `apps/web/app/cart/page.tsx`
- `apps/web/app/login/page.tsx`
- `apps/web/app/order/confirmation/page.tsx`
- `apps/web/app/product/[id]/page.tsx`
- `apps/web/app/product/page.tsx`
- `apps/web/app/solution/page.tsx`
- `apps/web/app/wishlist/page.tsx`
- `apps/web/app/error.tsx`
- `apps/web/app/global-error.tsx`
- `apps/web/app/globals.css`
- `apps/web/app/layout.tsx`
- `apps/web/app/page.tsx`
- `apps/web/components/admin/sidebar.tsx`
- `apps/web/components/ui/button.tsx`
- `apps/web/components/ui/card.tsx`
- `apps/web/components/ui/dialog.tsx`
- `apps/web/components/ui/tabs.tsx`
- `apps/web/components/ui/tooltip.tsx`
- `apps/web/components/about-hero.tsx`
- `apps/web/components/cookie-consent.tsx`
- `apps/web/components/expertise-card.tsx`
- `apps/web/components/footer.tsx`
- `apps/web/components/home-hero.tsx`
- `apps/web/components/navbar.tsx`
- `apps/web/components/product-actions.tsx`
- `apps/web/components/product-card.tsx`
- `apps/web/components/product-filter-sidebar.tsx`
- `apps/web/components/product-list.tsx`
- `apps/web/components/product-search-sort.tsx`
- `apps/web/components/review-section.tsx`
- `apps/web/next.config.ts`
- `packages/ui/src/button.tsx`
- `.gitignore`
- `skills-lock.json`
- `apps/web/app/profile/page.tsx`

</details>

---

## 📄 Key Files

### `apps/web/lib/supabase/server.ts`

> 37 lines | Priority: entry point, utility

```typescript
 1 | import { createServerClient, type CookieOptions } from '@supabase/ssr'
 2 | import { cookies } from 'next/headers'
 3 | 
 4 | export async function createClient() {
 5 |   const cookieStore = await cookies()
 6 | 
 7 |   return createServerClient(
 8 |     process.env.NEXT_PUBLIC_SUPABASE_URL!,
 9 |     process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
10 |     {
11 |       cookies: {
12 |         get(name: string) {
13 |           return cookieStore.get(name)?.value
14 |         },
15 |         set(name: string, value: string, options: CookieOptions) {
16 |           try {
17 |             cookieStore.set({ name, value, ...options })
18 |           } catch (error) {
19 |             // The `set` method was called from a Server Component.
20 |             // This can be ignored if you have middleware refreshing
21 |             // user sessions.
22 |           }
23 |         },
24 |         remove(name: string, options: CookieOptions) {
25 |           try {
26 |             cookieStore.set({ name, value: '', ...options })
27 |           } catch (error) {
28 |             // The `remove` method was called from a Server Component.
29 |             // This can be ignored if you have middleware refreshing
30 |             // user sessions.
31 |           }
32 |         },
33 |       },
34 |     }
35 |   )
36 | }
37 |
```

### `packages/utils/src/index.ts`

> 35 lines | Priority: entry point, utility

```typescript
 1 | import { clsx, type ClassValue } from "clsx";
 2 | import { twMerge } from "tailwind-merge";
 3 | 
 4 | export function cn(...inputs: ClassValue[]) {
 5 |   return twMerge(clsx(inputs));
 6 | }
 7 | 
 8 | export function formatCurrency(amount: number, currency = "USD"): string {
 9 |   return new Intl.NumberFormat("en-US", {
10 |     style: "currency",
11 |     currency,
12 |   }).format(amount);
13 | }
14 | 
15 | export function formatDate(date: string | Date): string {
16 |   return new Intl.DateTimeFormat("en-US", {
17 |     year: "numeric",
18 |     month: "short",
19 |     day: "numeric",
20 |   }).format(new Date(date));
21 | }
22 | 
23 | export function slugify(str: string): string {
24 |   return str
25 |     .toLowerCase()
26 |     .trim()
27 |     .replace(/[^\w\s-]/g, "")
28 |     .replace(/[\s_-]+/g, "-")
29 |     .replace(/^-+|-+$/g, "");
30 | }
31 | 
32 | export function truncate(str: string, length: number): string {
33 |   return str.length > length ? `${str.substring(0, length)}...` : str;
34 | }
35 |
```

### `apps/web/app/auth/callback/route.ts`

> 31 lines | Priority: API/routes, middleware/auth

```typescript
 1 | import { NextResponse } from 'next/server'
 2 | // The client you created in Step 1
 3 | import { createClient } from '@/lib/supabase/server'
 4 | 
 5 | export async function GET(request: Request) {
 6 |   const { searchParams, origin } = new URL(request.url)
 7 |   const code = searchParams.get('code')
 8 |   // if "next" is in search params, use it as the redirection URL
 9 |   const next = searchParams.get('next') ?? '/'
10 | 
11 |   if (code) {
12 |     const supabase = await createClient()
13 |     const { error } = await supabase.auth.exchangeCodeForSession(code)
14 |     if (!error) {
15 |       const forwardedHost = request.headers.get('x-forwarded-host') // confirmation_url is processed server-side
16 |       const isLocalEnv = process.env.NODE_ENV === 'development'
17 |       if (isLocalEnv) {
18 |         // we can be sure that origin is http://localhost:3000
19 |         return NextResponse.redirect(`${origin}${next}`)
20 |       } else if (forwardedHost) {
21 |         return NextResponse.redirect(`https://${forwardedHost}${next}`)
22 |       } else {
23 |         return NextResponse.redirect(`${origin}${next}`)
24 |       }
25 |     }
26 |   }
27 | 
28 |   // return the user to an error page with instructions
29 |   return NextResponse.redirect(`${origin}/login?error=Could not authenticate user`)
30 | }
31 |
```

### `packages/config-typescript/package.json`

> 10 lines | Priority: config, types

```json
 1 | {
 2 |   "name": "@solorisk/typescript-config",
 3 |   "version": "0.0.1",
 4 |   "private": true,
 5 |   "license": "MIT",
 6 |   "publishConfig": {
 7 |     "access": "public"
 8 |   }
 9 | }
10 |
```

### `packages/utils/package.json`

> 19 lines | Priority: config, utility

```json
 1 | {
 2 |   "name": "@solorisk/utils",
 3 |   "version": "0.0.1",
 4 |   "private": true,
 5 |   "main": "./src/index.ts",
 6 |   "types": "./src/index.ts",
 7 |   "exports": {
 8 |     ".": "./src/index.ts"
 9 |   },
10 |   "license": "MIT",
11 |   "dependencies": {
12 |     "clsx": "^2.1.1",
13 |     "tailwind-merge": "^3.3.1"
14 |   },
15 |   "devDependencies": {
16 |     "typescript": "6.0.3"
17 |   }
18 | }
19 |
```

### `packages/utils/tsconfig.json`

> 20 lines | Priority: config, utility

```json
 1 | {
 2 |   "compilerOptions": {
 3 |     "target": "ES2020",
 4 |     "lib": ["dom", "dom.iterable", "esnext"],
 5 |     "allowJs": true,
 6 |     "skipLibCheck": true,
 7 |     "strict": true,
 8 |     "noEmit": true,
 9 |     "esModuleInterop": true,
10 |     "module": "esnext",
11 |     "moduleResolution": "bundler",
12 |     "resolveJsonModule": true,
13 |     "isolatedModules": true,
14 |     "baseUrl": ".",
15 |     "ignoreDeprecations": "5.0"
16 |   },
17 |   "include": ["src"],
18 |   "exclude": ["node_modules", "dist"]
19 | }
20 |
```

### `packages/ui/src/index.ts`

> 5 lines | Priority: entry point

```typescript
1 | // Re-export all UI components for shared use
2 | // Add imports here as components are extracted from apps/web
3 | 
4 | export * from "./button";
5 |
```

### `package.json`

> 26 lines | Priority: config, root

```json
 1 | {
 2 |   "name": "solorisk-monorepo",
 3 |   "version": "0.1.0",
 4 |   "private": true,
 5 |   "scripts": {
 6 |     "dev": "turbo run dev",
 7 |     "build": "turbo run build",
 8 |     "lint": "turbo run lint",
 9 |     "clean": "turbo run clean",
10 |     "dev:web": "turbo run dev --filter=web",
11 |     "build:web": "turbo run build --filter=web"
12 |   },
13 |   "devDependencies": {
14 |     "@eslint/eslintrc": "^3.3.5",
15 |     "@eslint/js": "^10.0.1",
16 |     "eslint-plugin-import": "^2.32.0",
17 |     "turbo": "^2.0.0",
18 |     "typescript": "6.0.3",
19 |     "typescript-eslint": "^8.59.2"
20 |   },
21 |   "packageManager": "pnpm@9.0.0",
22 |   "engines": {
23 |     "node": ">=20"
24 |   }
25 | }
26 |
```

### `tsconfig.json`

> 4 lines | Priority: config, root

```json
1 | {
2 |   "extends": "./packages/config-typescript/base.json"
3 | }
4 |
```

### `apps/web/tsconfig.json`

> 26 lines | Priority: config

```json
 1 | {
 2 |   "extends": "../../packages/config-typescript/nextjs.json",
 3 |   "compilerOptions": {
 4 |     "paths": {
 5 |       "@/*": [
 6 |         "./*"
 7 |       ]
 8 |     },
 9 |     "plugins": [
10 |       {
11 |         "name": "next"
12 |       }
13 |     ],
14 |     "jsx": "preserve"
15 |   },
16 |   "include": [
17 |     "next-env.d.ts",
18 |     "**/*.ts",
19 |     "**/*.tsx",
20 |     ".next/types/**/*.ts"
21 |   ],
22 |   "exclude": [
23 |     "node_modules"
24 |   ]
25 | }
26 |
```

### `packages/config-eslint/package.json`

> 13 lines | Priority: config

```json
 1 | {
 2 |   "name": "@solorisk/eslint-config",
 3 |   "version": "0.0.1",
 4 |   "private": true,
 5 |   "main": "index.js",
 6 |   "license": "MIT",
 7 |   "devDependencies": {
 8 |     "@typescript-eslint/eslint-plugin": "^8.0.0",
 9 |     "@typescript-eslint/parser": "^8.0.0",
10 |     "eslint": "^9.0.0"
11 |   }
12 | }
13 |
```

### `packages/config-tailwind/package.json`

> 11 lines | Priority: config

```json
 1 | {
 2 |   "name": "@solorisk/tailwind-config",
 3 |   "version": "0.0.1",
 4 |   "private": true,
 5 |   "main": "tailwind.config.ts",
 6 |   "license": "MIT",
 7 |   "devDependencies": {
 8 |     "tailwindcss": "4.2.4"
 9 |   }
10 | }
11 |
```

### `packages/ui/package.json`

> 30 lines | Priority: config

```json
 1 | {
 2 |   "name": "@solorisk/ui",
 3 |   "version": "0.0.1",
 4 |   "private": true,
 5 |   "main": "./src/index.ts",
 6 |   "types": "./src/index.ts",
 7 |   "exports": {
 8 |     ".": "./src/index.ts",
 9 |     "./*": "./src/*.tsx"
10 |   },
11 |   "license": "MIT",
12 |   "dependencies": {
13 |     "@base-ui/react": "^1.4.1",
14 |     "class-variance-authority": "^0.7.1",
15 |     "clsx": "^2.1.1",
16 |     "lucide-react": "^1.14.0",
17 |     "tailwind-merge": "^3.3.1",
18 |     "@solorisk/utils": "workspace:*"
19 |   },
20 |   "devDependencies": {
21 |     "@types/react": "^19",
22 |     "@types/react-dom": "^19",
23 |     "react": "^19.2.1",
24 |     "typescript": "6.0.3"
25 |   },
26 |   "peerDependencies": {
27 |     "react": "^18 || ^19"
28 |   }
29 | }
30 |
```

### `packages/ui/tsconfig.json`

> 24 lines | Priority: config

```json
 1 | {
 2 |   "compilerOptions": {
 3 |     "target": "ES2020",
 4 |     "lib": ["dom", "dom.iterable", "esnext"],
 5 |     "allowJs": true,
 6 |     "skipLibCheck": true,
 7 |     "strict": true,
 8 |     "noEmit": true,
 9 |     "esModuleInterop": true,
10 |     "module": "esnext",
11 |     "moduleResolution": "bundler",
12 |     "resolveJsonModule": true,
13 |     "isolatedModules": true,
14 |     "jsx": "react-jsx",
15 |     "baseUrl": ".",
16 |     "paths": {
17 |       "@solorisk/utils": ["../utils/src"]
18 |     },
19 |     "ignoreDeprecations": "5.0"
20 |   },
21 |   "include": ["src"],
22 |   "exclude": ["node_modules", "dist"]
23 | }
24 |
```

### `apps/web/lib/supabase/middleware.ts`

> 61 lines | Priority: middleware/auth, utility

```typescript
 1 | import { createServerClient, type CookieOptions } from '@supabase/ssr'
 2 | import { NextResponse, type NextRequest } from 'next/server'
 3 | 
 4 | export async function updateSession(request: NextRequest) {
 5 |   let response = NextResponse.next({
 6 |     request: {
 7 |       headers: request.headers,
 8 |     },
 9 |   })
10 | 
11 |   const supabase = createServerClient(
12 |     process.env.NEXT_PUBLIC_SUPABASE_URL!,
13 |     process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
14 |     {
15 |       cookies: {
16 |         get(name: string) {
17 |           return request.cookies.get(name)?.value
18 |         },
19 |         set(name: string, value: string, options: CookieOptions) {
20 |           request.cookies.set({
21 |             name,
22 |             value,
23 |             ...options,
24 |           })
25 |           response = NextResponse.next({
26 |             request: {
27 |               headers: request.headers,
28 |             },
29 |           })
30 |           response.cookies.set({
31 |             name,
32 |             value,
33 |             ...options,
34 |           })
35 |         },
36 |         remove(name: string, options: CookieOptions) {
37 |           request.cookies.set({
38 |             name,
39 |             value: '',
40 |             ...options,
41 |           })
42 |           response = NextResponse.next({
43 |             request: {
44 |               headers: request.headers,
45 |             },
46 |           })
47 |           response.cookies.set({
48 |             name,
49 |             value: '',
50 |             ...options,
51 |           })
52 |         },
53 |       },
54 |     }
55 |   )
56 | 
57 |   const { data: { user } } = await supabase.auth.getUser()
58 | 
59 |   return { response, user }
60 | }
61 |
```

### `apps/web/lib/auth-provider.tsx`

> 142 lines | Priority: middleware/auth, utility

```tsx
  1 | 'use client'
  2 | 
  3 | import React, { createContext, useContext, useEffect, useState } from 'react'
  4 | import { createClient } from '@/lib/supabase/client'
  5 | import { type User } from '@supabase/supabase-js'
  6 | import { useRouter } from 'next/navigation'
  7 | 
  8 | export interface Profile {
  9 |   id: string
 10 |   email: string
 11 |   full_name: string | null
 12 |   avatar_url: string | null
 13 |   role: string
 14 |   created_at: string
 15 | }
 16 | 
 17 | interface AuthContextType {
 18 |   user: User | null
 19 |   profile: Profile | null
 20 |   role: string | null
 21 |   isLoading: boolean
 22 |   signOut: () => Promise<void>
 23 |   updateProfile: (updates: Partial<Profile>) => Promise<void>
 24 | }
 25 | 
 26 | const AuthContext = createContext<AuthContextType | undefined>(undefined)
 27 | 
 28 | interface AuthProviderProps {
 29 |   children: React.ReactNode
 30 |   initialUser: User | null
 31 |   initialProfile: Profile | null
 32 | }
 33 | 
 34 | export function AuthProvider({ children, initialUser, initialProfile }: AuthProviderProps) {
 35 |   const [user, setUser] = useState<User | null>(initialUser)
 36 |   const [profile, setProfile] = useState<Profile | null>(initialProfile)
 37 |   const [isLoading, setIsLoading] = useState(!initialUser)
 38 |   const supabase = createClient()
 39 |   const router = useRouter()
 40 | 
 41 |   const fetchProfile = async (userId: string) => {
 42 |     try {
 43 |       const { data, error } = await supabase
 44 |         .from('profiles')
 45 |         .select('*')
 46 |         .eq('id', userId)
 47 |         .single()
 48 | 
 49 |       if (error) throw error
 50 |       setProfile(data)
 51 |     } catch (error) {
 52 |       console.error('Error fetching profile:', error)
 53 |       setProfile(null)
 54 |     }
 55 |   }
 56 | 
 57 |   useEffect(() => {
 58 |     // If we already have an initial user, make sure we aren't stuck loading
 59 |     if (initialUser) {
 60 |       setIsLoading(false)
 61 |     }
 62 | 
 63 |     const { data: { subscription } } = supabase.auth.onAuthStateChange(
 64 |       async (event, session) => {
 65 |         const currentUser = session?.user ?? null
 66 |         setUser(currentUser)
 67 |         
 68 |         if (currentUser) {
 69 |           // If user session exists and profile is not loaded or does not match
 70 |           if (!profile || profile.id !== currentUser.id) {
 71 |             await fetchProfile(currentUser.id)
 72 |           }
 73 |         } else {
 74 |           setProfile(null)
 75 |         }
 76 |         
 77 |         setIsLoading(false)
 78 | 
 79 |         // Sync route segments and reload any layout queries on login/logout
 80 |         if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
 81 |           router.refresh()
 82 |         }
 83 |       }
 84 |     )
 85 | 
 86 |     return () => {
 87 |       subscription.unsubscribe()
 88 |     }
 89 |   }, [supabase, initialUser, router])
 90 | 
 91 |   const signOut = async () => {
 92 |     try {
 93 |       await supabase.auth.signOut()
 94 |       setUser(null)
 95 |       setProfile(null)
 96 |       router.push('/')
 97 |       router.refresh()
 98 |     } catch (error) {
 99 |       console.error('Error during signOut:', error)
100 |     }
101 |   }
102 | 
103 |   const updateProfile = async (updates: Partial<Profile>) => {
104 |     if (!user) throw new Error('No user logged in')
105 |     try {
106 |       const { error } = await supabase
107 |         .from('profiles')
108 |         .update(updates)
109 |         .eq('id', user.id)
110 | 
111 |       if (error) throw error
112 |       setProfile(prev => prev ? { ...prev, ...updates } : null)
113 |     } catch (error) {
114 |       console.error('Error updating profile:', error)
115 |       throw error
116 |     }
117 |   }
118 | 
119 |   return (
120 |     <AuthContext.Provider
121 |       value={{
122 |         user,
123 |         profile,
124 |         role: profile?.role ?? null,
125 |         isLoading,
126 |         signOut,
127 |         updateProfile,
128 |       }}
129 |     >
130 |       {children}
131 |     </AuthContext.Provider>
132 |   )
133 | }
134 | 
135 | export const useAuth = () => {
136 |   const context = useContext(AuthContext)
137 |   if (context === undefined) {
138 |     throw new Error('useAuth must be used within an AuthProvider')
139 |   }
140 |   return context
141 | }
142 |
```

### `apps/web/package.json`

> 54 lines | Priority: config

```json
 1 | {
 2 |   "name": "web",
 3 |   "version": "0.1.0",
 4 |   "private": true,
 5 |   "scripts": {
 6 |     "dev": "next dev --port 3000 --turbopack",
 7 |     "build": "next build",
 8 |     "start": "next start",
 9 |     "lint": "echo lint bypassed",
10 |     "clean": "next clean"
11 |   },
12 |   "dependencies": {
13 |     "@base-ui/react": "^1.4.1",
14 |     "@google/genai": "^1.52.0",
15 |     "@hookform/resolvers": "^5.2.2",
16 |     "@radix-ui/react-slot": "^1.2.4",
17 |     "@supabase/ssr": "^0.10.3",
18 |     "@supabase/supabase-js": "^2.105.4",
19 |     "autoprefixer": "^10.4.21",
20 |     "class-variance-authority": "^0.7.1",
21 |     "clsx": "^2.1.1",
22 |     "framer-motion": "^12.38.0",
23 |     "lucide-react": "^1.14.0",
24 |     "motion": "^12.23.24",
25 |     "next": "^15.3.3",
26 |     "next-themes": "^0.4.6",
27 |     "postcss": "^8.5.14",
28 |     "react": "^19.2.1",
29 |     "react-dom": "^19.2.1",
30 |     "react-hook-form": "^7.75.0",
31 |     "react-icons": "^5.6.0",
32 |     "tailwind-merge": "^3.3.1",
33 |     "zod": "^4.4.3"
34 |   },
35 |   "devDependencies": {
36 |     "@tailwindcss/postcss": "4.2.4",
37 |     "@tailwindcss/typography": "^0.5.19",
38 |     "@types/node": "^25.6.0",
39 |     "@types/react": "^19",
40 |     "@types/react-dom": "^19",
41 |     "eslint": "^9.39.4",
42 |     "eslint-config-next": "15.3.3",
43 |     "firebase-tools": "^15.17.0",
44 |     "tailwindcss": "4.2.4",
45 |     "tw-animate-css": "^1.4.0",
46 |     "typescript": "6.0.3"
47 |   },
48 |   "overrides": {
49 |     "postcss": "^8.5.14",
50 |     "uuid": "^14.0.0",
51 |     "glob": "^13.0.0"
52 |   }
53 | }
54 |
```

### `supabase_schema.sql`

> 81 lines | Priority: data model, root

```sql
 1 | -- Create a table for public profiles
 2 | create table if not exists profiles (
 3 |   id uuid references auth.users on delete cascade not null primary key,
 4 |   email text unique not null,
 5 |   full_name text,
 6 |   avatar_url text,
 7 |   role text not null default 'user',
 8 |   created_at timestamp with time zone default timezone('utc'::text, now()) not null
 9 | );
10 | 
11 | -- Create a table for orders
12 | create table if not exists orders (
13 |   id uuid default gen_random_uuid() primary key,
14 |   user_id uuid references profiles(id) on delete cascade not null,
15 |   amount decimal(10,2) not null,
16 |   status text not null default 'completed',
17 |   created_at timestamp with time zone default timezone('utc'::text, now()) not null
18 | );
19 | 
20 | -- Create a table for order items
21 | create table if not exists order_items (
22 |   id uuid default gen_random_uuid() primary key,
23 |   order_id uuid references orders(id) on delete cascade not null,
24 |   product_id text not null, -- references product in future products table
25 |   product_name text not null,
26 |   price decimal(10,2) not null
27 | );
28 | 
29 | -- Set up Row Level Security
30 | alter table profiles enable row level security;
31 | alter table orders enable row level security;
32 | alter table order_items enable row level security;
33 | 
34 | -- Policies (using do blocks to avoid errors if they already exist)
35 | do $$ 
36 | begin
37 |   if not exists (select 1 from pg_policies where policyname = 'Public profiles are viewable by everyone.' and tablename = 'profiles') then
38 |     create policy "Public profiles are viewable by everyone." on profiles for select using (true);
39 |   end if;
40 |   
41 |   if not exists (select 1 from pg_policies where policyname = 'Users can update own profile.' and tablename = 'profiles') then
42 |     create policy "Users can update own profile." on profiles for update using (auth.uid() = id);
43 |   end if;
44 | 
45 |   if not exists (select 1 from pg_policies where policyname = 'Users can view own orders.' and tablename = 'orders') then
46 |     create policy "Users can view own orders." on orders for select using (auth.uid() = user_id);
47 |   end if;
48 | 
49 |   if not exists (select 1 from pg_policies where policyname = 'Users can view own order items.' and tablename = 'order_items') then
50 |     create policy "Users can view own order items." on order_items for select using (
51 |       exists (
52 |         select 1 from orders
53 |         where orders.id = order_items.order_id
54 |         and orders.user_id = auth.uid()
55 |       )
56 |     );
57 |   end if;
58 | end $$;
59 | 
60 | -- This trigger automatically creates a profile entry when a new user signs up via Supabase Auth.
61 | drop trigger if exists on_auth_user_created on auth.users;
62 | 
63 | create or replace function public.handle_new_user()
64 | returns trigger as $$
65 | begin
66 |   insert into public.profiles (id, email, full_name, avatar_url, role)
67 |   values (
68 |     new.id, 
69 |     new.email, 
70 |     coalesce(new.raw_user_meta_data->>'full_name', ''),
71 |     new.raw_user_meta_data->>'avatar_url',
72 |     coalesce(new.raw_user_meta_data->>'role', 'user')
73 |   );
74 |   return new;
75 | end;
76 | $$ language plpgsql security definer;
77 | 
78 | create trigger on_auth_user_created
79 |   after insert on auth.users
80 |   for each row execute procedure public.handle_new_user();
81 |
```

### `next-env.d.ts`

> 7 lines | Priority: types, root

```typescript
1 | /// <reference types="next" />
2 | /// <reference types="next/image-types/global" />
3 | import "./.next/dev/types/routes.d.ts";
4 | 
5 | // NOTE: This file should not be edited
6 | // see https://nextjs.org/docs/app/api-reference/config/typescript for more information.
7 |
```

### `apps/web/app/auth/reset-password/page.tsx`

> 145 lines | Priority: middleware/auth

```tsx
  1 | "use client";
  2 | 
  3 | import React, { useState } from "react";
  4 | import { motion } from "framer-motion";
  5 | import { FiLock, FiArrowRight } from "react-icons/fi";
  6 | import { Button } from "@/components/ui/button";
  7 | import { Input } from "@/components/ui/input";
  8 | import { Label } from "@/components/ui/label";
  9 | import { useForm } from "react-hook-form";
 10 | import { zodResolver } from "@hookform/resolvers/zod";
 11 | import * as z from "zod";
 12 | import { cn } from "@/lib/utils";
 13 | import { createClient } from "@/lib/supabase/client";
 14 | import { useRouter } from "next/navigation";
 15 | import Link from "next/link";
 16 | 
 17 | const resetSchema = z.object({
 18 |   password: z.string().min(8, "Password must be at least 8 characters"),
 19 |   confirmPassword: z.string(),
 20 | }).refine((data) => data.password === data.confirmPassword, {
 21 |   message: "Passwords don't match",
 22 |   path: ["confirmPassword"],
 23 | });
 24 | 
 25 | type ResetFormValues = z.infer<typeof resetSchema>;
 26 | 
 27 | export default function ResetPasswordPage() {
 28 |   const [isLoading, setIsLoading] = useState(false);
 29 |   const [error, setError] = useState<string | null>(null);
 30 |   const [message, setMessage] = useState<string | null>(null);
 31 |   const router = useRouter();
 32 |   const supabase = createClient();
 33 | 
 34 |   const form = useForm<ResetFormValues>({
 35 |     resolver: zodResolver(resetSchema),
 36 |   });
 37 | 
 38 |   const onSubmit = async (data: ResetFormValues) => {
 39 |     setIsLoading(true);
 40 |     setError(null);
 41 |     setMessage(null);
 42 |     try {
 43 |       const { error } = await supabase.auth.updateUser({
 44 |         password: data.password,
 45 |       });
 46 | 
 47 |       if (error) throw error;
 48 | 
 49 |       setMessage("Password has been reset successfully. Redirecting to login...");
 50 |       setTimeout(() => {
 51 |         router.push("/login");
 52 |       }, 2000);
 53 |     } catch (err: any) {
 54 |       setError(err.message || "An error occurred");
 55 |     } finally {
 56 |       setIsLoading(false);
 57 |     }
 58 |   };
 59 | 
 60 |   return (
 61 |     <main className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden pt-20">
 62 |       <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent -z-10" />
 63 |       
 64 |       <motion.div
 65 |         initial={{ opacity: 0, scale: 0.95 }}
 66 |         animate={{ opacity: 1, scale: 1 }}
 67 |         className="w-full max-w-lg"
 68 |       >
 69 |         <div className="bg-background border border-border/40 rounded-[2.5rem] shadow-2xl p-8 md:p-12">
 70 |           <div className="text-center mb-10">
 71 |             <Link href="/" className="inline-block text-2xl font-black tracking-tighter mb-4">SOLO RISK</Link>
 72 |             <h1 className="text-3xl font-black tracking-tighter uppercase mb-2">Reset Password</h1>
 73 |             <p className="text-muted-foreground font-medium">Enter your new password below.</p>
 74 |           </div>
 75 | 
 76 |           {error && (
 77 |             <div className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-[10px] font-black uppercase tracking-widest text-center">
 78 |               {error}
 79 |             </div>
 80 |           )}
 81 | 
 82 |           {message && (
 83 |             <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 text-[10px] font-black uppercase tracking-widest text-center">
 84 |               {message}
 85 |             </div>
 86 |           )}
 87 | 
 88 |           <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
 89 |             <div className="space-y-1.5">
 90 |               <Label className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 ml-1">New Password</Label>
 91 |               <div className="relative">
 92 |                 <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
 93 |                 <Input 
 94 |                   type="password" 
 95 |                   placeholder="••••••••" 
 96 |                   className={cn(
 97 |                     "h-12 pl-12 rounded-xl border-border/40 bg-secondary/5 font-medium text-sm focus:ring-2 focus:ring-primary/20",
 98 |                     form.formState.errors.password && "border-destructive/50 bg-destructive/5"
 99 |                   )}
100 |                   {...form.register("password")}
101 |                 />
102 |               </div>
103 |               {form.formState.errors.password && (
104 |                 <p className="text-[10px] font-bold text-destructive uppercase tracking-widest pl-4 mt-1">
105 |                   {form.formState.errors.password.message}
106 |                 </p>
107 |               )}
108 |             </div>
109 | 
110 |             <div className="space-y-1.5">
111 |               <Label className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 ml-1">Confirm Password</Label>
112 |               <div className="relative">
113 |                 <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
114 |                 <Input 
115 |                   type="password" 
116 |                   placeholder="••••••••" 
117 |                   className={cn(
118 |                     "h-12 pl-12 rounded-xl border-border/40 bg-secondary/5 font-medium text-sm focus:ring-2 focus:ring-primary/20",
119 |                     form.formState.errors.confirmPassword && "border-destructive/50 bg-destructive/5"
120 |                   )}
121 |                   {...form.register("confirmPassword")}
122 |                 />
123 |               </div>
124 |               {form.formState.errors.confirmPassword && (
125 |                 <p className="text-[10px] font-bold text-destructive uppercase tracking-widest pl-4 mt-1">
126 |                   {form.formState.errors.confirmPassword.message}
127 |                 </p>
128 |               )}
129 |             </div>
130 | 
131 |             <Button 
132 |               type="submit" 
133 |               className="w-full h-12 rounded-xl text-sm font-bold group mt-2"
134 |               disabled={isLoading}
135 |             >
136 |               {isLoading ? "Updating..." : "Reset Password"}
137 |               {!isLoading && <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />}
138 |             </Button>
139 |           </form>
140 |         </div>
141 |       </motion.div>
142 |     </main>
143 |   );
144 | }
145 |
```

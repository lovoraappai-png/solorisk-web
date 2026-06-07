# Full Project Context

> Generated: 2026-06-07T08:02:57.584Z
> Mode: Full Project
> Files: 112
> Total Lines: 8,584
> Total Size: 325.6 KB
> Directories: 50

---

## 📁 Folder Structure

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
│       │   │   ├── admin-overview-client.tsx
│       │   │   ├── layout.tsx
│       │   │   └── page.tsx
│       │   ├── ai-content/
│       │   │   └── page.tsx
│       │   ├── api/
│       │   │   ├── cover/
│       │   │   │   └── route.ts
│       │   │   ├── create-order/
│       │   │   │   └── route.ts
│       │   │   ├── cron/
│       │   │   │   └── cleanup-orders/
│       │   │   │       └── route.ts
│       │   │   ├── download/
│       │   │   │   └── route.ts
│       │   │   ├── health/
│       │   │   │   └── route.ts
│       │   │   ├── products/
│       │   │   │   └── route.ts
│       │   │   ├── upload/
│       │   │   │   └── route.ts
│       │   │   ├── verify-payment/
│       │   │   │   └── route.ts
│       │   │   └── webhooks/
│       │   │       └── razorpay/
│       │   │           └── route.ts
│       │   ├── auth/
│       │   │   └── callback/
│       │   │       └── route.ts
│       │   ├── cart/
│       │   │   └── page.tsx
│       │   ├── login/
│       │   │   └── page.tsx
│       │   ├── order/
│       │   │   └── confirmation/
│       │   │       ├── order-confirmation-client.tsx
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
│       │   │   ├── ProductFormDialog.tsx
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
│       │   │   ├── admin-guard.ts
│       │   │   ├── client.ts
│       │   │   ├── middleware.ts
│       │   │   ├── server.ts
│       │   │   └── service.ts
│       │   ├── auth-provider.tsx
│       │   ├── cart-context.tsx
│       │   ├── data.ts
│       │   ├── email.ts
│       │   ├── env.ts
│       │   ├── r2.ts
│       │   ├── rate-limit.ts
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
├── turbo.json
└── vercel.json
```

---

## 📦 Project Info

- **Name:** solorisk-monorepo
- **Version:** 0.1.0
- **Dev Dependencies:** @eslint/eslintrc, @eslint/js, eslint-plugin-import, turbo, typescript, typescript-eslint
- **Scripts:**
  - `dev`: `turbo run dev`
  - `build`: `turbo run build`
  - `lint`: `turbo run lint`
  - `clean`: `turbo run clean`
  - `dev:web`: `turbo run dev --filter=web`
  - `build:web`: `turbo run build --filter=web`

---

## 📄 Source Files

### File: `apps/web/app/about/page.tsx`

> 46 lines | 2.3 KB

```tsx
 1 | import React from "react";
 2 | import { FiUsers, FiGlobe, FiStar } from "react-icons/fi";
 3 | import { Card, CardContent } from "@/components/ui/card";
 4 | import { AboutHero } from "@/components/about-hero";
 5 | import { cn } from "@/lib/utils";
 6 | 
 7 | export default function AboutPage() {
 8 |   return (
 9 |     <main className="min-h-screen bg-background pt-20 pb-16 px-6">
10 |       <div className="container mx-auto max-w-7xl">
11 |         <AboutHero />
12 | 
13 |         {/* Pillars Section */}
14 |         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
15 |           {[
16 |             { icon: FiGlobe, title: "Global Ready", desc: "We build digital products designed to work smoothly for users around the world." },
17 |             { icon: FiUsers, title: "People First", desc: "Good technology feels simple. Every design choice is made to improve the user experience." },
18 |             { icon: FiStar, title: "High Quality Always", desc: "We focus on details, performance, and polish — because great products should never feel average." }
19 |           ].map((pillar, idx) => (
20 |             <Card key={`pillar-${idx}`} className="rounded-[2.5rem] border-border/40 p-2 transition-all hover:bg-secondary/10 group shadow-none">
21 |               <CardContent className="p-6">
22 |                 <div className="size-12 rounded-2xl bg-secondary flex items-center justify-center text-foreground group-hover:bg-foreground group-hover:text-background transition-all duration-300 mb-6">
23 |                   <pillar.icon className="size-5" />
24 |                 </div>
25 |                 <h3 className="text-xl font-black mb-3 tracking-tighter uppercase">{pillar.title}</h3>
26 |                 <p className="text-sm text-muted-foreground font-medium leading-relaxed">{pillar.desc}</p>
27 |               </CardContent>
28 |             </Card>
29 |           ))}
30 |         </div>
31 |         
32 |         {/* Quote Section */}
33 |         <div className="text-center max-w-4xl mx-auto border-t border-border/20 pt-16 mt-16">
34 |           <p className="text-2xl md:text-3xl font-black tracking-tight leading-snug italic mb-4 text-foreground/80">
35 |             &quot;The magic you are looking for is in the work you are avoiding.&quot;
36 |           </p>
37 |           <p className="text-base font-bold">
38 |             — Rik Risk <span className="text-muted-foreground font-medium text-xs ml-2">( Founder & Visionary )</span>
39 |           </p>
40 |         </div>
41 | 
42 |       </div>
43 |     </main>
44 |   );
45 | }
46 |
```

### File: `apps/web/app/admin/analytics/page.tsx`

> 86 lines | 4.0 KB

```tsx
 1 | "use client";
 2 | 
 3 | import React from "react";
 4 | import Link from "next/link";
 5 | import { motion } from "framer-motion";
 6 | import { BarChart3, ArrowLeft } from "lucide-react";
 7 | 
 8 | export default function AnalyticsPage() {
 9 |   return (
10 |     <div className="p-6 md:p-8 max-w-7xl mx-auto">
11 |       {/* Header */}
12 |       <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
13 |         <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider mb-4 border-b border-border/40 pb-4">
14 |           <Link href="/admin" className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
15 |             <ArrowLeft className="size-3.5" />
16 |             <span>Back to Dashboard</span>
17 |           </Link>
18 |           <span className="text-muted-foreground/30 hidden sm:inline">|</span>
19 |           <div className="flex items-center gap-1.5 text-primary">
20 |             <BarChart3 className="size-3.5" />
21 |             <span>Insights</span>
22 |           </div>
23 |         </div>
24 |         <h1 className="text-3xl font-black tracking-tighter uppercase">Analytics</h1>
25 |         <p className="text-muted-foreground font-medium text-sm mt-1">Revenue and order trends will appear here once data is available.</p>
26 |       </motion.div>
27 | 
28 |       {/* Summary Cards */}
29 |       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
30 |         {[
31 |           { label: "Total Revenue", value: "$0.00" },
32 |           { label: "Total Orders", value: "0" },
33 |           { label: "Avg. Order Value", value: "$0.00" },
34 |         ].map((stat, idx) => (
35 |           <motion.div
36 |             key={stat.label}
37 |             initial={{ opacity: 0, y: 20 }}
38 |             animate={{ opacity: 1, y: 0 }}
39 |             transition={{ delay: idx * 0.07 }}
40 |             className="bg-card border border-border/60 rounded-2xl p-5"
41 |           >
42 |             <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">{stat.label}</p>
43 |             <span className="text-2xl font-black tracking-tight">{stat.value}</span>
44 |           </motion.div>
45 |         ))}
46 |       </div>
47 | 
48 |       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
49 |         {/* Chart Empty State */}
50 |         <motion.div
51 |           initial={{ opacity: 0, y: 20 }}
52 |           animate={{ opacity: 1, y: 0 }}
53 |           transition={{ delay: 0.2 }}
54 |           className="lg:col-span-2 bg-card border border-border/60 rounded-2xl p-6 flex flex-col"
55 |         >
56 |           <h2 className="text-sm font-black uppercase tracking-widest mb-6">Monthly Revenue</h2>
57 |           <div className="flex-1 flex flex-col items-center justify-center py-16 text-center">
58 |             <div className="size-14 rounded-2xl bg-secondary/40 flex items-center justify-center mb-4">
59 |               <BarChart3 className="size-6 text-muted-foreground" />
60 |             </div>
61 |             <p className="text-sm font-bold text-muted-foreground">No data yet</p>
62 |             <p className="text-xs text-muted-foreground/60 mt-1">Revenue chart will populate after your first order.</p>
63 |           </div>
64 |         </motion.div>
65 | 
66 |         {/* Top Products Empty State */}
67 |         <motion.div
68 |           initial={{ opacity: 0, y: 20 }}
69 |           animate={{ opacity: 1, y: 0 }}
70 |           transition={{ delay: 0.3 }}
71 |           className="bg-card border border-border/60 rounded-2xl p-6 flex flex-col"
72 |         >
73 |           <h2 className="text-sm font-black uppercase tracking-widest mb-6">Top Products</h2>
74 |           <div className="flex-1 flex flex-col items-center justify-center py-10 text-center">
75 |             <div className="size-14 rounded-2xl bg-secondary/40 flex items-center justify-center mb-4">
76 |               <BarChart3 className="size-6 text-muted-foreground" />
77 |             </div>
78 |             <p className="text-sm font-bold text-muted-foreground">No data yet</p>
79 |             <p className="text-xs text-muted-foreground/60 mt-1">Top products will appear once orders are placed.</p>
80 |           </div>
81 |         </motion.div>
82 |       </div>
83 |     </div>
84 |   );
85 | }
86 |
```

### File: `apps/web/app/admin/orders/page.tsx`

> 96 lines | 4.1 KB

```tsx
 1 | "use client";
 2 | 
 3 | import React, { useState } from "react";
 4 | import Link from "next/link";
 5 | import { motion } from "framer-motion";
 6 | import { ShoppingCart, Search, ArrowLeft } from "lucide-react";
 7 | 
 8 | const ALL_STATUSES = ["All", "Completed", "Processing", "Refunded"];
 9 | 
10 | export default function OrdersPage() {
11 |   const [search, setSearch] = useState("");
12 |   const [statusFilter, setStatusFilter] = useState("All");
13 | 
14 |   return (
15 |     <div className="p-6 md:p-8 max-w-7xl mx-auto">
16 |       <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
17 |         <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider mb-4 border-b border-border/40 pb-4">
18 |           <Link href="/admin" className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
19 |             <ArrowLeft className="size-3.5" />
20 |             <span>Back to Dashboard</span>
21 |           </Link>
22 |           <span className="text-muted-foreground/30 hidden sm:inline">|</span>
23 |           <div className="flex items-center gap-1.5 text-primary">
24 |             <ShoppingCart className="size-3.5" />
25 |             <span>Management</span>
26 |           </div>
27 |         </div>
28 |         <h1 className="text-3xl font-black tracking-tighter uppercase">Orders</h1>
29 |         <p className="text-muted-foreground font-medium text-sm mt-1">0 total orders</p>
30 |       </motion.div>
31 | 
32 |       {/* Filters */}
33 |       <div className="flex flex-col sm:flex-row gap-3 mb-6">
34 |         <div className="relative flex-1">
35 |           <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
36 |           <input
37 |             value={search}
38 |             onChange={(e) => setSearch(e.target.value)}
39 |             placeholder="Search by order ID or customer..."
40 |             className="w-full pl-11 pr-4 py-3 bg-card border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
41 |           />
42 |         </div>
43 |         <div className="flex gap-2 flex-wrap">
44 |           {ALL_STATUSES.map((s) => (
45 |             <button
46 |               key={s}
47 |               onClick={() => setStatusFilter(s)}
48 |               className={`px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wide transition-all ${
49 |                 statusFilter === s
50 |                   ? "bg-primary text-primary-foreground"
51 |                   : "bg-card border border-border/60 text-muted-foreground hover:text-foreground"
52 |               }`}
53 |             >
54 |               {s}
55 |             </button>
56 |           ))}
57 |         </div>
58 |       </div>
59 | 
60 |       <motion.div
61 |         initial={{ opacity: 0, y: 20 }}
62 |         animate={{ opacity: 1, y: 0 }}
63 |         transition={{ delay: 0.1 }}
64 |         className="bg-card border border-border/60 rounded-2xl overflow-hidden"
65 |       >
66 |         <div className="overflow-x-auto">
67 |           <table className="w-full text-sm">
68 |             <thead>
69 |               <tr className="border-b border-border/40 bg-secondary/20">
70 |                 {["Order", "Customer", "Product", "Amount", "Status", "Date"].map((h) => (
71 |                   <th key={h} className="text-left px-6 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
72 |                     {h}
73 |                   </th>
74 |                 ))}
75 |               </tr>
76 |             </thead>
77 |             <tbody>
78 |               <tr>
79 |                 <td colSpan={6}>
80 |                   <div className="flex flex-col items-center justify-center py-20 text-center px-6">
81 |                     <div className="size-14 rounded-2xl bg-secondary/40 flex items-center justify-center mb-4">
82 |                       <ShoppingCart className="size-6 text-muted-foreground" />
83 |                     </div>
84 |                     <p className="text-sm font-bold text-muted-foreground">No orders yet</p>
85 |                     <p className="text-xs text-muted-foreground/60 mt-1">Orders will appear here once customers start purchasing.</p>
86 |                   </div>
87 |                 </td>
88 |               </tr>
89 |             </tbody>
90 |           </table>
91 |         </div>
92 |       </motion.div>
93 |     </div>
94 |   );
95 | }
96 |
```

### File: `apps/web/app/admin/products/page.tsx`

> 161 lines | 6.9 KB

```tsx
  1 | 'use client'
  2 | 
  3 | import React, { useState, useEffect, useCallback } from 'react'
  4 | import Link from 'next/link'
  5 | import { motion } from 'framer-motion'
  6 | import { ShoppingBag, Plus, Search, ArrowLeft, Pencil, Trash2 } from 'lucide-react'
  7 | import { ProductFormDialog } from '@/components/admin/ProductFormDialog'
  8 | import { formatCurrency } from '@/lib/utils'
  9 | import { useRouter } from 'next/navigation'
 10 | 
 11 | export default function ProductsPage() {
 12 |   const [search, setSearch] = useState('')
 13 |   const [products, setProducts] = useState<any[]>([])
 14 |   const [loading, setLoading] = useState(true)
 15 |   const [dialogOpen, setDialogOpen] = useState(false)
 16 |   const [editProduct, setEditProduct] = useState<any | null>(null)
 17 |   const router = useRouter()
 18 | 
 19 |   const fetchProducts = useCallback(async () => {
 20 |     setLoading(true)
 21 |     const res = await fetch('/api/products')
 22 |     if (res.ok) {
 23 |       const data = await res.json()
 24 |       setProducts(data)
 25 |     }
 26 |     setLoading(false)
 27 |   }, [])
 28 | 
 29 |   useEffect(() => { fetchProducts() }, [fetchProducts])
 30 | 
 31 |   const handleDeactivate = async (id: string) => {
 32 |     if (!confirm('Deactivate this product? It will be hidden from the store.')) return
 33 |     await fetch(`/api/products?id=${id}`, { method: 'DELETE' })
 34 |     fetchProducts()
 35 |   }
 36 | 
 37 |   const filtered = products.filter((p) =>
 38 |     p.title.toLowerCase().includes(search.toLowerCase())
 39 |   )
 40 | 
 41 |   return (
 42 |     <div className="p-6 md:p-8 max-w-7xl mx-auto">
 43 |       <ProductFormDialog
 44 |         open={dialogOpen}
 45 |         onOpenChange={(open) => { setDialogOpen(open); if (!open) setEditProduct(null) }}
 46 |         existingProduct={editProduct}
 47 |         onSuccess={fetchProducts}
 48 |       />
 49 | 
 50 |       <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
 51 |         <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider mb-4 border-b border-border/40 pb-4">
 52 |           <Link href="/admin" className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
 53 |             <ArrowLeft className="size-3.5" /> Back to Dashboard
 54 |           </Link>
 55 |           <span className="text-muted-foreground/30 hidden sm:inline">|</span>
 56 |           <div className="flex items-center gap-1.5 text-primary">
 57 |             <ShoppingBag className="size-3.5" /> Catalogue
 58 |           </div>
 59 |         </div>
 60 |         <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
 61 |           <div>
 62 |             <h1 className="text-3xl font-black tracking-tighter uppercase">Products</h1>
 63 |             <p className="text-muted-foreground font-medium text-sm mt-1">
 64 |               {products.length} products in your catalogue
 65 |             </p>
 66 |           </div>
 67 |           <button
 68 |             onClick={() => { setEditProduct(null); setDialogOpen(true) }}
 69 |             className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:bg-primary/90 transition-all hover:scale-105 active:scale-100"
 70 |           >
 71 |             <Plus className="size-4" /> Add Product
 72 |           </button>
 73 |         </div>
 74 |       </motion.div>
 75 | 
 76 |       <div className="relative mb-6">
 77 |         <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
 78 |         <input
 79 |           value={search}
 80 |           onChange={(e) => setSearch(e.target.value)}
 81 |           placeholder="Search products..."
 82 |           className="w-full pl-11 pr-4 py-3 bg-card border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
 83 |         />
 84 |       </div>
 85 | 
 86 |       <motion.div
 87 |         initial={{ opacity: 0, y: 20 }}
 88 |         animate={{ opacity: 1, y: 0 }}
 89 |         transition={{ delay: 0.1 }}
 90 |         className="bg-card border border-border/60 rounded-2xl overflow-hidden"
 91 |       >
 92 |         <div className="overflow-x-auto">
 93 |           <table className="w-full text-sm">
 94 |             <thead>
 95 |               <tr className="border-b border-border/40 bg-secondary/20">
 96 |                 {['Product', 'Category', 'Price', 'Status', 'Actions'].map((h) => (
 97 |                   <th key={h} className="text-left px-6 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
 98 |                     {h}
 99 |                   </th>
100 |                 ))}
101 |               </tr>
102 |             </thead>
103 |             <tbody>
104 |               {loading ? (
105 |                 <tr>
106 |                   <td colSpan={5} className="px-6 py-20 text-center text-muted-foreground">
107 |                     Loading...
108 |                   </td>
109 |                 </tr>
110 |               ) : filtered.length === 0 ? (
111 |                 <tr>
112 |                   <td colSpan={5}>
113 |                     <div className="flex flex-col items-center justify-center py-20 text-center px-6">
114 |                       <ShoppingBag className="size-6 text-muted-foreground mb-4" />
115 |                       <p className="text-sm font-bold text-muted-foreground">No products yet</p>
116 |                       <p className="text-xs text-muted-foreground/60 mt-1">
117 |                         Click &quot;Add Product&quot; to add your first product.
118 |                       </p>
119 |                     </div>
120 |                   </td>
121 |                 </tr>
122 |               ) : (
123 |                 filtered.map((product) => (
124 |                   <tr key={product.id} className="border-b border-border/20 hover:bg-secondary/10 transition-colors">
125 |                     <td className="px-6 py-4 font-bold">{product.title}</td>
126 |                     <td className="px-6 py-4 text-muted-foreground">{product.category}</td>
127 |                     <td className="px-6 py-4 font-black">{formatCurrency(product.price)}</td>
128 |                     <td className="px-6 py-4">
129 |                       <span className={`px-2 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
130 |                         product.status === 'active' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-red-500/10 text-red-600'
131 |                       }`}>
132 |                         {product.status}
133 |                       </span>
134 |                     </td>
135 |                     <td className="px-6 py-4">
136 |                       <div className="flex items-center gap-2">
137 |                         <button
138 |                           onClick={() => { setEditProduct(product); setDialogOpen(true) }}
139 |                           className="p-2 rounded-lg hover:bg-secondary/50 text-muted-foreground hover:text-foreground transition-colors"
140 |                         >
141 |                           <Pencil className="size-4" />
142 |                         </button>
143 |                         <button
144 |                           onClick={() => handleDeactivate(product.id)}
145 |                           className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
146 |                         >
147 |                           <Trash2 className="size-4" />
148 |                         </button>
149 |                       </div>
150 |                     </td>
151 |                   </tr>
152 |                 ))
153 |               )}
154 |             </tbody>
155 |           </table>
156 |         </div>
157 |       </motion.div>
158 |     </div>
159 |   )
160 | }
161 |
```

### File: `apps/web/app/admin/settings/page.tsx`

> 194 lines | 10.7 KB

```tsx
  1 | "use client";
  2 | 
  3 | import React, { useState } from "react";
  4 | import Link from "next/link";
  5 | import { motion } from "framer-motion";
  6 | import { Settings, Save, Bell, Shield, Globe, Mail, ArrowLeft } from "lucide-react";
  7 | 
  8 | const SECTIONS = [
  9 |   { id: "general", label: "General", icon: Globe },
 10 |   { id: "notifications", label: "Notifications", icon: Bell },
 11 |   { id: "security", label: "Security", icon: Shield },
 12 |   { id: "email", label: "Email", icon: Mail },
 13 | ];
 14 | 
 15 | export default function SettingsPage() {
 16 |   const [active, setActive] = useState("general");
 17 |   const [saved, setSaved] = useState(false);
 18 | 
 19 |   const handleSave = () => {
 20 |     setSaved(true);
 21 |     setTimeout(() => setSaved(false), 2000);
 22 |   };
 23 | 
 24 |   return (
 25 |     <div className="p-6 md:p-8 max-w-5xl mx-auto">
 26 |       {/* Header */}
 27 |       <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
 28 |         <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider mb-4 border-b border-border/40 pb-4">
 29 |           <Link href="/admin" className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
 30 |             <ArrowLeft className="size-3.5" />
 31 |             <span>Back to Dashboard</span>
 32 |           </Link>
 33 |           <span className="text-muted-foreground/30 hidden sm:inline">|</span>
 34 |           <div className="flex items-center gap-1.5 text-primary">
 35 |             <Settings className="size-3.5" />
 36 |             <span>Configuration</span>
 37 |           </div>
 38 |         </div>
 39 |         <div className="flex items-center justify-between">
 40 |           <div>
 41 |             <h1 className="text-3xl font-black tracking-tighter uppercase">Settings</h1>
 42 |             <p className="text-muted-foreground font-medium text-sm mt-1">Manage your admin preferences and configuration.</p>
 43 |           </div>
 44 |           <button
 45 |             onClick={handleSave}
 46 |             className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:bg-primary/90 transition-all hover:scale-105 active:scale-100"
 47 |           >
 48 |             <Save className="size-4" />
 49 |             {saved ? "Saved!" : "Save Changes"}
 50 |           </button>
 51 |         </div>
 52 |       </motion.div>
 53 | 
 54 |       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
 55 |         {/* Sidebar nav */}
 56 |         <motion.div
 57 |           initial={{ opacity: 0, x: -10 }}
 58 |           animate={{ opacity: 1, x: 0 }}
 59 |           className="bg-card border border-border/60 rounded-2xl p-3 h-fit space-y-1"
 60 |         >
 61 |           {SECTIONS.map((s) => (
 62 |             <button
 63 |               key={s.id}
 64 |               onClick={() => setActive(s.id)}
 65 |               className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold w-full transition-all ${
 66 |                 active === s.id
 67 |                   ? "bg-primary text-primary-foreground"
 68 |                   : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
 69 |               }`}
 70 |             >
 71 |               <s.icon className="size-4" />
 72 |               {s.label}
 73 |             </button>
 74 |           ))}
 75 |         </motion.div>
 76 | 
 77 |         {/* Settings Panel */}
 78 |         <motion.div
 79 |           key={active}
 80 |           initial={{ opacity: 0, y: 10 }}
 81 |           animate={{ opacity: 1, y: 0 }}
 82 |           className="md:col-span-3 bg-card border border-border/60 rounded-2xl p-6 space-y-6"
 83 |         >
 84 |           {active === "general" && (
 85 |             <>
 86 |               <h2 className="text-sm font-black uppercase tracking-widest border-b border-border/40 pb-4">General Settings</h2>
 87 |               {[
 88 |                 { label: "Store Name", placeholder: "Solo Risk", type: "text" },
 89 |                 { label: "Store URL", placeholder: "https://solorisk.com", type: "url" },
 90 |                 { label: "Support Email", placeholder: "solorisk.business@gmail.com", type: "email" },
 91 |               ].map((field) => (
 92 |                 <div key={field.label} className="space-y-2">
 93 |                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{field.label}</label>
 94 |                   <input
 95 |                     type={field.type}
 96 |                     placeholder={field.placeholder}
 97 |                     className="w-full h-11 px-4 bg-background border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
 98 |                   />
 99 |                 </div>
100 |               ))}
101 |               <div className="space-y-2">
102 |                 <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Store Description</label>
103 |                 <textarea
104 |                   placeholder="Premium digital assets and custom software solutions."
105 |                   rows={3}
106 |                   className="w-full px-4 py-3 bg-background border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
107 |                 />
108 |               </div>
109 |             </>
110 |           )}
111 | 
112 |           {active === "notifications" && (
113 |             <>
114 |               <h2 className="text-sm font-black uppercase tracking-widest border-b border-border/40 pb-4">Notification Preferences</h2>
115 |               {[
116 |                 { label: "New Order", desc: "Get notified when a new order is placed." },
117 |                 { label: "New User Registration", desc: "Get notified when a new user registers." },
118 |                 { label: "Refund Requested", desc: "Get notified when a refund is requested." },
119 |                 { label: "Low Stock Alert", desc: "Get notified when a product is low in stock." },
120 |                 { label: "Weekly Revenue Report", desc: "Receive a weekly summary of revenue." },
121 |               ].map((item) => (
122 |                 <div key={item.label} className="flex items-center justify-between py-3 border-b border-border/10 last:border-0">
123 |                   <div>
124 |                     <p className="text-sm font-bold">{item.label}</p>
125 |                     <p className="text-xs text-muted-foreground">{item.desc}</p>
126 |                   </div>
127 |                   <label className="relative inline-flex cursor-pointer">
128 |                     <input type="checkbox" defaultChecked className="sr-only peer" />
129 |                     <div className="w-10 h-5 bg-secondary rounded-full peer peer-checked:bg-primary transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-4 after:h-4 after:rounded-full after:bg-white after:shadow after:transition-all peer-checked:after:translate-x-5" />
130 |                   </label>
131 |                 </div>
132 |               ))}
133 |             </>
134 |           )}
135 | 
136 |           {active === "security" && (
137 |             <>
138 |               <h2 className="text-sm font-black uppercase tracking-widest border-b border-border/40 pb-4">Security Settings</h2>
139 |               <div className="space-y-2">
140 |                 <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Current Password</label>
141 |                 <input type="password" placeholder="••••••••" className="w-full h-11 px-4 bg-background border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
142 |               </div>
143 |               <div className="space-y-2">
144 |                 <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">New Password</label>
145 |                 <input type="password" placeholder="••••••••" className="w-full h-11 px-4 bg-background border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
146 |               </div>
147 |               <div className="space-y-2">
148 |                 <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Confirm New Password</label>
149 |                 <input type="password" placeholder="••••••••" className="w-full h-11 px-4 bg-background border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
150 |               </div>
151 |               <div className="pt-2 border-t border-border/20">
152 |                 <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">Two-Factor Authentication</p>
153 |                 <div className="flex items-center justify-between p-4 bg-secondary/20 rounded-xl">
154 |                   <div>
155 |                     <p className="text-sm font-bold">Enable 2FA</p>
156 |                     <p className="text-xs text-muted-foreground">Add an extra layer of security to your account.</p>
157 |                   </div>
158 |                   <label className="relative inline-flex cursor-pointer">
159 |                     <input type="checkbox" className="sr-only peer" />
160 |                     <div className="w-10 h-5 bg-secondary rounded-full peer peer-checked:bg-primary transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-4 after:h-4 after:rounded-full after:bg-white after:shadow after:transition-all peer-checked:after:translate-x-5" />
161 |                   </label>
162 |                 </div>
163 |               </div>
164 |             </>
165 |           )}
166 | 
167 |           {active === "email" && (
168 |             <>
169 |               <h2 className="text-sm font-black uppercase tracking-widest border-b border-border/40 pb-4">Email Configuration</h2>
170 |               {[
171 |                 { label: "SMTP Host", placeholder: "smtp.gmail.com" },
172 |                 { label: "SMTP Port", placeholder: "587" },
173 |                 { label: "SMTP Username", placeholder: "solorisk.business@gmail.com" },
174 |                 { label: "SMTP Password", placeholder: "••••••••", type: "password" },
175 |                 { label: "From Name", placeholder: "Solo Risk" },
176 |                 { label: "From Email", placeholder: "solorisk.business@gmail.com" },
177 |               ].map((field) => (
178 |                 <div key={field.label} className="space-y-2">
179 |                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{field.label}</label>
180 |                   <input
181 |                     type={field.type ?? "text"}
182 |                     placeholder={field.placeholder}
183 |                     className="w-full h-11 px-4 bg-background border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
184 |                   />
185 |                 </div>
186 |               ))}
187 |             </>
188 |           )}
189 |         </motion.div>
190 |       </div>
191 |     </div>
192 |   );
193 | }
194 |
```

### File: `apps/web/app/admin/users/page.tsx`

> 75 lines | 3.3 KB

```tsx
 1 | "use client";
 2 | 
 3 | import React, { useState } from "react";
 4 | import Link from "next/link";
 5 | import { motion } from "framer-motion";
 6 | import { Users, Search, ArrowLeft } from "lucide-react";
 7 | 
 8 | export default function UsersPage() {
 9 |   const [search, setSearch] = useState("");
10 | 
11 |   return (
12 |     <div className="p-6 md:p-8 max-w-7xl mx-auto">
13 |       <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
14 |         <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider mb-4 border-b border-border/40 pb-4">
15 |           <Link href="/admin" className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
16 |             <ArrowLeft className="size-3.5" />
17 |             <span>Back to Dashboard</span>
18 |           </Link>
19 |           <span className="text-muted-foreground/30 hidden sm:inline">|</span>
20 |           <div className="flex items-center gap-1.5 text-primary">
21 |             <Users className="size-3.5" />
22 |             <span>Management</span>
23 |           </div>
24 |         </div>
25 |         <h1 className="text-3xl font-black tracking-tighter uppercase">Users</h1>
26 |         <p className="text-muted-foreground font-medium text-sm mt-1">0 registered users</p>
27 |       </motion.div>
28 | 
29 |       <div className="relative mb-6">
30 |         <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
31 |         <input
32 |           value={search}
33 |           onChange={(e) => setSearch(e.target.value)}
34 |           placeholder="Search by name or email..."
35 |           className="w-full pl-11 pr-4 py-3 bg-card border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
36 |         />
37 |       </div>
38 | 
39 |       <motion.div
40 |         initial={{ opacity: 0, y: 20 }}
41 |         animate={{ opacity: 1, y: 0 }}
42 |         transition={{ delay: 0.1 }}
43 |         className="bg-card border border-border/60 rounded-2xl overflow-hidden"
44 |       >
45 |         <div className="overflow-x-auto">
46 |           <table className="w-full text-sm">
47 |             <thead>
48 |               <tr className="border-b border-border/40 bg-secondary/20">
49 |                 {["User", "Role", "Orders", "Joined", "Status", "Actions"].map((h) => (
50 |                   <th key={h} className="text-left px-6 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
51 |                     {h}
52 |                   </th>
53 |                 ))}
54 |               </tr>
55 |             </thead>
56 |             <tbody>
57 |               <tr>
58 |                 <td colSpan={6}>
59 |                   <div className="flex flex-col items-center justify-center py-20 text-center px-6">
60 |                     <div className="size-14 rounded-2xl bg-secondary/40 flex items-center justify-center mb-4">
61 |                       <Users className="size-6 text-muted-foreground" />
62 |                     </div>
63 |                     <p className="text-sm font-bold text-muted-foreground">No users yet</p>
64 |                     <p className="text-xs text-muted-foreground/60 mt-1">Users will appear here once they sign up.</p>
65 |                   </div>
66 |                 </td>
67 |               </tr>
68 |             </tbody>
69 |           </table>
70 |         </div>
71 |       </motion.div>
72 |     </div>
73 |   );
74 | }
75 |
```

### File: `apps/web/app/admin/admin-overview-client.tsx`

> 113 lines | 5.2 KB

```tsx
  1 | 'use client'
  2 | 
  3 | import React from 'react'
  4 | import { motion } from 'framer-motion'
  5 | import { DollarSign, ShoppingBag, Users, ShoppingCart, Activity, ArrowUpRight } from 'lucide-react'
  6 | import { formatCurrency, formatDate } from '@/lib/utils'
  7 | import Link from 'next/link'
  8 | 
  9 | interface Props {
 10 |   stats: {
 11 |     totalRevenue: number
 12 |     totalOrders: number
 13 |     totalProducts: number
 14 |     totalUsers: number
 15 |   }
 16 |   recentOrders: any[]
 17 | }
 18 | 
 19 | export default function AdminOverviewClient({ stats, recentOrders }: Props) {
 20 |   const STATS = [
 21 |     { label: 'Total Revenue', value: formatCurrency(stats.totalRevenue), icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
 22 |     { label: 'Total Orders', value: stats.totalOrders.toString(), icon: ShoppingCart, color: 'text-blue-500', bg: 'bg-blue-500/10' },
 23 |     { label: 'Active Products', value: stats.totalProducts.toString(), icon: ShoppingBag, color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
 24 |     { label: 'Total Users', value: stats.totalUsers.toString(), icon: Users, color: 'text-amber-500', bg: 'bg-amber-500/10' },
 25 |   ]
 26 | 
 27 |   return (
 28 |     <div className="p-6 md:p-8 max-w-7xl mx-auto">
 29 |       <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
 30 |         <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.3em] mb-2">
 31 |           <Activity className="size-4" />
 32 |           <span>Dashboard</span>
 33 |         </div>
 34 |         <h1 className="text-3xl font-black tracking-tighter uppercase">Overview</h1>
 35 |       </motion.div>
 36 | 
 37 |       <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
 38 |         {STATS.map((stat, idx) => (
 39 |           <motion.div
 40 |             key={stat.label}
 41 |             initial={{ opacity: 0, y: 20 }}
 42 |             animate={{ opacity: 1, y: 0 }}
 43 |             transition={{ delay: idx * 0.07 }}
 44 |             className="bg-card border border-border/60 rounded-2xl p-5"
 45 |           >
 46 |             <div className="flex items-start justify-between mb-4">
 47 |               <div className={`size-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
 48 |                 <stat.icon className={`size-5 ${stat.color}`} />
 49 |               </div>
 50 |             </div>
 51 |             <div className="text-2xl font-black tracking-tight mb-1">{stat.value}</div>
 52 |             <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">{stat.label}</div>
 53 |           </motion.div>
 54 |         ))}
 55 |       </div>
 56 | 
 57 |       <motion.div
 58 |         initial={{ opacity: 0, y: 20 }}
 59 |         animate={{ opacity: 1, y: 0 }}
 60 |         transition={{ delay: 0.35 }}
 61 |         className="bg-card border border-border/60 rounded-2xl overflow-hidden"
 62 |       >
 63 |         <div className="flex items-center justify-between px-6 py-4 border-b border-border/40">
 64 |           <h2 className="text-sm font-black uppercase tracking-widest">Recent Orders</h2>
 65 |           <Link href="/admin/orders" className="flex items-center gap-1 text-xs font-bold text-primary hover:underline">
 66 |             View All <ArrowUpRight className="size-3" />
 67 |           </Link>
 68 |         </div>
 69 |         {recentOrders.length === 0 ? (
 70 |           <div className="flex flex-col items-center justify-center py-20 text-center px-6">
 71 |             <ShoppingCart className="size-6 text-muted-foreground mb-4" />
 72 |             <p className="text-sm font-bold text-muted-foreground">No orders yet</p>
 73 |           </div>
 74 |         ) : (
 75 |           <div className="overflow-x-auto">
 76 |             <table className="w-full text-sm">
 77 |               <thead>
 78 |                 <tr className="border-b border-border/40 bg-secondary/20">
 79 |                   {['Order', 'Customer', 'Items', 'Amount', 'Status', 'Date'].map((h) => (
 80 |                     <th key={h} className="text-left px-6 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
 81 |                       {h}
 82 |                     </th>
 83 |                   ))}
 84 |                 </tr>
 85 |               </thead>
 86 |               <tbody>
 87 |                 {recentOrders.map((order) => (
 88 |                   <tr key={order.id} className="border-b border-border/20 hover:bg-secondary/10 transition-colors">
 89 |                     <td className="px-6 py-4 font-mono text-xs">{order.id.slice(0, 8).toUpperCase()}</td>
 90 |                     <td className="px-6 py-4 font-medium">{order.profiles?.full_name || order.profiles?.email || '—'}</td>
 91 |                     <td className="px-6 py-4 text-muted-foreground">{order.order_items?.length ?? 0}</td>
 92 |                     <td className="px-6 py-4 font-black">{formatCurrency(order.amount)}</td>
 93 |                     <td className="px-6 py-4">
 94 |                       <span className={`px-2 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
 95 |                         order.status === 'completed' ? 'bg-emerald-500/10 text-emerald-600'
 96 |                         : order.status === 'failed' ? 'bg-red-500/10 text-red-600'
 97 |                         : 'bg-orange-500/10 text-orange-600'
 98 |                       }`}>
 99 |                         {order.status}
100 |                       </span>
101 |                     </td>
102 |                     <td className="px-6 py-4 text-muted-foreground text-xs">{formatDate(order.created_at)}</td>
103 |                   </tr>
104 |                 ))}
105 |               </tbody>
106 |             </table>
107 |           </div>
108 |         )}
109 |       </motion.div>
110 |     </div>
111 |   )
112 | }
113 |
```

### File: `apps/web/app/admin/layout.tsx`

> 41 lines | 0.9 KB

```tsx
 1 | import { redirect } from 'next/navigation'
 2 | import { createClient } from '@/lib/supabase/server'
 3 | import { AdminSidebar } from '@/components/admin/sidebar'
 4 | 
 5 | export default async function AdminLayout({
 6 |   children,
 7 | }: {
 8 |   children: React.ReactNode
 9 | }) {
10 |   const supabase = await createClient()
11 | 
12 |   const {
13 |     data: { user },
14 |   } = await supabase.auth.getUser()
15 | 
16 |   if (!user) {
17 |     redirect('/login')
18 |   }
19 | 
20 |   const { data: profile } = await supabase
21 |     .from('profiles')
22 |     .select('role')
23 |     .eq('id', user.id)
24 |     .single()
25 | 
26 |   if (profile?.role !== 'admin') {
27 |     redirect('/')
28 |   }
29 | 
30 |   return (
31 |     <div className="flex h-screen overflow-hidden bg-background">
32 |       <AdminSidebar />
33 |       <main className="flex-1 overflow-y-auto">
34 |         <div className="min-h-full">
35 |           {children}
36 |         </div>
37 |       </main>
38 |     </div>
39 |   )
40 | }
41 |
```

### File: `apps/web/app/admin/page.tsx`

> 45 lines | 1.5 KB

```tsx
 1 | import { createServiceClient } from '@/lib/supabase/service'
 2 | import { createClient } from '@/lib/supabase/server'
 3 | import { redirect } from 'next/navigation'
 4 | import AdminOverviewClient from './admin-overview-client'
 5 | 
 6 | export default async function OverviewPage() {
 7 |   const supabase = await createClient()
 8 |   const { data: { user } } = await supabase.auth.getUser()
 9 |   if (!user) redirect('/login')
10 | 
11 |   const service = createServiceClient()
12 | 
13 |   const [
14 |     { count: totalOrders },
15 |     { count: totalProducts },
16 |     { count: totalUsers },
17 |     { data: revenueData },
18 |     { data: recentOrders },
19 |   ] = await Promise.all([
20 |     service.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'completed'),
21 |     service.from('products').select('*', { count: 'exact', head: true }).eq('status', 'active'),
22 |     service.from('profiles').select('*', { count: 'exact', head: true }),
23 |     service.from('orders').select('amount').eq('status', 'completed'),
24 |     service
25 |       .from('orders')
26 |       .select('*, profiles(full_name, email), order_items(product_name, price, quantity)')
27 |       .order('created_at', { ascending: false })
28 |       .limit(5),
29 |   ])
30 | 
31 |   const totalRevenue = revenueData?.reduce((sum, o) => sum + Number(o.amount), 0) ?? 0
32 | 
33 |   return (
34 |     <AdminOverviewClient
35 |       stats={{
36 |         totalRevenue,
37 |         totalOrders: totalOrders ?? 0,
38 |         totalProducts: totalProducts ?? 0,
39 |         totalUsers: totalUsers ?? 0,
40 |       }}
41 |       recentOrders={recentOrders ?? []}
42 |     />
43 |   )
44 | }
45 |
```

### File: `apps/web/app/ai-content/page.tsx`

> 128 lines | 5.5 KB

```tsx
  1 | "use client";
  2 | 
  3 | import React from "react";
  4 | import { motion } from "motion/react";
  5 | import { FiYoutube, FiInstagram, FiArrowUpRight, FiZap, FiCamera, FiVideo } from "react-icons/fi";
  6 | 
  7 | export default function AiContentPage() {
  8 |   const socials = [
  9 |     {
 10 |       name: "YouTube",
 11 |       icon: FiYoutube,
 12 |       label: "Visual Engineering",
 13 |       handle: "@solo-risk",
 14 |       url: "https://youtube.com/@solo-risk?si=O_3oXIMwe6u4cyjN",
 15 |       color: "hover:text-[#FF0000]",
 16 |       bg: "bg-[#FF0000]/5",
 17 |       border: "hover:border-[#FF0000]/20"
 18 |     },
 19 |     {
 20 |       name: "Instagram",
 21 |       icon: FiInstagram,
 22 |       label: "Digital Lifestyle",
 23 |       handle: "@solo.risk",
 24 |       url: "https://www.instagram.com/solo.risk?igsh=dTdrbHd6NjBpbm5p",
 25 |       color: "hover:text-[#E4405F]",
 26 |       bg: "bg-[#E4405F]/5",
 27 |       border: "hover:border-[#E4405F]/20"
 28 |     }
 29 |   ];
 30 | 
 31 |   return (
 32 |     <main className="relative w-full min-h-screen pt-20 pb-16 px-6 overflow-hidden">
 33 |       {/* Background elements */}
 34 |       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none opacity-[0.03]" 
 35 |            style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
 36 |       
 37 |       <div className="container mx-auto max-w-6xl relative z-10 flex flex-col items-center">
 38 |         <div className="flex flex-col items-center text-center mb-12">
 39 |           <motion.div
 40 |             initial={{ opacity: 0, scale: 0.9 }}
 41 |             animate={{ opacity: 1, scale: 1 }}
 42 |             className="flex items-center gap-3 text-primary mb-6"
 43 |           >
 44 |             <FiZap className="size-6 fill-primary" />
 45 |             <span className="text-xs font-black uppercase tracking-[0.3em]">Future Labs</span>
 46 |           </motion.div>
 47 |           
 48 |           <motion.h1 
 49 |             initial={{ opacity: 0, y: 20 }}
 50 |             animate={{ opacity: 1, y: 0 }}
 51 |             transition={{ delay: 0.1 }}
 52 |             className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none mb-6"
 53 |           >
 54 |             AI <span className="text-muted-foreground">Content.</span>
 55 |           </motion.h1>
 56 |           
 57 |           <motion.p 
 58 |             initial={{ opacity: 0, y: 20 }}
 59 |             animate={{ opacity: 1, y: 0 }}
 60 |             transition={{ delay: 0.2 }}
 61 |             className="text-xl text-muted-foreground max-w-2xl font-medium leading-relaxed"
 62 |           >
 63 |             AI is moving faster than ever. Stay ahead or get left behind. <br />
 64 |             Welcome to Solo Risk
 65 |           </motion.p>
 66 |         </div>
 67 | 
 68 |         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 w-full">
 69 |           {socials.map((social, idx) => (
 70 |             <motion.a
 71 |               key={social.name}
 72 |               href={social.url}
 73 |               target="_blank"
 74 |               rel="noopener noreferrer"
 75 |               initial={{ opacity: 0, y: 20 }}
 76 |               animate={{ opacity: 1, y: 0 }}
 77 |               transition={{ delay: 0.3 + idx * 0.1 }}
 78 |               className={`group relative p-8 rounded-[2.5rem] border border-border/40 bg-card ${social.bg} ${social.border} transition-all duration-500`}
 79 |             >
 80 |               <div className="flex justify-between items-start mb-8">
 81 |                 <div className={`p-5 rounded-3xl bg-background border border-border/40 ${social.color} transition-colors duration-500`}>
 82 |                   <social.icon className="size-10" />
 83 |                 </div>
 84 |                 <div className="size-12 rounded-full border border-border/40 flex items-center justify-center group-hover:bg-primary group-hover:text-background group-hover:border-primary transition-all duration-500">
 85 |                   <FiArrowUpRight className="size-6" />
 86 |                 </div>
 87 |               </div>
 88 | 
 89 |               <div>
 90 |                 <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-3 block">
 91 |                   {social.label}
 92 |                 </span>
 93 |                 <h3 className="text-3xl font-black tracking-tighter uppercase mb-1 group-hover:text-primary transition-colors">
 94 |                   {social.name}
 95 |                 </h3>
 96 |                 <p className="text-base font-bold text-muted-foreground">{social.handle}</p>
 97 |               </div>
 98 | 
 99 |               {/* Decorative side element */}
100 |               <div className="absolute right-12 bottom-12 opacity-[0.02] group-hover:opacity-[0.05] group-hover:scale-110 transition-all duration-700 pointer-events-none">
101 |                 {social.name === "YouTube" ? <FiVideo className="size-32" /> : <FiCamera className="size-32" />}
102 |               </div>
103 |             </motion.a>
104 |           ))}
105 |         </div>
106 | 
107 |         {/* Bottom CTA / Branding */}
108 |         <motion.div 
109 |           initial={{ opacity: 0 }}
110 |           whileInView={{ opacity: 1 }}
111 |           viewport={{ once: true }}
112 |           className="p-10 rounded-[3rem] bg-secondary/5 border border-border/40 text-center relative overflow-hidden w-full"
113 |         >
114 |           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
115 |           <h2 className="text-3xl font-black tracking-tighter uppercase mb-6">Stay Risk-Ready</h2>
116 |           <p className="text-muted-foreground font-medium max-w-lg mx-auto mb-10 text-sm italic">
117 |             &quot;One person billion dollar company.&quot;
118 |           </p>
119 |           <div className="flex items-center justify-center gap-2">
120 |             <div className="size-2 rounded-full bg-primary animate-pulse" />
121 |             <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Live Updates Weekly</span>
122 |           </div>
123 |         </motion.div>
124 |       </div>
125 |     </main>
126 |   );
127 | }
128 |
```

### File: `apps/web/app/api/cover/route.ts`

> 22 lines | 0.6 KB

```typescript
 1 | import { NextResponse } from 'next/server'
 2 | import { getDownloadUrl } from '@/lib/r2'
 3 | 
 4 | export async function GET(request: Request) {
 5 |   const { searchParams } = new URL(request.url)
 6 |   const key = searchParams.get('key')
 7 | 
 8 |   if (!key || !key.startsWith('covers/')) {
 9 |     return NextResponse.json({ error: 'Invalid key' }, { status: 400 })
10 |   }
11 | 
12 |   try {
13 |     const url = await getDownloadUrl(key, 3600)
14 |     // Redirect to the signed URL with long cache
15 |     return NextResponse.redirect(url, {
16 |       headers: { 'Cache-Control': 'public, max-age=3600' },
17 |     })
18 |   } catch {
19 |     return NextResponse.json({ error: 'Cover not found' }, { status: 404 })
20 |   }
21 | }
22 |
```

### File: `apps/web/app/api/create-order/route.ts`

> 146 lines | 4.1 KB

```typescript
  1 | import { NextResponse } from 'next/server'
  2 | import Razorpay from 'razorpay'
  3 | import { createClient } from '@/lib/supabase/server'
  4 | import { createServiceClient } from '@/lib/supabase/service'
  5 | import { orderLimiter } from '@/lib/rate-limit'
  6 | import { createHash } from 'crypto'
  7 | 
  8 | const razorpay = new Razorpay({
  9 |   key_id: process.env.RAZORPAY_KEY_ID!,
 10 |   key_secret: process.env.RAZORPAY_KEY_SECRET!,
 11 | })
 12 | 
 13 | export async function POST(request: Request) {
 14 |   const supabase = await createClient()
 15 |   const { data: { user } } = await supabase.auth.getUser()
 16 | 
 17 |   if (!user) {
 18 |     return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
 19 |   }
 20 | 
 21 |   // Rate limit per user
 22 |   const { success } = await orderLimiter.limit(user.id)
 23 |   if (!success) {
 24 |     return NextResponse.json({ error: 'Too many order attempts. Please wait.' }, { status: 429 })
 25 |   }
 26 | 
 27 |   const body = await request.json()
 28 |   const items: { productId: string; quantity: number }[] = body.items
 29 | 
 30 |   if (!Array.isArray(items) || items.length === 0) {
 31 |     return NextResponse.json({ error: 'Cart is empty' }, { status: 400 })
 32 |   }
 33 | 
 34 |   const service = createServiceClient()
 35 | 
 36 |   // Fetch product prices from DB — NEVER trust client prices
 37 |   const productIds = items.map((i) => i.productId)
 38 |   const { data: products, error: productError } = await service
 39 |     .from('products')
 40 |     .select('id, price, title, status')
 41 |     .in('id', productIds)
 42 | 
 43 |   if (productError || !products?.length) {
 44 |     return NextResponse.json({ error: 'Products not found' }, { status: 404 })
 45 |   }
 46 | 
 47 |   const unavailable = products.filter((p) => p.status !== 'active')
 48 |   if (unavailable.length > 0) {
 49 |     return NextResponse.json(
 50 |       { error: `Some products are unavailable: ${unavailable.map((p) => p.title).join(', ')}` },
 51 |       { status: 400 }
 52 |     )
 53 |   }
 54 | 
 55 |   const priceMap = new Map(products.map((p) => [p.id, Number(p.price)]))
 56 |   let subtotal = 0
 57 |   const orderItemsData: {
 58 |     product_id: string
 59 |     product_name: string
 60 |     price: number
 61 |     quantity: number
 62 |   }[] = []
 63 | 
 64 |   for (const item of items) {
 65 |     const price = priceMap.get(item.productId)
 66 |     if (!price) continue
 67 |     const qty = Math.max(1, item.quantity ?? 1)
 68 |     subtotal += price * qty
 69 |     const product = products.find((p) => p.id === item.productId)
 70 |     if (product) {
 71 |       orderItemsData.push({
 72 |         product_id: product.id,
 73 |         product_name: product.title,
 74 |         price,
 75 |         quantity: qty,
 76 |       })
 77 |     }
 78 |   }
 79 | 
 80 |   const PLATFORM_FEE = 5
 81 |   const total = subtotal + PLATFORM_FEE
 82 |   const amountPaise = Math.round(total * 100)
 83 | 
 84 |   // Idempotency key based on user + cart contents
 85 |   const cartHash = createHash('sha256')
 86 |     .update(JSON.stringify(items.sort((a, b) => a.productId.localeCompare(b.productId))))
 87 |     .digest('hex')
 88 |     .slice(0, 16)
 89 |   const idempotencyKey = `${user.id}:${cartHash}`
 90 | 
 91 |   // Check for existing pending order with same key
 92 |   const { data: existingOrder } = await service
 93 |     .from('orders')
 94 |     .select('*')
 95 |     .eq('idempotency_key', idempotencyKey)
 96 |     .eq('status', 'pending')
 97 |     .maybeSingle()
 98 | 
 99 |   if (existingOrder) {
100 |     return NextResponse.json({
101 |       orderId: existingOrder.id,
102 |       razorpayOrderId: existingOrder.razorpay_order_id,
103 |       amount: amountPaise,
104 |       currency: 'INR',
105 |       keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
106 |     })
107 |   }
108 | 
109 |   // Create Razorpay order
110 |   const razorpayOrder = await razorpay.orders.create({
111 |     amount: amountPaise,
112 |     currency: 'INR',
113 |     receipt: idempotencyKey.slice(0, 40),
114 |   })
115 | 
116 |   // Create order in DB
117 |   const { data: order, error: orderError } = await service
118 |     .from('orders')
119 |     .insert({
120 |       user_id: user.id,
121 |       amount: total,
122 |       status: 'pending',
123 |       razorpay_order_id: razorpayOrder.id,
124 |       idempotency_key: idempotencyKey,
125 |     })
126 |     .select()
127 |     .single()
128 | 
129 |   if (orderError || !order) {
130 |     return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
131 |   }
132 | 
133 |   // Insert order items
134 |   await service.from('order_items').insert(
135 |     orderItemsData.map((item) => ({ ...item, order_id: order.id }))
136 |   )
137 | 
138 |   return NextResponse.json({
139 |     orderId: order.id,
140 |     razorpayOrderId: razorpayOrder.id,
141 |     amount: amountPaise,
142 |     currency: 'INR',
143 |     keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
144 |   })
145 | }
146 |
```

### File: `apps/web/app/api/cron/cleanup-orders/route.ts`

> 28 lines | 0.9 KB

```typescript
 1 | import { NextResponse } from 'next/server'
 2 | import { createServiceClient } from '@/lib/supabase/service'
 3 | 
 4 | export async function GET(request: Request) {
 5 |   const authHeader = request.headers.get('authorization')
 6 |   if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
 7 |     return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
 8 |   }
 9 | 
10 |   const service = createServiceClient()
11 | 
12 |   // Mark orders pending for more than 30 minutes as failed
13 |   const cutoff = new Date(Date.now() - 30 * 60 * 1000).toISOString()
14 |   const { error, count } = await service
15 |     .from('orders')
16 |     .update({ status: 'failed' })
17 |     .eq('status', 'pending')
18 |     .lt('created_at', cutoff)
19 | 
20 |   if (error) return NextResponse.json({ error: error.message }, { status: 500 })
21 | 
22 |   return NextResponse.json({
23 |     success: true,
24 |     expiredOrders: count ?? 0,
25 |     timestamp: new Date().toISOString(),
26 |   })
27 | }
28 |
```

### File: `apps/web/app/api/download/route.ts`

> 62 lines | 1.8 KB

```typescript
 1 | import { NextResponse } from 'next/server'
 2 | import { createClient } from '@/lib/supabase/server'
 3 | import { createServiceClient } from '@/lib/supabase/service'
 4 | import { getDownloadUrl } from '@/lib/r2'
 5 | import { downloadLimiter } from '@/lib/rate-limit'
 6 | 
 7 | export async function GET(request: Request) {
 8 |   const supabase = await createClient()
 9 |   const { data: { user } } = await supabase.auth.getUser()
10 | 
11 |   if (!user) {
12 |     return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
13 |   }
14 | 
15 |   const { searchParams } = new URL(request.url)
16 |   const productId = searchParams.get('productId')
17 | 
18 |   if (!productId) {
19 |     return NextResponse.json({ error: 'Missing productId' }, { status: 400 })
20 |   }
21 | 
22 |   // Rate limit
23 |   const { success } = await downloadLimiter.limit(user.id)
24 |   if (!success) {
25 |     return NextResponse.json(
26 |       { error: 'Download rate limit exceeded. Try again later.' },
27 |       { status: 429 }
28 |     )
29 |   }
30 | 
31 |   const service = createServiceClient()
32 | 
33 |   // Atomically claim the download using the DB function
34 |   const { data, error } = await service.rpc('claim_download', {
35 |     p_user_id: user.id,
36 |     p_product_id: productId,
37 |   })
38 | 
39 |   if (error) {
40 |     if (error.message.includes('not_purchased')) {
41 |       return NextResponse.json({ error: 'You have not purchased this product.' }, { status: 403 })
42 |     }
43 |     if (error.message.includes('limit_exceeded')) {
44 |       return NextResponse.json(
45 |         { error: 'Download limit reached for this product.' },
46 |         { status: 403 }
47 |       )
48 |     }
49 |     return NextResponse.json({ error: 'Download failed.' }, { status: 500 })
50 |   }
51 | 
52 |   const r2Key = data?.[0]?.r2_key
53 |   if (!r2Key) {
54 |     return NextResponse.json({ error: 'File not found.' }, { status: 404 })
55 |   }
56 | 
57 |   const downloadUrl = await getDownloadUrl(r2Key, 60)
58 | 
59 |   // Redirect directly to the signed R2 URL
60 |   return NextResponse.redirect(downloadUrl)
61 | }
62 |
```

### File: `apps/web/app/api/health/route.ts`

> 26 lines | 0.6 KB

```typescript
 1 | import { NextResponse } from 'next/server'
 2 | import { createServiceClient } from '@/lib/supabase/service'
 3 | 
 4 | export async function GET() {
 5 |   const checks: Record<string, 'ok' | 'error'> = {}
 6 | 
 7 |   try {
 8 |     const service = createServiceClient()
 9 |     await service.from('profiles').select('id').limit(1)
10 |     checks.database = 'ok'
11 |   } catch {
12 |     checks.database = 'error'
13 |   }
14 | 
15 |   const allOk = Object.values(checks).every((v) => v === 'ok')
16 | 
17 |   return NextResponse.json(
18 |     {
19 |       status: allOk ? 'ok' : 'degraded',
20 |       checks,
21 |       timestamp: new Date().toISOString(),
22 |     },
23 |     { status: allOk ? 200 : 503 }
24 |   )
25 | }
26 |
```

### File: `apps/web/app/api/products/route.ts`

> 121 lines | 3.3 KB

```typescript
  1 | import { requireAdmin } from '@/lib/supabase/admin-guard'
  2 | import { createServiceClient } from '@/lib/supabase/service'
  3 | import { NextResponse } from 'next/server'
  4 | 
  5 | export async function GET() {
  6 |   const { errorResponse } = await requireAdmin()
  7 |   if (errorResponse) return errorResponse
  8 | 
  9 |   const service = createServiceClient()
 10 |   const { data, error } = await service
 11 |     .from('products')
 12 |     .select('*')
 13 |     .order('created_at', { ascending: false })
 14 | 
 15 |   if (error) return NextResponse.json({ error: error.message }, { status: 500 })
 16 |   return NextResponse.json(data)
 17 | }
 18 | 
 19 | export async function POST(request: Request) {
 20 |   const { userId, errorResponse } = await requireAdmin()
 21 |   if (errorResponse) return errorResponse
 22 | 
 23 |   const body = await request.json()
 24 |   const {
 25 |     title, description, price, category, subcategory,
 26 |     tags, features, r2_key, cover_r2_key, is_new,
 27 |     is_sale, discount, status,
 28 |   } = body
 29 | 
 30 |   if (!title || !description || !price || !category || !r2_key) {
 31 |     return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
 32 |   }
 33 | 
 34 |   const service = createServiceClient()
 35 |   const { data, error } = await service
 36 |     .from('products')
 37 |     .insert({
 38 |       title, description, price, category,
 39 |       subcategory: subcategory || null,
 40 |       tags: tags ?? [],
 41 |       features: features ?? [],
 42 |       r2_key,
 43 |       cover_r2_key: cover_r2_key || null,
 44 |       is_new: is_new ?? false,
 45 |       is_sale: is_sale ?? false,
 46 |       discount: discount ?? 0,
 47 |       status: status ?? 'active',
 48 |     })
 49 |     .select()
 50 |     .single()
 51 | 
 52 |   if (error) return NextResponse.json({ error }, { status: 500 })
 53 | 
 54 |   await service.rpc('insert_audit_log', {
 55 |     p_actor_id: userId,
 56 |     p_action: 'product_created',
 57 |     p_target_type: 'product',
 58 |     p_target_id: data.id,
 59 |     p_metadata: { title },
 60 |   })
 61 | 
 62 |   return NextResponse.json(data, { status: 201 })
 63 | }
 64 | 
 65 | export async function PATCH(request: Request) {
 66 |   const { userId, errorResponse } = await requireAdmin()
 67 |   if (errorResponse) return errorResponse
 68 | 
 69 |   const body = await request.json()
 70 |   const { id, ...updates } = body
 71 | 
 72 |   if (!id) return NextResponse.json({ error: 'Missing product id' }, { status: 400 })
 73 | 
 74 |   const service = createServiceClient()
 75 |   const { data, error } = await service
 76 |     .from('products')
 77 |     .update(updates)
 78 |     .eq('id', id)
 79 |     .select()
 80 |     .single()
 81 | 
 82 |   if (error) return NextResponse.json({ error }, { status: 500 })
 83 | 
 84 |   await service.rpc('insert_audit_log', {
 85 |     p_actor_id: userId,
 86 |     p_action: 'product_updated',
 87 |     p_target_type: 'product',
 88 |     p_target_id: id,
 89 |     p_metadata: updates,
 90 |   })
 91 | 
 92 |   return NextResponse.json(data)
 93 | }
 94 | 
 95 | export async function DELETE(request: Request) {
 96 |   const { userId, errorResponse } = await requireAdmin()
 97 |   if (errorResponse) return errorResponse
 98 | 
 99 |   const { searchParams } = new URL(request.url)
100 |   const id = searchParams.get('id')
101 |   if (!id) return NextResponse.json({ error: 'Missing product id' }, { status: 400 })
102 | 
103 |   const service = createServiceClient()
104 |   // Soft delete — set status to inactive
105 |   const { error } = await service
106 |     .from('products')
107 |     .update({ status: 'inactive' })
108 |     .eq('id', id)
109 | 
110 |   if (error) return NextResponse.json({ error }, { status: 500 })
111 | 
112 |   await service.rpc('insert_audit_log', {
113 |     p_actor_id: userId,
114 |     p_action: 'product_deactivated',
115 |     p_target_type: 'product',
116 |     p_target_id: id,
117 |   })
118 | 
119 |   return NextResponse.json({ success: true })
120 | }
121 |
```

### File: `apps/web/app/api/upload/route.ts`

> 49 lines | 1.5 KB

```typescript
 1 | import { requireAdmin } from '@/lib/supabase/admin-guard'
 2 | import { validateUpload, getUploadUrl } from '@/lib/r2'
 3 | import { uploadLimiter } from '@/lib/rate-limit'
 4 | import { createServiceClient } from '@/lib/supabase/service'
 5 | import { NextResponse } from 'next/server'
 6 | import { randomUUID } from 'crypto'
 7 | 
 8 | export async function POST(request: Request) {
 9 |   const { userId, errorResponse } = await requireAdmin()
10 |   if (errorResponse) return errorResponse
11 | 
12 |   // Rate limit
13 |   const { success } = await uploadLimiter.limit(userId!)
14 |   if (!success) {
15 |     return NextResponse.json({ error: 'Upload rate limit exceeded' }, { status: 429 })
16 |   }
17 | 
18 |   const body = await request.json()
19 |   const { contentType, size, uploadType } = body as {
20 |     contentType: string
21 |     size: number
22 |     uploadType: 'template' | 'cover'
23 |   }
24 | 
25 |   if (!['template', 'cover'].includes(uploadType)) {
26 |     return NextResponse.json({ error: 'Invalid uploadType' }, { status: 400 })
27 |   }
28 | 
29 |   const validation = validateUpload(uploadType, contentType, size)
30 |   if (!validation.valid) {
31 |     return NextResponse.json({ error: validation.error }, { status: 400 })
32 |   }
33 | 
34 |   const ext = uploadType === 'cover' ? contentType.split('/')[1] : 'zip'
35 |   const key = `${uploadType}s/${randomUUID()}.${ext}`
36 |   const uploadUrl = await getUploadUrl(key, contentType)
37 | 
38 |   // Log the upload action
39 |   const service = createServiceClient()
40 |   await service.rpc('insert_audit_log', {
41 |     p_actor_id: userId,
42 |     p_action: 'upload_initiated',
43 |     p_target_type: uploadType,
44 |     p_target_id: key,
45 |   })
46 | 
47 |   return NextResponse.json({ uploadUrl, key })
48 | }
49 |
```

### File: `apps/web/app/api/verify-payment/route.ts`

> 83 lines | 2.5 KB

```typescript
 1 | import { NextResponse } from 'next/server'
 2 | import { createClient } from '@/lib/supabase/server'
 3 | import { createServiceClient } from '@/lib/supabase/service'
 4 | import { createHmac } from 'crypto'
 5 | 
 6 | export async function POST(request: Request) {
 7 |   const supabase = await createClient()
 8 |   const { data: { user } } = await supabase.auth.getUser()
 9 | 
10 |   if (!user) {
11 |     return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
12 |   }
13 | 
14 |   const body = await request.json()
15 |   const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = body
16 | 
17 |   const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
18 |   if (!orderId || !uuidRegex.test(orderId)) {
19 |     return NextResponse.json({ error: 'Invalid order ID format' }, { status: 400 })
20 |   }
21 | 
22 |   // Verify Razorpay signature
23 |   const expectedSignature = createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
24 |     .update(`${razorpayOrderId}|${razorpayPaymentId}`)
25 |     .digest('hex')
26 | 
27 |   if (expectedSignature !== razorpaySignature) {
28 |     return NextResponse.json({ error: 'Invalid payment signature' }, { status: 400 })
29 |   }
30 | 
31 |   const service = createServiceClient()
32 | 
33 |   // Verify the order belongs to this user
34 |   const { data: order } = await service
35 |     .from('orders')
36 |     .select('*')
37 |     .eq('id', orderId)
38 |     .eq('user_id', user.id)
39 |     .single()
40 | 
41 |   if (!order) {
42 |     return NextResponse.json({ error: 'Order not found' }, { status: 404 })
43 |   }
44 | 
45 |   if (order.status === 'completed') {
46 |     return NextResponse.json({ success: true, alreadyCompleted: true })
47 |   }
48 | 
49 |   // Update order to completed — trigger will create user_purchases
50 |   const { error } = await service
51 |     .from('orders')
52 |     .update({
53 |       status: 'completed',
54 |       razorpay_payment_id: razorpayPaymentId,
55 |     })
56 |     .eq('id', orderId)
57 | 
58 |   if (error) {
59 |     return NextResponse.json({ error: 'Failed to update order' }, { status: 500 })
60 |   }
61 | 
62 |   // Fetch order items to send confirmation email
63 |   const { data: orderItems } = await service
64 |     .from('order_items')
65 |     .select('product_name, price, quantity')
66 |     .eq('order_id', orderId)
67 | 
68 |   // Send confirmation email (non-blocking)
69 |   const { sendPurchaseConfirmation } = await import('@/lib/email')
70 |   sendPurchaseConfirmation({
71 |     to: user.email!,
72 |     orderId,
73 |     items: (orderItems ?? []).map((item: any) => ({
74 |       product_name: item.product_name,
75 |       price: Number(item.price),
76 |       quantity: Number(item.quantity),
77 |     })),
78 |     total: Number(order.amount),
79 |   }).catch((err) => console.error('Email send error:', err))
80 | 
81 |   return NextResponse.json({ success: true })
82 | }
83 |
```

### File: `apps/web/app/api/webhooks/razorpay/route.ts`

> 56 lines | 1.6 KB

```typescript
 1 | import { NextResponse } from 'next/server'
 2 | import { createServiceClient } from '@/lib/supabase/service'
 3 | import { createHmac } from 'crypto'
 4 | 
 5 | export async function POST(request: Request) {
 6 |   // Read raw body as text BEFORE parsing — signature verification requires raw body
 7 |   const rawBody = await request.text()
 8 |   const signature = request.headers.get('x-razorpay-signature') ?? ''
 9 | 
10 |   const expectedSignature = createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET!)
11 |     .update(rawBody)
12 |     .digest('hex')
13 | 
14 |   if (expectedSignature !== signature) {
15 |     return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
16 |   }
17 | 
18 |   const event = JSON.parse(rawBody)
19 |   const service = createServiceClient()
20 | 
21 |   if (event.event === 'payment.captured') {
22 |     const paymentEntity = event.payload.payment.entity
23 |     const razorpayOrderId = paymentEntity.order_id
24 |     const razorpayPaymentId = paymentEntity.id
25 | 
26 |     const { data: order } = await service
27 |       .from('orders')
28 |       .select('id, status')
29 |       .eq('razorpay_order_id', razorpayOrderId)
30 |       .maybeSingle()
31 | 
32 |     if (order && order.status !== 'completed') {
33 |       await service
34 |         .from('orders')
35 |         .update({
36 |           status: 'completed',
37 |           razorpay_payment_id: razorpayPaymentId,
38 |         })
39 |         .eq('id', order.id)
40 |     }
41 |   }
42 | 
43 |   if (event.event === 'payment.failed') {
44 |     const paymentEntity = event.payload.payment.entity
45 |     const razorpayOrderId = paymentEntity.order_id
46 | 
47 |     await service
48 |       .from('orders')
49 |       .update({ status: 'failed' })
50 |       .eq('razorpay_order_id', razorpayOrderId)
51 |       .eq('status', 'pending')
52 |   }
53 | 
54 |   return NextResponse.json({ received: true })
55 | }
56 |
```

### File: `apps/web/app/auth/callback/route.ts`

> 41 lines | 1.4 KB

```typescript
 1 | import { NextResponse } from 'next/server'
 2 | import { createClient } from '@/lib/supabase/server'
 3 | import { createServiceClient } from '@/lib/supabase/service'
 4 | 
 5 | export async function GET(request: Request) {
 6 |   const { searchParams, origin } = new URL(request.url)
 7 |   const code = searchParams.get('code')
 8 |   const next = searchParams.get('next') ?? '/profile'
 9 | 
10 |   if (code) {
11 |     const supabase = await createClient()
12 |     const { data, error } = await supabase.auth.exchangeCodeForSession(code)
13 | 
14 |     if (!error && data.user) {
15 |       // Use service client to bypass RLS for role assignment
16 |       const service = createServiceClient()
17 |       const adminEmails = (process.env.ADMIN_EMAILS ?? '')
18 |         .split(',')
19 |         .map((e) => e.trim())
20 |         .filter(Boolean)
21 | 
22 |       if (adminEmails.includes(data.user.email ?? '')) {
23 |         await service
24 |           .from('profiles')
25 |           .update({ role: 'admin' })
26 |           .eq('id', data.user.id)
27 |       }
28 | 
29 |       const forwardedHost = request.headers.get('x-forwarded-host')
30 |       if (process.env.NODE_ENV === 'development') {
31 |         return NextResponse.redirect(`${origin}${next}`)
32 |       } else if (forwardedHost) {
33 |         return NextResponse.redirect(`https://${forwardedHost}${next}`)
34 |       }
35 |       return NextResponse.redirect(`${origin}${next}`)
36 |     }
37 |   }
38 | 
39 |   return NextResponse.redirect(`${origin}/login?error=Could not authenticate user`)
40 | }
41 |
```

### File: `apps/web/app/cart/page.tsx`

> 270 lines | 12.8 KB

```tsx
  1 | "use client";
  2 | 
  3 | import React, { useState } from "react";
  4 | import { motion, AnimatePresence } from "motion/react";
  5 | import { FiTrash2, FiPlus, FiMinus, FiArrowLeft, FiShield, FiShoppingCart } from "react-icons/fi";
  6 | import Link from "next/link";
  7 | import { useRouter } from "next/navigation";
  8 | import { Button, buttonVariants } from "@/components/ui/button";
  9 | import { Separator } from "@/components/ui/separator";
 10 | import { cn } from "@/lib/utils";
 11 | import { useCart } from "@/lib/cart-context";
 12 | 
 13 | export default function CartPage() {
 14 |   const router = useRouter();
 15 |   const { items, updateQuantity, removeItem } = useCart();
 16 |   const [isCheckingOut, setIsCheckingOut] = useState(false);
 17 | 
 18 |   const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
 19 |   const platformFee = items.length > 0 ? 5 : 0;
 20 |   const total = subtotal + platformFee;
 21 | 
 22 |   const handleCheckout = async () => {
 23 |     setIsCheckingOut(true)
 24 |     try {
 25 |       const res = await fetch('/api/create-order', {
 26 |         method: 'POST',
 27 |         headers: { 'Content-Type': 'application/json' },
 28 |         body: JSON.stringify({
 29 |           items: items.map((i) => ({ productId: i.id, quantity: i.quantity })),
 30 |         }),
 31 |       })
 32 | 
 33 |       if (!res.ok) {
 34 |         const err = await res.json()
 35 |         alert(err.error || 'Failed to create order')
 36 |         setIsCheckingOut(false)
 37 |         return
 38 |       }
 39 | 
 40 |       const { orderId, razorpayOrderId, amount, currency, keyId } = await res.json()
 41 | 
 42 |       const rzp = new window.Razorpay({
 43 |         key: keyId,
 44 |         amount,
 45 |         currency,
 46 |         name: 'Solo Risk',
 47 |         description: 'Digital Assets Purchase',
 48 |         order_id: razorpayOrderId,
 49 |         handler: async (response) => {
 50 |           const verifyRes = await fetch('/api/verify-payment', {
 51 |             method: 'POST',
 52 |             headers: { 'Content-Type': 'application/json' },
 53 |             body: JSON.stringify({
 54 |               orderId,
 55 |               razorpayOrderId: response.razorpay_order_id,
 56 |               razorpayPaymentId: response.razorpay_payment_id,
 57 |               razorpaySignature: response.razorpay_signature,
 58 |             }),
 59 |           })
 60 |           if (verifyRes.ok) {
 61 |             router.push(`/order/confirmation?orderId=${orderId}`)
 62 |           } else {
 63 |             alert('Payment verification failed. Contact support.')
 64 |           }
 65 |         },
 66 |         prefill: {},
 67 |         theme: { color: '#000000' },
 68 |         modal: {
 69 |           ondismiss: () => setIsCheckingOut(false),
 70 |         },
 71 |       })
 72 |       rzp.open()
 73 |     } catch (err) {
 74 |       console.error(err)
 75 |       setIsCheckingOut(false)
 76 |     }
 77 |   }
 78 | 
 79 |   return (
 80 |     <main className="min-h-screen bg-background pt-32 pb-20 px-6">
 81 |       <div className="container mx-auto max-w-7xl">
 82 |         <motion.div
 83 |            initial={{ opacity: 0, y: 10 }}
 84 |            animate={{ opacity: 1, y: 0 }}
 85 |            className="flex items-center gap-4 mb-12"
 86 |         >
 87 |           <Link href="/product" className="text-muted-foreground hover:text-foreground flex items-center gap-2 font-bold text-xs uppercase tracking-widest transition-colors">
 88 |             <FiArrowLeft /> Continue Shopping
 89 |           </Link>
 90 |         </motion.div>
 91 | 
 92 |         <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-16 uppercase leading-none">
 93 |           Your <span className="text-muted-foreground">Cart.</span>
 94 |         </h1>
 95 | 
 96 |         <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
 97 |           {/* Cart Content */}
 98 |           <div className="lg:col-span-8">
 99 |             {items.length === 0 ? (
100 |               <motion.div 
101 |                 initial={{ opacity: 0, y: 20 }}
102 |                 animate={{ opacity: 1, y: 0 }}
103 |                 className="py-24 md:py-32 text-center bg-secondary/5 border border-border/40 border-dashed rounded-[3rem] px-6"
104 |               >
105 |                 <div className="relative inline-block mb-10">
106 |                   <div className="size-24 rounded-full bg-secondary/20 flex items-center justify-center mx-auto relative z-10 transition-transform group-hover:scale-110">
107 |                     <FiShoppingCart className="size-10 text-muted-foreground" />
108 |                   </div>
109 |                   <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
110 |                 </div>
111 |                 <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-4 uppercase">Your space is <span className="text-muted-foreground">Empty.</span></h3>
112 |                 <p className="text-muted-foreground font-medium mb-12 max-w-md mx-auto leading-relaxed">
113 |                   Discover premium digital assets to accelerate your next project. Our marketplace is filled with high-quality kits waiting for you.
114 |                 </p>
115 |                 <Link 
116 |                   href="/product" 
117 |                   className={cn(
118 |                     buttonVariants({ size: "lg" }), 
119 |                     "h-16 px-12 rounded-2xl font-black uppercase tracking-tight shadow-xl shadow-primary/20 hover:scale-105 transition-all"
120 |                   )}
121 |                 >
122 |                   Explore Showcase
123 |                 </Link>
124 |                 
125 |                 <div className="mt-16 pt-16 border-t border-border/20 grid grid-cols-1 sm:grid-cols-3 gap-8">
126 |                    <div className="flex flex-col items-center">
127 |                       <div className="h-1 bg-primary/20 w-12 rounded-full mb-4" />
128 |                       <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Instant Delivery</p>
129 |                    </div>
130 |                    <div className="flex flex-col items-center">
131 |                       <div className="h-1 bg-primary/20 w-12 rounded-full mb-4" />
132 |                       <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Premium Code</p>
133 |                    </div>
134 |                    <div className="flex flex-col items-center">
135 |                       <div className="h-1 bg-primary/20 w-12 rounded-full mb-4" />
136 |                       <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Lifetime Access</p>
137 |                    </div>
138 |                 </div>
139 |               </motion.div>
140 |             ) : (
141 |               <div className="space-y-8">
142 |                 <AnimatePresence mode="popLayout">
143 |                   {items.map((item) => (
144 |                     <motion.div
145 |                       key={`cart-item-${item.id}`}
146 |                       layout
147 |                       initial={{ opacity: 0, x: -20 }}
148 |                       animate={{ opacity: 1, x: 0 }}
149 |                       exit={{ opacity: 0, x: 20 }}
150 |                       className="group p-8 md:p-10 border border-border/40 rounded-[2.5rem] bg-secondary/5 hover:bg-background transition-all hover:shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-8"
151 |                     >
152 |                       <div className="flex items-center gap-8">
153 |                         <div className="size-24 bg-card rounded-3xl flex items-center justify-center text-foreground/5 font-black text-4xl select-none group-hover:text-primary/10 transition-colors">
154 |                           SR
155 |                         </div>
156 |                         <div>
157 |                           <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">{item.category}</p>
158 |                           <h3 className="text-xl md:text-2xl font-black tracking-tighter mb-2">{item.title}</h3>
159 |                           <p className="text-lg font-bold">${item.price}</p>
160 |                         </div>
161 |                       </div>
162 | 
163 |                       <div className="flex items-center justify-between md:justify-end gap-10">
164 |                         <div className="flex items-center gap-2 bg-background border border-border/40 rounded-2xl p-1 shrink-0">
165 |                           <Button 
166 |                             variant="ghost" 
167 |                             size="icon" 
168 |                             className="size-10 rounded-xl"
169 |                             onClick={() => updateQuantity(item.id, -1)}
170 |                           >
171 |                             <FiMinus />
172 |                           </Button>
173 |                           <span className="w-10 text-center font-black text-lg">{item.quantity}</span>
174 |                           <Button 
175 |                             variant="ghost" 
176 |                             size="icon" 
177 |                             className="size-10 rounded-xl"
178 |                             onClick={() => updateQuantity(item.id, 1)}
179 |                           >
180 |                             <FiPlus />
181 |                           </Button>
182 |                         </div>
183 | 
184 |                         <div className="flex items-center gap-6">
185 |                            <div className="text-right hidden sm:block">
186 |                               <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Subtotal</p>
187 |                               <p className="text-xl font-black">${item.price * item.quantity}</p>
188 |                            </div>
189 |                            <Button 
190 |                             variant="ghost" 
191 |                             size="icon" 
192 |                             className="size-12 rounded-2xl text-muted-foreground hover:text-destructive hover:bg-destructive/10"
193 |                             onClick={() => removeItem(item.id)}
194 |                           >
195 |                             <FiTrash2 className="size-5" />
196 |                           </Button>
197 |                         </div>
198 |                       </div>
199 |                     </motion.div>
200 |                   ))}
201 |                 </AnimatePresence>
202 |               </div>
203 |             )}
204 |           </div>
205 | 
206 |           {/* Summary Sidebar */}
207 |           <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
208 |             <div className="bg-foreground text-background rounded-[3rem] p-10 md:p-12 border border-foreground">
209 |               <h2 className="text-3xl font-black mb-10 tracking-tighter uppercase">Summary</h2>
210 |               
211 |               <div className="space-y-6">
212 |                 <div className="flex justify-between font-bold text-lg">
213 |                   <span className="text-background/50">Subtotal</span>
214 |                   <span>${subtotal}</span>
215 |                 </div>
216 |                 <div className="flex justify-between font-bold text-lg">
217 |                   <span className="text-background/50">Platform Fee</span>
218 |                   <span>${platformFee}</span>
219 |                 </div>
220 |                 <Separator className="bg-background/20 my-8" />
221 |                 <div className="flex justify-between items-end">
222 |                   <div>
223 |                     <p className="text-xs font-bold uppercase tracking-widest text-background/50 mb-1">Total</p>
224 |                     <p className="text-5xl font-black tracking-tighter">${total}</p>
225 |                   </div>
226 |                   <span className="text-xs font-bold uppercase tracking-widest text-background/50 mb-2">USD</span>
227 |                 </div>
228 | 
229 |                 <div className="pt-10 space-y-4">
230 |                   <Button 
231 |                     onClick={handleCheckout}
232 |                     disabled={isCheckingOut || items.length === 0}
233 |                     className="w-full h-16 rounded-2xl bg-primary-foreground text-primary text-lg font-black uppercase tracking-tight hover:scale-[1.02] transition-all disabled:opacity-50 disabled:scale-100"
234 |                   >
235 |                     {isCheckingOut ? (
236 |                       <motion.div
237 |                         animate={{ rotate: 360 }}
238 |                         transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
239 |                         className="size-6 border-b-2 border-primary rounded-full"
240 |                       />
241 |                     ) : (
242 |                       "Checkout Now"
243 |                     )}
244 |                   </Button>
245 |                   <div className="flex items-center justify-center gap-2 text-background/40">
246 |                     <FiShield className="size-4" />
247 |                     <span className="text-[10px] font-bold uppercase tracking-widest">Secured by Stripe Architecture</span>
248 |                   </div>
249 |                 </div>
250 |               </div>
251 |             </div>
252 | 
253 |             <div className="mt-8 p-10 border border-border/40 rounded-[2.5rem] bg-secondary/5">
254 |               <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Promo Code</p>
255 |               <div className="flex gap-2">
256 |                 <input 
257 |                   type="text" 
258 |                   placeholder="CODE"
259 |                   className="bg-background border border-border/40 rounded-xl px-4 py-3 text-sm font-bold uppercase w-full outline-none focus:border-primary transition-colors"
260 |                 />
261 |                 <Button variant="outline" className="rounded-xl px-6 h-auto font-bold h-12">Apply</Button>
262 |               </div>
263 |             </div>
264 |           </div>
265 |         </div>
266 |       </div>
267 |     </main>
268 |   );
269 | }
270 |
```

### File: `apps/web/app/login/page.tsx`

> 140 lines | 5.0 KB

```tsx
  1 | 'use client'
  2 | 
  3 | import React, { useState, useEffect, Suspense } from 'react'
  4 | import { motion } from 'motion/react'
  5 | import { FcGoogle } from 'react-icons/fc'
  6 | import { Button } from '@/components/ui/button'
  7 | import Link from 'next/link'
  8 | import { useSearchParams } from 'next/navigation'
  9 | import { createClient } from '@/lib/supabase/client'
 10 | import { X } from 'lucide-react'
 11 | 
 12 | function LoginContent() {
 13 |   const [isLoading, setIsLoading] = useState(false)
 14 |   const [error, setError] = useState<string | null>(null)
 15 |   const [message, setMessage] = useState<string | null>(null)
 16 |   const searchParams = useSearchParams()
 17 |   const supabase = createClient()
 18 | 
 19 |   useEffect(() => {
 20 |     const urlError = searchParams.get('error')
 21 |     if (urlError) setError(urlError)
 22 |     const urlMsg = searchParams.get('message')
 23 |     if (urlMsg) setMessage(urlMsg)
 24 |   }, [searchParams])
 25 | 
 26 |   const handleGoogleLogin = async () => {
 27 |     setIsLoading(true)
 28 |     setError(null)
 29 |     try {
 30 |       const next = searchParams.get('next') ?? '/profile'
 31 |       const { error } = await supabase.auth.signInWithOAuth({
 32 |         provider: 'google',
 33 |         options: {
 34 |           redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
 35 |         },
 36 |       })
 37 |       if (error) throw error
 38 |     } catch (err: any) {
 39 |       setError(err.message || 'An error occurred during Google login')
 40 |       setIsLoading(false)
 41 |     }
 42 |   }
 43 | 
 44 |   return (
 45 |     <main className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
 46 |       <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent -z-10" />
 47 | 
 48 |       <motion.div
 49 |         initial={{ opacity: 0, scale: 0.95 }}
 50 |         animate={{ opacity: 1, scale: 1 }}
 51 |         transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
 52 |         className="w-full max-w-lg"
 53 |       >
 54 |         <div className="bg-background border border-border/40 rounded-[2.5rem] shadow-2xl p-8 md:p-12 relative overflow-hidden">
 55 |           <Link
 56 |             href="/"
 57 |             className="absolute top-6 right-6 p-2 rounded-full hover:bg-secondary/20 transition-colors text-muted-foreground hover:text-foreground z-10"
 58 |           >
 59 |             <X className="size-6" />
 60 |           </Link>
 61 | 
 62 |           <div className="text-center mb-10">
 63 |             <Link href="/" className="inline-block text-2xl font-black tracking-tighter mb-4">
 64 |               SOLO RISK
 65 |             </Link>
 66 |             <h1 className="text-3xl font-black tracking-tighter uppercase mb-2">Welcome Back</h1>
 67 |             <p className="text-muted-foreground font-medium">Elevate your digital presence.</p>
 68 |           </div>
 69 | 
 70 |           {error && (
 71 |             <motion.div
 72 |               initial={{ opacity: 0, height: 0 }}
 73 |               animate={{ opacity: 1, height: 'auto' }}
 74 |               className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-[10px] font-black uppercase tracking-widest text-center"
 75 |             >
 76 |               {error}
 77 |             </motion.div>
 78 |           )}
 79 | 
 80 |           {message && (
 81 |             <motion.div
 82 |               initial={{ opacity: 0, height: 0 }}
 83 |               animate={{ opacity: 1, height: 'auto' }}
 84 |               className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest text-center"
 85 |             >
 86 |               {message}
 87 |             </motion.div>
 88 |           )}
 89 | 
 90 |           <Button
 91 |             onClick={handleGoogleLogin}
 92 |             variant="outline"
 93 |             className="w-full h-14 rounded-xl border-border/40 font-bold gap-3 flex items-center justify-center hover:bg-secondary/10 transition-all active:scale-[0.98] focus:ring-2 focus:ring-primary/20"
 94 |             disabled={isLoading}
 95 |           >
 96 |             {isLoading ? (
 97 |               <motion.div
 98 |                 animate={{ rotate: 360 }}
 99 |                 transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
100 |                 className="size-4 border-b-2 border-foreground rounded-full"
101 |               />
102 |             ) : (
103 |               <>
104 |                 <FcGoogle className="size-5" />
105 |                 <span className="text-sm">Continue with Google</span>
106 |               </>
107 |             )}
108 |           </Button>
109 | 
110 |           <p className="mt-10 text-center text-xs font-medium text-muted-foreground">
111 |             By continuing, you agree to Solo Risk&apos;s{' '}
112 |             <Link href="#" className="text-foreground hover:underline">
113 |               Terms of Service
114 |             </Link>{' '}
115 |             and{' '}
116 |             <Link href="#" className="text-foreground hover:underline">
117 |               Privacy Policy
118 |             </Link>
119 |             .
120 |           </p>
121 |         </div>
122 |       </motion.div>
123 |     </main>
124 |   )
125 | }
126 | 
127 | export default function LoginPage() {
128 |   return (
129 |     <Suspense
130 |       fallback={
131 |         <div className="min-h-screen flex items-center justify-center">
132 |           <div className="size-8 border-b-2 border-primary rounded-full animate-spin" />
133 |         </div>
134 |       }
135 |     >
136 |       <LoginContent />
137 |     </Suspense>
138 |   )
139 | }
140 |
```

### File: `apps/web/app/order/confirmation/order-confirmation-client.tsx`

> 175 lines | 7.7 KB

```tsx
  1 | 'use client'
  2 | 
  3 | import React from 'react'
  4 | import { motion } from 'motion/react'
  5 | import { FiCheckCircle, FiPackage, FiTruck, FiCalendar, FiArrowRight, FiDownload } from 'react-icons/fi'
  6 | import Link from 'next/link'
  7 | import { Button } from '@/components/ui/button'
  8 | import { Separator } from '@/components/ui/separator'
  9 | import { formatDate, formatCurrency } from '@/lib/utils'
 10 | 
 11 | export default function OrderConfirmationClient({ order }: { order: any }) {
 12 |   return (
 13 |     <main className="min-h-screen bg-background pt-32 pb-20 px-6">
 14 |       <div className="container mx-auto max-w-4xl">
 15 |         <motion.div
 16 |           initial={{ opacity: 0, scale: 0.95 }}
 17 |           animate={{ opacity: 1, scale: 1 }}
 18 |           transition={{ duration: 0.5 }}
 19 |           className="text-center mb-16"
 20 |         >
 21 |           <div className="relative inline-block mb-8">
 22 |             <motion.div
 23 |               initial={{ scale: 0 }}
 24 |               animate={{ scale: 1 }}
 25 |               transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
 26 |               className="size-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto"
 27 |             >
 28 |               <FiCheckCircle className="size-12 text-primary" />
 29 |             </motion.div>
 30 |             <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full -z-10" />
 31 |           </div>
 32 |           <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4">
 33 |             Payment <span className="text-primary">Successful.</span>
 34 |           </h1>
 35 |           <p className="text-muted-foreground font-medium text-lg max-w-xl mx-auto leading-relaxed">
 36 |             Your order has been confirmed. Download your assets from your profile.
 37 |           </p>
 38 |         </motion.div>
 39 | 
 40 |         <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
 41 |           <div className="md:col-span-8 space-y-6">
 42 |             <motion.div
 43 |               initial={{ opacity: 0, x: -20 }}
 44 |               animate={{ opacity: 1, x: 0 }}
 45 |               transition={{ delay: 0.3 }}
 46 |               className="bg-secondary/5 border border-border/40 rounded-[2.5rem] p-8 md:p-10"
 47 |             >
 48 |               <h2 className="text-xl font-black uppercase tracking-tight mb-8 flex items-center gap-3">
 49 |                 <FiPackage className="text-primary" /> Order Summary
 50 |               </h2>
 51 |               <div className="space-y-6">
 52 |                 {order.order_items.map((item: any) => (
 53 |                   <div key={item.id} className="flex justify-between items-center">
 54 |                     <div className="flex gap-4">
 55 |                       <div className="size-12 bg-background border border-border/40 rounded-xl flex items-center justify-center font-black text-xs text-muted-foreground">
 56 |                         SR
 57 |                       </div>
 58 |                       <div>
 59 |                         <p className="font-bold">{item.product_name}</p>
 60 |                         {item.quantity > 1 && (
 61 |                           <p className="text-xs text-muted-foreground uppercase tracking-widest">
 62 |                             Qty: {item.quantity}
 63 |                           </p>
 64 |                         )}
 65 |                       </div>
 66 |                     </div>
 67 |                     <p className="font-black">{formatCurrency(item.price * item.quantity)}</p>
 68 |                   </div>
 69 |                 ))}
 70 |                 <Separator className="bg-border/40 my-6" />
 71 |                 <div className="space-y-4">
 72 |                   <div className="flex justify-between text-sm font-medium">
 73 |                     <span className="text-muted-foreground">Subtotal</span>
 74 |                     <span>{formatCurrency(order.amount - 5)}</span>
 75 |                   </div>
 76 |                   <div className="flex justify-between text-sm font-medium">
 77 |                     <span className="text-muted-foreground">Platform Fee</span>
 78 |                     <span>{formatCurrency(5)}</span>
 79 |                   </div>
 80 |                   <div className="flex justify-between text-xl font-black pt-4">
 81 |                     <span>Total Amount</span>
 82 |                     <span className="text-primary">{formatCurrency(order.amount)}</span>
 83 |                   </div>
 84 |                 </div>
 85 |               </div>
 86 |             </motion.div>
 87 | 
 88 |             <motion.div
 89 |               initial={{ opacity: 0, x: -20 }}
 90 |               animate={{ opacity: 1, x: 0 }}
 91 |               transition={{ delay: 0.4 }}
 92 |               className="bg-secondary/20 rounded-[2rem] p-8 flex flex-col sm:flex-row justify-between items-center gap-6"
 93 |             >
 94 |               <div className="flex items-center gap-4">
 95 |                 <div className="size-12 rounded-2xl bg-foreground text-background flex items-center justify-center">
 96 |                   <FiDownload className="size-6" />
 97 |                 </div>
 98 |                 <div>
 99 |                   <h3 className="font-black uppercase text-xs tracking-widest mb-1">
100 |                     Download Assets
101 |                   </h3>
102 |                   <p className="text-sm text-muted-foreground font-medium">
103 |                     Access your files in your profile dashboard.
104 |                   </p>
105 |                 </div>
106 |               </div>
107 |               <Link href="/profile">
108 |                 <Button
109 |                   variant="outline"
110 |                   className="rounded-xl font-bold uppercase tracking-tight py-6 px-8 border-foreground hover:bg-foreground hover:text-background transition-all"
111 |                 >
112 |                   Go to Downloads
113 |                 </Button>
114 |               </Link>
115 |             </motion.div>
116 |           </div>
117 | 
118 |           <div className="md:col-span-4 space-y-6">
119 |             <motion.div
120 |               initial={{ opacity: 0, x: 20 }}
121 |               animate={{ opacity: 1, x: 0 }}
122 |               transition={{ delay: 0.5 }}
123 |               className="bg-foreground text-background rounded-[2.5rem] p-8"
124 |             >
125 |               <div className="space-y-8">
126 |                 <div>
127 |                   <p className="text-[10px] font-black uppercase tracking-widest text-background/50 mb-2">
128 |                     Order ID
129 |                   </p>
130 |                   <p className="font-black tracking-tight text-sm font-mono">
131 |                     {order.id.slice(0, 8).toUpperCase()}
132 |                   </p>
133 |                 </div>
134 |                 <div>
135 |                   <p className="text-[10px] font-black uppercase tracking-widest text-background/50 mb-2">
136 |                     Order Date
137 |                   </p>
138 |                   <p className="font-black tracking-tight">{formatDate(order.created_at)}</p>
139 |                 </div>
140 |                 <div>
141 |                   <p className="text-[10px] font-black uppercase tracking-widest text-background/50 mb-2 flex items-center gap-1">
142 |                     <FiCalendar className="size-3" /> Delivery
143 |                   </p>
144 |                   <p className="font-black tracking-tight text-primary">Instant via email</p>
145 |                 </div>
146 |                 <div>
147 |                   <p className="text-[10px] font-black uppercase tracking-widest text-background/50 mb-2 flex items-center gap-1">
148 |                     <FiTruck className="size-3" /> Method
149 |                   </p>
150 |                   <p className="font-black tracking-tight uppercase">Digital Transfer</p>
151 |                 </div>
152 |               </div>
153 |             </motion.div>
154 |           </div>
155 |         </div>
156 | 
157 |         <motion.div
158 |           initial={{ opacity: 0, y: 20 }}
159 |           animate={{ opacity: 1, y: 0 }}
160 |           transition={{ delay: 0.7 }}
161 |           className="mt-16 text-center"
162 |         >
163 |           <Link
164 |             href="/product"
165 |             className="inline-flex items-center gap-3 text-sm font-black uppercase tracking-widest hover:text-primary transition-colors group"
166 |           >
167 |             <FiArrowRight className="rotate-180 group-hover:-translate-x-2 transition-transform" />
168 |             Back to Marketplace
169 |           </Link>
170 |         </motion.div>
171 |       </div>
172 |     </main>
173 |   )
174 | }
175 |
```

### File: `apps/web/app/order/confirmation/page.tsx`

> 31 lines | 0.9 KB

```tsx
 1 | import { redirect } from 'next/navigation'
 2 | import { createClient } from '@/lib/supabase/server'
 3 | import OrderConfirmationClient from './order-confirmation-client'
 4 | 
 5 | export default async function OrderConfirmationPage({
 6 |   searchParams,
 7 | }: {
 8 |   searchParams: Promise<{ orderId?: string }>
 9 | }) {
10 |   const { orderId } = await searchParams
11 | 
12 |   const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
13 |   if (!orderId || !uuidRegex.test(orderId)) redirect('/product')
14 | 
15 |   const supabase = await createClient()
16 |   const { data: { user } } = await supabase.auth.getUser()
17 | 
18 |   if (!user) redirect('/login')
19 | 
20 |   const { data: order } = await supabase
21 |     .from('orders')
22 |     .select('*, order_items(*)')
23 |     .eq('id', orderId)
24 |     .eq('user_id', user.id)
25 |     .single()
26 | 
27 |   if (!order || order.status !== 'completed') redirect('/product')
28 | 
29 |   return <OrderConfirmationClient order={order} />
30 | }
31 |
```

### File: `apps/web/app/product/[id]/page.tsx`

> 226 lines | 9.7 KB

```tsx
  1 | import React from 'react'
  2 | import { notFound } from 'next/navigation'
  3 | import { FiArrowLeft, FiShield, FiTag, FiCpu, FiLayers } from 'react-icons/fi'
  4 | import Link from 'next/link'
  5 | import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
  6 | import { CATEGORIES } from '@/lib/data'
  7 | import { ProductActions } from '@/components/product-actions'
  8 | import { ReviewSection } from '@/components/review-section'
  9 | import { RecentlyViewedTracker } from '@/components/recently-viewed-tracker'
 10 | import { createClient } from '@/lib/supabase/server'
 11 | import Image from 'next/image'
 12 | 
 13 | export default async function ProductDetailPage({
 14 |   params,
 15 | }: {
 16 |   params: Promise<{ id: string }>
 17 | }) {
 18 |   const { id } = await params
 19 |   const supabase = await createClient()
 20 | 
 21 |   const { data: product } = await supabase
 22 |     .from('products')
 23 |     .select('*')
 24 |     .eq('id', id)
 25 |     .eq('status', 'active')
 26 |     .single()
 27 | 
 28 |   if (!product) notFound()
 29 | 
 30 |   const { data: relatedProducts } = await supabase
 31 |     .from('products')
 32 |     .select('*')
 33 |     .eq('status', 'active')
 34 |     .eq('category', product.category)
 35 |     .neq('id', product.id)
 36 |     .limit(3)
 37 | 
 38 |   const finalRelated = relatedProducts ?? []
 39 | 
 40 |   const coverUrl = product.cover_r2_key
 41 |     ? `/api/cover?key=${encodeURIComponent(product.cover_r2_key)}`
 42 |     : null
 43 | 
 44 |   return (
 45 |     <main className="min-h-screen bg-background pt-32 pb-20 px-6">
 46 |       <RecentlyViewedTracker productId={product.id} />
 47 |       <div className="container mx-auto max-w-7xl">
 48 |         <div className="mb-12">
 49 |           <Link
 50 |             href="/product"
 51 |             className="group flex items-center gap-2 text-muted-foreground hover:text-foreground font-bold text-xs uppercase tracking-widest transition-colors"
 52 |           >
 53 |             <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
 54 |             Back to Collection
 55 |           </Link>
 56 |         </div>
 57 | 
 58 |         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-32">
 59 |           {/* Visual Showcase */}
 60 |           <div className="relative">
 61 |             <div className="aspect-square bg-secondary/20 rounded-[3rem] border border-border/40 flex items-center justify-center relative overflow-hidden group">
 62 |               {coverUrl ? (
 63 |                 <Image
 64 |                   src={coverUrl}
 65 |                   alt={product.title}
 66 |                   fill
 67 |                   className="object-cover"
 68 |                   priority
 69 |                 />
 70 |               ) : (
 71 |                 <span className="text-[12rem] font-black text-foreground/5 select-none transition-transform duration-700 group-hover:scale-110">
 72 |                   SR
 73 |                 </span>
 74 |               )}
 75 |               {product.is_sale && (
 76 |                 <div className="absolute top-10 left-10 -rotate-12 group-hover:rotate-0 transition-transform z-10">
 77 |                   <span className="px-6 py-2 bg-red-500 text-white font-black text-sm uppercase tracking-widest rounded-xl shadow-2xl">
 78 |                     Special Offer
 79 |                   </span>
 80 |                 </div>
 81 |               )}
 82 |               <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
 83 |             </div>
 84 | 
 85 |             <div className="mt-8 flex flex-wrap gap-3">
 86 |               {product.tags?.map((tag: string, tIdx: number) => (
 87 |                 <span
 88 |                   key={`product-tag-${tag}-${tIdx}`}
 89 |                   className="px-4 py-2 rounded-xl bg-secondary text-foreground text-[10px] font-black uppercase tracking-widest border border-border/40 flex items-center gap-2"
 90 |                 >
 91 |                   <FiCpu className="size-3 text-primary" /> {tag}
 92 |                 </span>
 93 |               ))}
 94 |             </div>
 95 |           </div>
 96 | 
 97 |           {/* Product Info */}
 98 |           <div className="flex flex-col">
 99 |             <div>
100 |               <div className="flex items-center gap-4 mb-6 flex-wrap">
101 |                 <TooltipProvider>
102 |                   <Tooltip>
103 |                     <TooltipTrigger>
104 |                       <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest border border-primary/20 cursor-help">
105 |                         {product.category}
106 |                       </span>
107 |                     </TooltipTrigger>
108 |                     <TooltipContent className="bg-foreground text-background font-bold text-[10px] uppercase tracking-widest p-3">
109 |                       <p>{CATEGORIES.find((c) => c.name === product.category)?.description}</p>
110 |                     </TooltipContent>
111 |                   </Tooltip>
112 |                 </TooltipProvider>
113 |                 {product.is_new && (
114 |                   <span className="px-4 py-1.5 rounded-full bg-blue-500 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20">
115 |                     New Arrival
116 |                   </span>
117 |                 )}
118 |                 {product.is_sale && (
119 |                   <span className="px-4 py-1.5 rounded-full bg-red-500 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-500/20">
120 |                     Sale -{product.discount}%
121 |                   </span>
122 |                 )}
123 |                 {product.popularity > 110 && (
124 |                   <span className="px-4 py-1.5 rounded-full bg-amber-500 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-amber-500/20">
125 |                     Popular Choice
126 |                   </span>
127 |                 )}
128 |                 <span className="text-muted-foreground font-medium text-sm flex items-center gap-1">
129 |                   <FiTag className="size-3" /> Digital License
130 |                 </span>
131 |               </div>
132 | 
133 |               <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-none uppercase">
134 |                 {product.title}
135 |               </h1>
136 | 
137 |               <div className="flex items-baseline gap-4 mb-10 border-b border-border/40 pb-10">
138 |                 <span className="text-6xl font-black tracking-tighter text-foreground">
139 |                   ${product.price}
140 |                 </span>
141 |                 <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">
142 |                   USD One-Time Payment
143 |                 </span>
144 |               </div>
145 |             </div>
146 | 
147 |             <div className="space-y-12">
148 |               <div className="space-y-6">
149 |                 <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
150 |                   Overview
151 |                 </h3>
152 |                 <p className="text-xl text-muted-foreground leading-relaxed font-medium">
153 |                   {product.description}
154 |                 </p>
155 |               </div>
156 |               <div className="space-y-6">
157 |                 <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
158 |                   Premium Features
159 |                 </h3>
160 |                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
161 |                   {product.features?.map((feature: string, fIdx: number) => (
162 |                     <div
163 |                       key={`feat-${feature}-${fIdx}`}
164 |                       className="flex items-center gap-3 p-4 rounded-2xl bg-secondary/40 border border-border/20 group hover:border-primary/40 transition-colors"
165 |                     >
166 |                       <div className="size-8 rounded-xl bg-background flex items-center justify-center text-primary border border-border/40 group-hover:bg-primary group-hover:text-background transition-colors">
167 |                         <FiLayers className="size-4" />
168 |                       </div>
169 |                       <span className="font-bold text-sm">{feature}</span>
170 |                     </div>
171 |                   ))}
172 |                 </div>
173 |               </div>
174 |               <ProductActions product={product} />
175 |             </div>
176 |           </div>
177 |         </div>
178 | 
179 |         <ReviewSection productId={product.id} />
180 | 
181 |         {/* Related Products */}
182 |         <section className="border-t border-border/40 pt-20">
183 |           <div className="flex justify-between items-end mb-12">
184 |             <div>
185 |               <h2 className="text-3xl font-black tracking-tighter uppercase mb-2">
186 |                 Related Assets
187 |               </h2>
188 |               <p className="text-muted-foreground font-medium">
189 |                 Complement your project with these hand-picked assets.
190 |               </p>
191 |             </div>
192 |             <Link
193 |               href="/product"
194 |               className="hidden sm:flex items-center gap-2 font-bold text-xs uppercase tracking-widest hover:text-primary transition-colors"
195 |             >
196 |               Explore All <FiLayers className="size-4" />
197 |             </Link>
198 |           </div>
199 |           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
200 |             {finalRelated.map((p: any) => (
201 |               <Link
202 |                 key={`related-product-${p.id}`}
203 |                 href={`/product/${p.id}`}
204 |                 className="group p-8 border border-border/40 rounded-[2.5rem] bg-secondary/5 hover:bg-background transition-all hover:shadow-xl hover:border-primary/20"
205 |               >
206 |                 <div className="aspect-[4/3] bg-card rounded-2xl flex items-center justify-center text-foreground/5 font-black text-4xl mb-6 group-hover:text-primary/5 transition-colors">
207 |                   SR
208 |                 </div>
209 |                 <div className="flex justify-between items-start gap-4 mb-4">
210 |                   <h4 className="font-bold text-lg tracking-tight group-hover:text-primary transition-colors">
211 |                     {p.title}
212 |                   </h4>
213 |                   <span className="font-black text-xl">${p.price}</span>
214 |                 </div>
215 |                 <p className="text-muted-foreground text-xs font-medium line-clamp-2">
216 |                   {p.description}
217 |                 </p>
218 |               </Link>
219 |             ))}
220 |           </div>
221 |         </section>
222 |       </div>
223 |     </main>
224 |   )
225 | }
226 |
```

### File: `apps/web/app/product/page.tsx`

> 85 lines | 3.1 KB

```tsx
 1 | import React, { Suspense } from 'react'
 2 | import { createClient } from '@/lib/supabase/server'
 3 | import { ProductFilterSidebar } from '@/components/product-filter-sidebar'
 4 | import { ProductSearchSort } from '@/components/product-search-sort'
 5 | import { ProductList } from '@/components/product-list'
 6 | import { RecentlyViewedList } from '@/components/recently-viewed-list'
 7 | import { SkeletonCard } from '@/components/skeleton-card'
 8 | 
 9 | const ITEMS_PER_PAGE = 6
10 | 
11 | export default async function ProductPage({
12 |   searchParams,
13 | }: {
14 |   searchParams: Promise<{ [key: string]: string | string[] | undefined }>
15 | }) {
16 |   const params = await searchParams
17 |   const selectedCategory = (params.category as string) || 'All'
18 |   const selectedSubcategory = (params.subcategory as string) || 'All'
19 |   const sortBy = (params.sort as string) || 'newest'
20 |   const searchQuery = (params.q as string) || ''
21 |   const currentPage = parseInt((params.page as string) || '1')
22 | 
23 |   const supabase = await createClient()
24 |   let query = supabase
25 |     .from('products')
26 |     .select('*')
27 |     .eq('status', 'active')
28 | 
29 |   if (selectedCategory !== 'All') {
30 |     query = query.eq('category', selectedCategory)
31 |   }
32 |   if (
33 |     selectedCategory === 'Website' &&
34 |     selectedSubcategory !== 'All'
35 |   ) {
36 |     query = query.eq('subcategory', selectedSubcategory)
37 |   }
38 |   if (searchQuery) {
39 |     query = query.or(
40 |       `title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`
41 |     )
42 |   }
43 | 
44 |   if (sortBy === 'price_asc') query = query.order('price', { ascending: true })
45 |   else if (sortBy === 'price_desc') query = query.order('price', { ascending: false })
46 |   else if (sortBy === 'popularity') query = query.order('popularity', { ascending: false })
47 |   else query = query.order('created_at', { ascending: false })
48 | 
49 |   const { data: allProducts } = await query
50 |   const products = allProducts ?? []
51 | 
52 |   const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE)
53 |   const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
54 |   const paginatedProducts = products.slice(startIndex, startIndex + ITEMS_PER_PAGE)
55 | 
56 |   return (
57 |     <main className="relative w-full min-h-screen bg-background flex flex-col pt-24 px-4 sm:px-6 lg:px-8 pb-20 selection:bg-foreground selection:text-background overflow-hidden">
58 |       <div className="container mx-auto max-w-7xl">
59 |         <Suspense fallback={<div className="h-20 w-full bg-secondary/10 animate-pulse rounded-full mb-12" />}>
60 |           <ProductSearchSort />
61 |         </Suspense>
62 |         <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
63 |           <Suspense fallback={<div className="w-64 h-[500px] bg-secondary/5 animate-pulse rounded-[2rem]" />}>
64 |             <ProductFilterSidebar />
65 |           </Suspense>
66 |           <Suspense
67 |             fallback={
68 |               <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
69 |                 {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
70 |               </div>
71 |             }
72 |           >
73 |             <ProductList
74 |               products={paginatedProducts}
75 |               currentPage={currentPage}
76 |               totalPages={totalPages}
77 |             />
78 |           </Suspense>
79 |         </div>
80 |         <RecentlyViewedList />
81 |       </div>
82 |     </main>
83 |   )
84 | }
85 |
```

### File: `apps/web/app/profile/loading.tsx`

> 48 lines | 2.4 KB

```tsx
 1 | export default function ProfileLoading() {
 2 |   return (
 3 |     <main className="min-h-screen bg-background pt-32 pb-20">
 4 |       <div className="container mx-auto px-4 md:px-6">
 5 |         <div className="w-40 h-4 bg-secondary/50 rounded-full mb-8 animate-pulse" />
 6 |         
 7 |         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
 8 |           {/* Sidebar Skeleton */}
 9 |           <div className="lg:col-span-4 space-y-6">
10 |             <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 shadow-xl">
11 |               <div className="flex flex-col items-center text-center mb-8">
12 |                 <div className="size-24 rounded-3xl bg-secondary/50 animate-pulse mb-4" />
13 |                 <div className="w-32 h-6 bg-secondary/50 rounded-full animate-pulse mb-2" />
14 |                 <div className="w-48 h-4 bg-secondary/50 rounded-full animate-pulse" />
15 |               </div>
16 |               <div className="space-y-3">
17 |                 <div className="w-full h-12 bg-secondary/30 rounded-xl animate-pulse" />
18 |                 <div className="w-full h-12 bg-secondary/30 rounded-xl animate-pulse" />
19 |                 <div className="w-full h-12 bg-secondary/30 rounded-xl animate-pulse" />
20 |               </div>
21 |             </div>
22 |           </div>
23 | 
24 |           {/* Main Content Skeleton */}
25 |           <div className="lg:col-span-8 space-y-8">
26 |             <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
27 |               <div className="w-48 h-8 bg-secondary/50 rounded-full animate-pulse mb-8" />
28 |               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
29 |                 <div className="h-24 rounded-2xl bg-secondary/20 border border-border/20 animate-pulse" />
30 |                 <div className="h-24 rounded-2xl bg-secondary/20 border border-border/20 animate-pulse" />
31 |               </div>
32 |             </div>
33 |             
34 |             <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
35 |               <div className="w-48 h-8 bg-secondary/50 rounded-full animate-pulse mb-8" />
36 |               <div className="space-y-4">
37 |                 <div className="w-full h-20 rounded-2xl bg-secondary/20 animate-pulse" />
38 |                 <div className="w-full h-20 rounded-2xl bg-secondary/20 animate-pulse" />
39 |                 <div className="w-full h-20 rounded-2xl bg-secondary/20 animate-pulse" />
40 |               </div>
41 |             </div>
42 |           </div>
43 |         </div>
44 |       </div>
45 |     </main>
46 |   );
47 | }
48 |
```

### File: `apps/web/app/profile/page.tsx`

> 628 lines | 28.7 KB

```tsx
  1 | "use client";
  2 | 
  3 | import React, { useState } from "react";
  4 | import { motion } from "framer-motion";
  5 | import { 
  6 |   User, 
  7 |   Mail, 
  8 |   Package, 
  9 |   Settings, 
 10 |   LogOut, 
 11 |   Shield, 
 12 |   ShoppingBag,
 13 |   ExternalLink,
 14 |   Lock,
 15 |   ArrowRight,
 16 |   ArrowLeft,
 17 |   Download,
 18 |   Heart,
 19 |   Activity,
 20 |   Check,
 21 |   X,
 22 |   Edit2
 23 | } from "lucide-react";
 24 | import { useAuth } from "@/lib/auth-provider";
 25 | import { Button } from "@/components/ui/button";
 26 | import { cn, formatDate, formatCurrency } from "@/lib/utils";
 27 | import Image from "next/image";
 28 | import Link from "next/link";
 29 | 
 30 | import { createClient } from "@/lib/supabase/client";
 31 | 
 32 | // Types for orders
 33 | interface OrderItem {
 34 |   id: string;
 35 |   product_name: string;
 36 |   price: number;
 37 | }
 38 | 
 39 | interface Order {
 40 |   id: string;
 41 |   created_at: string;
 42 |   amount: number;
 43 |   status: string;
 44 |   order_items: OrderItem[];
 45 | }
 46 | 
 47 | function DownloadsTab({ userId }: { userId: string }) {
 48 |   const [purchases, setPurchases] = React.useState<any[]>([])
 49 |   const [loading, setLoading] = React.useState(true)
 50 |   const [downloading, setDownloading] = React.useState<string | null>(null)
 51 | 
 52 |   React.useEffect(() => {
 53 |     async function fetchPurchases() {
 54 |       const supabase = createClient()
 55 |       const { data } = await supabase
 56 |         .from('user_purchases')
 57 |         .select('*, products(id, title, category)')
 58 |         .eq('user_id', userId)
 59 |         .order('created_at', { ascending: false })
 60 |       setPurchases(data ?? [])
 61 |       setLoading(false)
 62 |     }
 63 |     fetchPurchases()
 64 |   }, [userId])
 65 | 
 66 |   const handleDownload = async (productId: string) => {
 67 |     setDownloading(productId)
 68 |     try {
 69 |       const res = await fetch(`/api/download?productId=${productId}`)
 70 |       if (res.redirected) {
 71 |         window.location.href = res.url
 72 |       } else if (!res.ok) {
 73 |         const err = await res.json()
 74 |         alert(err.error || 'Download failed')
 75 |       }
 76 |     } catch {
 77 |       alert('Download failed')
 78 |     } finally {
 79 |       setDownloading(null)
 80 |     }
 81 |   }
 82 | 
 83 |   if (loading) {
 84 |     return (
 85 |       <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
 86 |         <h3 className="text-xl font-black uppercase tracking-tighter mb-8">Your Downloads</h3>
 87 |         <div className="space-y-4">
 88 |           {[1, 2].map((i) => (
 89 |             <div key={i} className="h-20 bg-secondary/20 rounded-2xl animate-pulse" />
 90 |           ))}
 91 |         </div>
 92 |       </div>
 93 |     )
 94 |   }
 95 | 
 96 |   return (
 97 |     <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
 98 |       <h3 className="text-xl font-black uppercase tracking-tighter mb-8">Your Downloads</h3>
 99 |       {purchases.length === 0 ? (
100 |         <div className="text-center py-16 opacity-50 border border-dashed border-border/60 rounded-3xl">
101 |           <Download className="size-12 mx-auto mb-4 opacity-20" />
102 |           <p className="text-lg font-black uppercase tracking-tighter mb-1">No Downloads Yet</p>
103 |           <p className="text-sm">Purchased digital items will appear here.</p>
104 |         </div>
105 |       ) : (
106 |         <div className="space-y-4">
107 |           {purchases.map((purchase) => {
108 |             const exhausted = purchase.download_count >= purchase.max_downloads
109 |             return (
110 |               <div
111 |                 key={purchase.id}
112 |                 className="flex items-center justify-between p-5 rounded-2xl border border-border/40 bg-secondary/5"
113 |               >
114 |                 <div>
115 |                   <p className="font-bold">{purchase.products?.title}</p>
116 |                   <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">
117 |                     {purchase.products?.category}
118 |                   </p>
119 |                   <p className="text-[10px] text-muted-foreground mt-1">
120 |                     Downloads: {purchase.download_count} / {purchase.max_downloads}
121 |                   </p>
122 |                 </div>
123 |                 <Button
124 |                   onClick={() => handleDownload(purchase.products.id)}
125 |                   disabled={exhausted || downloading === purchase.products.id}
126 |                   variant={exhausted ? 'outline' : 'default'}
127 |                   className="rounded-xl font-bold uppercase tracking-tighter text-[10px] px-4 h-10"
128 |                 >
129 |                   {exhausted
130 |                     ? 'Limit Reached'
131 |                     : downloading === purchase.products.id
132 |                     ? 'Downloading...'
133 |                     : 'Download'}
134 |                 </Button>
135 |               </div>
136 |             )
137 |           })}
138 |         </div>
139 |       )}
140 |     </div>
141 |   )
142 | }
143 | 
144 | export default function ProfilePage() {
145 |   const { user, profile, role, signOut, isLoading, updateProfile } = useAuth();
146 |   const [activeTab, setActiveTab] = useState("overview");
147 |   
148 |   // Data state
149 |   const [orders, setOrders] = useState<Order[]>([]);
150 |   const [isOrdersLoading, setIsOrdersLoading] = useState(true);
151 |   
152 |   // Edit state
153 |   const [isEditing, setIsEditing] = useState(false);
154 |   const [editForm, setEditForm] = useState({ full_name: "", avatar_url: "" });
155 |   const [isSaving, setIsSaving] = useState(false);
156 | 
157 |   // Fetch orders
158 |   React.useEffect(() => {
159 |     async function fetchOrders() {
160 |       if (!user) return;
161 |       
162 |       try {
163 |         setIsOrdersLoading(true);
164 |         const supabase = createClient();
165 |         
166 |         const { data, error } = await supabase
167 |           .from('orders')
168 |           .select('*, order_items(*)')
169 |           .eq('user_id', user.id)
170 |           .order('created_at', { ascending: false });
171 |           
172 |         if (error) throw error;
173 |         setOrders(data || []);
174 |       } catch (err) {
175 |         console.error("Error fetching orders:", err);
176 |       } finally {
177 |         setIsOrdersLoading(false);
178 |       }
179 |     }
180 |     
181 |     fetchOrders();
182 |   }, [user]);
183 | 
184 |   // Initialize edit form when entering edit mode
185 |   const handleEditClick = () => {
186 |     setEditForm({
187 |       full_name: profile?.full_name || "",
188 |       avatar_url: profile?.avatar_url || ""
189 |     });
190 |     setIsEditing(true);
191 |   };
192 | 
193 |   const handleSaveProfile = async () => {
194 |     try {
195 |       setIsSaving(true);
196 |       await updateProfile(editForm);
197 |       setIsEditing(false);
198 |     } catch (error) {
199 |       console.error("Failed to save profile:", error);
200 |     } finally {
201 |       setIsSaving(false);
202 |     }
203 |   };
204 | 
205 |   if (isLoading) {
206 |     return (
207 |       <div className="min-h-screen flex items-center justify-center">
208 |         <motion.div 
209 |           animate={{ rotate: 360 }}
210 |           transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
211 |           className="size-8 border-b-2 border-primary rounded-full"
212 |         />
213 |       </div>
214 |     );
215 |   }
216 | 
217 |   if (!user) {
218 |     return (
219 |       <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
220 |         <div className="size-20 rounded-3xl bg-secondary/20 flex items-center justify-center mb-6">
221 |           <Shield className="size-10 text-muted-foreground" />
222 |         </div>
223 |         <h1 className="text-3xl font-black tracking-tighter uppercase mb-2">Access Denied</h1>
224 |         <p className="text-muted-foreground mb-8 max-w-sm">Please sign in to view your profile and purchase history.</p>
225 |         <Link href="/login">
226 |           <Button className="rounded-xl px-8 h-12 font-bold uppercase tracking-widest gap-2">
227 |             Sign In <ArrowRight className="size-4" />
228 |           </Button>
229 |         </Link>
230 |       </div>
231 |     );
232 |   }
233 | 
234 |   return (
235 |     <main className="min-h-screen bg-background pt-32 pb-20">
236 |       <div className="container mx-auto px-4 md:px-6">
237 |         <motion.div
238 |           initial={{ opacity: 0, x: -10 }}
239 |           animate={{ opacity: 1, x: 0 }}
240 |           className="mb-8"
241 |         >
242 |           <Link 
243 |             href="/" 
244 |             className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors group"
245 |           >
246 |             <ArrowLeft className="size-4 group-hover:-translate-x-1 transition-transform" />
247 |             Back to Marketplace
248 |           </Link>
249 |         </motion.div>
250 |         
251 |         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
252 |           
253 |           {/* Sidebar / User Info */}
254 |           <motion.div 
255 |             initial={{ opacity: 0, x: -20 }}
256 |             animate={{ opacity: 1, x: 0 }}
257 |             className="lg:col-span-4 space-y-6"
258 |           >
259 |             <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 shadow-xl">
260 |               <div className="flex flex-col items-center text-center mb-8">
261 |                 <div className="relative mb-4">
262 |                   <div className="size-24 rounded-3xl bg-primary/10 flex items-center justify-center overflow-hidden border-2 border-primary/20">
263 |                     {profile?.avatar_url ? (
264 |                       <Image 
265 |                         src={profile.avatar_url} 
266 |                         alt={profile.full_name || 'User'} 
267 |                         width={96} 
268 |                         height={96}
269 |                         className="object-cover"
270 |                       />
271 |                     ) : (
272 |                       <User className="size-10 text-primary" />
273 |                     )}
274 |                   </div>
275 |                   {role === 'admin' && (
276 |                     <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
277 |                       Admin
278 |                     </div>
279 |                   )}
280 |                 </div>
281 |                 <h2 className="text-2xl font-black tracking-tighter uppercase mb-1">
282 |                   {profile?.full_name || "New Explorer"}
283 |                 </h2>
284 |                 <p className="text-sm text-muted-foreground font-medium flex items-center gap-1.5">
285 |                   <Mail className="size-3" /> {user.email}
286 |                 </p>
287 |                 <p className="text-[10px] text-muted-foreground/60 font-bold uppercase tracking-widest mt-4">
288 |                   Joined {formatDate(profile?.created_at || new Date().toISOString())}
289 |                 </p>
290 |               </div>
291 | 
292 |               <nav className="space-y-1">
293 |                 {[
294 |                   { id: "overview", label: "Overview", icon: User },
295 |                   { id: "orders", label: "Purchase History", icon: ShoppingBag },
296 |                   { id: "downloads", label: "Downloads", icon: Download },
297 |                   { id: "wishlist", label: "Wishlist", icon: Heart },
298 |                   { id: "activity", label: "Recent Activity", icon: Activity },
299 |                   { id: "settings", label: "Account Settings", icon: Settings },
300 |                 ].map((tab) => (
301 |                   <button
302 |                     key={tab.id}
303 |                     onClick={() => setActiveTab(tab.id)}
304 |                     className={cn(
305 |                       "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
306 |                       activeTab === tab.id 
307 |                         ? "bg-primary text-primary-foreground shadow-md"
308 |                         : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
309 |                     )}
310 |                   >
311 |                     <tab.icon className="size-4" />
312 |                     {tab.label}
313 |                   </button>
314 |                 ))}
315 |                 <button 
316 |                   onClick={() => signOut()}
317 |                   className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-destructive hover:bg-destructive/10 transition-all mt-4"
318 |                 >
319 |                   <LogOut className="size-4" />
320 |                   Logout
321 |                 </button>
322 |               </nav>
323 |             </div>
324 | 
325 |             {role === 'admin' && (
326 |               <Link href="/admin" className="block">
327 |                 <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 hover:bg-primary/10 transition-colors group">
328 |                   <div className="flex items-center justify-between mb-2">
329 |                     <Shield className="size-5 text-primary" />
330 |                     <ExternalLink className="size-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
331 |                   </div>
332 |                   <h3 className="font-black text-sm uppercase tracking-widest text-primary">Admin Dashboard</h3>
333 |                   <p className="text-xs text-primary/70 mt-1">Manage products, orders, and users.</p>
334 |                 </div>
335 |               </Link>
336 |             )}
337 |           </motion.div>
338 | 
339 |           {/* Main Content Area */}
340 |           <motion.div 
341 |             key={activeTab}
342 |             initial={{ opacity: 0, y: 20 }}
343 |             animate={{ opacity: 1, y: 0 }}
344 |             className="lg:col-span-8"
345 |           >
346 |             {activeTab === "overview" && (
347 |               <div className="space-y-8">
348 |                 <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
349 |                   <div className="flex items-center justify-between mb-6">
350 |                     <h3 className="text-xl font-black uppercase tracking-tighter">Profile Overview</h3>
351 |                     {!isEditing ? (
352 |                       <button 
353 |                         onClick={handleEditClick}
354 |                         className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary hover:underline"
355 |                       >
356 |                         <Edit2 className="size-3" /> Edit Profile
357 |                       </button>
358 |                     ) : (
359 |                       <div className="flex items-center gap-2">
360 |                         <button 
361 |                           onClick={() => setIsEditing(false)}
362 |                           className="flex items-center gap-1 text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-foreground"
363 |                           disabled={isSaving}
364 |                         >
365 |                           <X className="size-3" /> Cancel
366 |                         </button>
367 |                         <button 
368 |                           onClick={handleSaveProfile}
369 |                           className="flex items-center gap-1 text-xs font-black uppercase tracking-widest text-emerald-600 hover:text-emerald-500"
370 |                           disabled={isSaving}
371 |                         >
372 |                           {isSaving ? (
373 |                             <motion.div 
374 |                               animate={{ rotate: 360 }}
375 |                               transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
376 |                               className="size-3 border-b-2 border-emerald-600 rounded-full"
377 |                             />
378 |                           ) : (
379 |                             <Check className="size-3" />
380 |                           )}
381 |                           Save
382 |                         </button>
383 |                       </div>
384 |                     )}
385 |                   </div>
386 |                   
387 |                   {isEditing ? (
388 |                     <div className="grid grid-cols-1 gap-6">
389 |                       <div className="space-y-2">
390 |                         <label htmlFor="fullName" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Full Name</label>
391 |                         <input 
392 |                           id="fullName"
393 |                           type="text" 
394 |                           value={editForm.full_name}
395 |                           onChange={(e) => setEditForm(prev => ({ ...prev, full_name: e.target.value }))}
396 |                           className="w-full bg-secondary/20 border border-border/40 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/50"
397 |                           placeholder="Enter your full name"
398 |                         />
399 |                       </div>
400 |                       <div className="space-y-2">
401 |                         <label htmlFor="avatarUrl" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Avatar URL</label>
402 |                         <input 
403 |                           id="avatarUrl"
404 |                           type="text" 
405 |                           value={editForm.avatar_url}
406 |                           onChange={(e) => setEditForm(prev => ({ ...prev, avatar_url: e.target.value }))}
407 |                           className="w-full bg-secondary/20 border border-border/40 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/50"
408 |                           placeholder="https://example.com/avatar.png"
409 |                         />
410 |                       </div>
411 |                     </div>
412 |                   ) : (
413 |                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
414 |                       <div className="p-6 rounded-2xl bg-secondary/20 border border-border/20">
415 |                         <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Full Name</p>
416 |                         <p className="font-bold">{profile?.full_name || "Not set"}</p>
417 |                       </div>
418 |                       <div className="p-6 rounded-2xl bg-secondary/20 border border-border/20">
419 |                         <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Email Address</p>
420 |                         <p className="font-bold">{user.email}</p>
421 |                       </div>
422 |                     </div>
423 |                   )}
424 |                 </div>
425 | 
426 |                 <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
427 |                   <div className="flex items-center justify-between mb-6">
428 |                     <h3 className="text-xl font-black uppercase tracking-tighter">Recent Orders</h3>
429 |                     <button 
430 |                       onClick={() => setActiveTab("orders")}
431 |                       className="text-xs font-black uppercase tracking-widest text-primary hover:underline"
432 |                     >
433 |                       View All
434 |                     </button>
435 |                   </div>
436 |                   <div className="space-y-4">
437 |                     {isOrdersLoading ? (
438 |                       <div className="space-y-4">
439 |                         {[1, 2].map(i => (
440 |                           <div key={i} className="h-16 bg-secondary/20 rounded-2xl animate-pulse" />
441 |                         ))}
442 |                       </div>
443 |                     ) : orders.length > 0 ? (
444 |                       orders.slice(0, 3).map((order) => (
445 |                         <div key={order.id} className="flex items-center justify-between p-4 rounded-2xl border border-border/40 hover:bg-secondary/10 transition-colors">
446 |                           <div className="flex items-center gap-4">
447 |                             <div className="size-10 rounded-xl bg-secondary/40 flex items-center justify-center">
448 |                               <Package className="size-5 text-muted-foreground" />
449 |                             </div>
450 |                             <div>
451 |                               <p className="text-[10px] font-bold text-muted-foreground uppercase truncate max-w-[100px]">{order.id.split('-')[0]}...</p>
452 |                               <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{formatDate(order.created_at)}</p>
453 |                             </div>
454 |                           </div>
455 |                           <div className="text-right">
456 |                             <p className="text-sm font-black">{formatCurrency(order.amount)}</p>
457 |                             <span className={cn(
458 |                               "text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full",
459 |                               order.status === 'completed' ? "bg-emerald-500/10 text-emerald-600" : "bg-orange-500/10 text-orange-600"
460 |                             )}>
461 |                               {order.status}
462 |                             </span>
463 |                           </div>
464 |                         </div>
465 |                       ))
466 |                     ) : (
467 |                       <div className="text-center py-10 opacity-50">
468 |                         <ShoppingBag className="size-10 mx-auto mb-2 opacity-20" />
469 |                         <p className="text-sm font-bold">No orders yet</p>
470 |                       </div>
471 |                     )}
472 |                   </div>
473 |                 </div>
474 |               </div>
475 |             )}
476 | 
477 |             {activeTab === "orders" && (
478 |               <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
479 |                 <h3 className="text-xl font-black uppercase tracking-tighter mb-8">Full Purchase History</h3>
480 |                 <div className="space-y-6">
481 |                   {isOrdersLoading ? (
482 |                     <div className="space-y-6">
483 |                       {[1, 2, 3].map(i => (
484 |                         <div key={i} className="h-48 bg-secondary/20 rounded-[1.5rem] animate-pulse" />
485 |                       ))}
486 |                     </div>
487 |                   ) : orders.length > 0 ? (
488 |                     orders.map((order) => (
489 |                     <div key={order.id} className="p-6 rounded-[1.5rem] border border-border/40 space-y-4">
490 |                       <div className="flex items-center justify-between">
491 |                         <div>
492 |                           <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">Order ID</p>
493 |                           <p className="font-black text-sm">{order.id}</p>
494 |                         </div>
495 |                         <div className="text-right">
496 |                           <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">Date</p>
497 |                           <p className="font-bold">{formatDate(order.created_at)}</p>
498 |                         </div>
499 |                       </div>
500 |                       <div className="py-4 border-y border-border/40">
501 |                         <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">Items Purchased</p>
502 |                         <div className="space-y-2">
503 |                           {order.order_items.map((item, i) => (
504 |                             <div key={i} className="flex items-center gap-2 text-sm font-medium">
505 |                               <div className="size-1.5 rounded-full bg-primary" />
506 |                               {item.product_name}
507 |                             </div>
508 |                           ))}
509 |                         </div>
510 |                       </div>
511 |                       <div className="flex items-center justify-between pt-2">
512 |                         <span className={cn(
513 |                           "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
514 |                           order.status === 'completed' ? "bg-emerald-500/10 text-emerald-600" : "bg-orange-500/10 text-orange-600"
515 |                         )}>
516 |                           {order.status}
517 |                         </span>
518 |                         <div className="flex items-center gap-4">
519 |                           <p className="text-lg font-black">{formatCurrency(order.amount)}</p>
520 |                           <Button variant="outline" size="sm" className="rounded-xl font-bold uppercase tracking-tighter text-[10px] h-9">
521 |                             Invoice
522 |                           </Button>
523 |                         </div>
524 |                       </div>
525 |                     </div>
526 |                   ))
527 |                   ) : (
528 |                     <div className="text-center py-20 opacity-50 border border-dashed border-border/60 rounded-3xl">
529 |                       <ShoppingBag className="size-12 mx-auto mb-4 opacity-20" />
530 |                       <p className="text-lg font-black uppercase tracking-tighter mb-1">No Orders Found</p>
531 |                       <p className="text-sm">You haven't made any purchases yet.</p>
532 |                     </div>
533 |                   )}
534 |                 </div>
535 |               </div>
536 |             )}
537 | 
538 |             {activeTab === "downloads" && (
539 |               <DownloadsTab userId={user.id} />
540 |             )}
541 | 
542 |             {activeTab === "wishlist" && (
543 |               <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
544 |                 <h3 className="text-xl font-black uppercase tracking-tighter mb-8">Your Wishlist</h3>
545 |                 <div className="text-center py-16 opacity-50 border border-dashed border-border/60 rounded-3xl">
546 |                   <Heart className="size-12 mx-auto mb-4 opacity-20" />
547 |                   <p className="text-lg font-black uppercase tracking-tighter mb-1">Wishlist is Empty</p>
548 |                   <p className="text-sm">Save items you like to view them later.</p>
549 |                 </div>
550 |               </div>
551 |             )}
552 | 
553 |             {activeTab === "activity" && (
554 |               <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
555 |                 <h3 className="text-xl font-black uppercase tracking-tighter mb-8">Recent Activity</h3>
556 |                 <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border/60 before:to-transparent">
557 |                   <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
558 |                     <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary text-primary-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
559 |                       <User className="size-4" />
560 |                     </div>
561 |                     <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl border border-border/40 bg-secondary/10 shadow-sm">
562 |                       <div className="flex items-center justify-between mb-1">
563 |                         <p className="font-bold text-sm">Account Created</p>
564 |                         <time className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{formatDate(profile?.created_at || new Date().toISOString())}</time>
565 |                       </div>
566 |                       <p className="text-xs text-muted-foreground">Welcome to Solo Risk!</p>
567 |                     </div>
568 |                   </div>
569 |                 </div>
570 |               </div>
571 |             )}
572 | 
573 |             {activeTab === "settings" && (
574 |               <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl space-y-10">
575 |                 <div>
576 |                   <h3 className="text-xl font-black uppercase tracking-tighter mb-6">Security Settings</h3>
577 |                   <div className="p-6 rounded-2xl bg-secondary/10 border border-border/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
578 |                     <div className="flex items-center gap-4">
579 |                       <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center">
580 |                         <Shield className="size-6 text-primary" />
581 |                       </div>
582 |                       <div>
583 |                         <p className="font-bold">Authentication</p>
584 |                         <p className="text-xs text-muted-foreground">
585 |                           Your account is secured via Google OAuth.
586 |                         </p>
587 |                       </div>
588 |                     </div>
589 |                     
590 |                     <a
591 |                       href="https://myaccount.google.com/security"
592 |                       target="_blank"
593 |                       rel="noopener noreferrer"
594 |                     >
595 |                       <Button
596 |                         variant="outline"
597 |                         className="rounded-xl font-black uppercase tracking-widest text-[10px] px-6"
598 |                       >
599 |                         Manage Google Account
600 |                       </Button>
601 |                     </a>
602 |                   </div>
603 |                 </div>
604 | 
605 |                 <div>
606 |                   <h3 className="text-xl font-black uppercase tracking-tighter mb-6">Danger Zone</h3>
607 |                   <div className="p-6 rounded-2xl bg-destructive/5 border border-destructive/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
608 |                     <div>
609 |                       <p className="font-bold text-destructive">Delete Account</p>
610 |                       <p className="text-xs text-muted-foreground">Permanently remove your account and all purchase history.</p>
611 |                     </div>
612 |                     <Button 
613 |                       variant="destructive" 
614 |                       className="rounded-xl font-black uppercase tracking-widest text-[10px] px-6"
615 |                     >
616 |                       Delete Forever
617 |                     </Button>
618 |                   </div>
619 |                 </div>
620 |               </div>
621 |             )}
622 |           </motion.div>
623 |         </div>
624 |       </div>
625 |     </main>
626 |   );
627 | }
628 |
```

### File: `apps/web/app/solution/page.tsx`

> 83 lines | 4.0 KB

```tsx
 1 | import React from "react";
 2 | import { FiCheckCircle, FiClock, FiStar, FiCpu } from "react-icons/fi";
 3 | import { Card, CardContent } from "@/components/ui/card";
 4 | import { InquiryForm } from "@/components/inquiry-form";
 5 | import { cn } from "@/lib/utils";
 6 | 
 7 | const SERVICES = [
 8 |   {
 9 |     title: "Full-Stack Development",
10 |     desc: "End-to-end engineering of complex web and mobile platforms using React, Next.js, and Node.js.",
11 |     icon: FiCpu
12 |   },
13 |   {
14 |     title: "UI/UX System Design",
15 |     desc: "Creation of scalable, high-performance design systems and interactive prototypes.",
16 |     icon: FiStar
17 |   },
18 |   {
19 |     title: "MVP Implementation",
20 |     desc: "Fast-tracked development for startups to get their product in front of users in record time.",
21 |     icon: FiClock
22 |   }
23 | ];
24 | 
25 | export default function SolutionPage() {
26 |   return (
27 |     <main className="relative min-h-screen bg-background pt-20 pb-16 px-6 overflow-hidden">
28 |       {/* Background decoration */}
29 |       <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none" />
30 |       <div className="absolute bottom-0 left-0 w-1/4 h-1/3 bg-primary/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/4 pointer-events-none" />
31 | 
32 |       <div className="container mx-auto max-w-7xl relative z-10">
33 |         {/* Top Section: Header */}
34 |         <div className="max-w-4xl mb-16">
35 |           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest mb-6">
36 |             <FiCpu className="size-3" />
37 |             <span>Scale Your Vision</span>
38 |           </div>
39 |           <h1 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter mb-8 uppercase leading-[0.85]">
40 |             Custom <span className="text-muted-foreground">Engineering</span> <br />
41 |             For High-Risk Ideas.
42 |           </h1>
43 |           <p className="text-xl text-muted-foreground font-medium leading-relaxed max-w-2xl">
44 |             We create smooth, reliable digital experiences — from clean user interactions to powerful backend systems — so your business can grow without limits.
45 |           </p>
46 |         </div>
47 | 
48 |         {/* Inquiry Form Section */}
49 |         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
50 |           <div className="lg:col-span-7">
51 |             <InquiryForm />
52 |           </div>
53 | 
54 |           <div className="lg:col-span-5 flex flex-col gap-10">
55 |             <div className="bg-card/30 backdrop-blur-sm border border-border/40 rounded-[2.5rem] p-10">
56 |               <h3 className="text-xl font-black mb-8 tracking-tighter uppercase flex items-center gap-3">
57 |                 <div className="w-8 h-px bg-primary" />
58 |                 Our Process
59 |               </h3>
60 |               <div className="space-y-8">
61 |                 {[
62 |                   { step: "01", title: "Discovery", desc: "Deep dive into your business goals and technical constraints." },
63 |                   { step: "02", title: "Strategy", desc: "Detailed roadmap, architecture design, and UI prototypes." },
64 |                   { step: "03", title: "Execution", desc: "Iterative development with bi-weekly updates." },
65 |                   { step: "04", title: "Launch", desc: "Deployment, optimization, and seamless transition." }
66 |                 ].map((item, idx) => (
67 |                   <div key={`process-step-${idx}-${item.title}`} className="flex gap-6 group">
68 |                     <span className="text-2xl font-black text-muted-foreground/20 group-hover:text-primary transition-colors tabular-nums">{item.step}</span>
69 |                     <div className="pt-1">
70 |                       <h4 className="text-lg font-bold mb-1 tracking-tight group-hover:translate-x-1 transition-transform">{item.title}</h4>
71 |                       <p className="text-muted-foreground text-xs font-medium leading-relaxed">{item.desc}</p>
72 |                     </div>
73 |                   </div>
74 |                 ))}
75 |               </div>
76 |             </div>
77 |           </div>
78 |         </div>
79 |       </div>
80 |     </main>
81 |   );
82 | }
83 |
```

### File: `apps/web/app/wishlist/page.tsx`

> 167 lines | 7.2 KB

```tsx
  1 | 'use client'
  2 | 
  3 | import React from 'react'
  4 | import { motion, AnimatePresence } from 'motion/react'
  5 | import { FiHeart, FiArrowLeft, FiShoppingCart, FiTrash2, FiExternalLink } from 'react-icons/fi'
  6 | import Link from 'next/link'
  7 | import { useWishlist } from '@/lib/wishlist-context'
  8 | import { useCart } from '@/lib/cart-context'
  9 | import { Button, buttonVariants } from '@/components/ui/button'
 10 | import { cn } from '@/lib/utils'
 11 | import { createClient } from '@/lib/supabase/client'
 12 | 
 13 | export default function WishlistPage() {
 14 |   const { wishlist, toggleWishlist } = useWishlist()
 15 |   const { addItem } = useCart()
 16 |   const [products, setProducts] = React.useState<any[]>([])
 17 | 
 18 |   React.useEffect(() => {
 19 |     if (wishlist.length === 0) {
 20 |       setProducts([])
 21 |       return
 22 |     }
 23 |     const supabase = createClient()
 24 |     supabase
 25 |       .from('products')
 26 |       .select('*')
 27 |       .in('id', wishlist)
 28 |       .eq('status', 'active')
 29 |       .then(({ data }) => setProducts(data ?? []))
 30 |   }, [wishlist])
 31 | 
 32 |   const wishlistItems = products
 33 | 
 34 |   return (
 35 |     <main className="min-h-screen bg-background pt-32 pb-20 px-6">
 36 |       <div className="container mx-auto max-w-7xl">
 37 |         <motion.div
 38 |           initial={{ opacity: 0, x: -10 }}
 39 |           animate={{ opacity: 1, x: 0 }}
 40 |           className="mb-12"
 41 |         >
 42 |           <Link
 43 |             href="/product"
 44 |             className="group flex items-center gap-2 text-muted-foreground hover:text-foreground font-bold text-xs uppercase tracking-widest transition-colors"
 45 |           >
 46 |             <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Continue
 47 |             Shopping
 48 |           </Link>
 49 |         </motion.div>
 50 | 
 51 |         <header className="mb-20">
 52 |           <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none mb-4">
 53 |             Saved <span className="text-muted-foreground">Assets.</span>
 54 |           </h1>
 55 |           <p className="text-xl text-muted-foreground font-medium max-w-2xl">
 56 |             Everything you need for your next breakthrough project, saved and ready for launch.
 57 |           </p>
 58 |         </header>
 59 | 
 60 |         {wishlistItems.length === 0 ? (
 61 |           <motion.div
 62 |             initial={{ opacity: 0, y: 20 }}
 63 |             animate={{ opacity: 1, y: 0 }}
 64 |             className="py-32 text-center bg-secondary/10 border border-border/40 border-dashed rounded-[3rem]"
 65 |           >
 66 |             <div className="size-24 rounded-full bg-secondary/30 flex items-center justify-center mx-auto mb-8">
 67 |               <FiHeart className="size-10 text-muted-foreground" />
 68 |             </div>
 69 |             <h3 className="text-3xl font-black tracking-tighter mb-4 uppercase">
 70 |               Your wishlist is empty
 71 |             </h3>
 72 |             <p className="text-muted-foreground font-medium mb-12 max-w-sm mx-auto">
 73 |               Save the tools that catch your eye and come back to them when you&apos;re ready to
 74 |               build.
 75 |             </p>
 76 |             <Link
 77 |               href="/product"
 78 |               className={cn(
 79 |                 buttonVariants(),
 80 |                 'h-16 px-10 rounded-2xl font-black uppercase tracking-tight text-lg'
 81 |               )}
 82 |             >
 83 |               Find Your Assets
 84 |             </Link>
 85 |           </motion.div>
 86 |         ) : (
 87 |           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
 88 |             <AnimatePresence mode="popLayout">
 89 |               {wishlistItems.map((product) => (
 90 |                 <motion.div
 91 |                   key={`wishlist-product-${product.id}`}
 92 |                   layout
 93 |                   initial={{ opacity: 0, scale: 0.9 }}
 94 |                   animate={{ opacity: 1, scale: 1 }}
 95 |                   exit={{ opacity: 0, scale: 0.9 }}
 96 |                   className="group relative border border-border/40 bg-card rounded-[2.5rem] overflow-hidden hover:border-primary/20 transition-all duration-500 flex flex-col hover:shadow-2xl"
 97 |                 >
 98 |                   <div className="aspect-video bg-secondary/20 relative flex items-center justify-center">
 99 |                     <span className="text-6xl font-black text-foreground/5 group-hover:text-primary/10 transition-colors select-none uppercase">
100 |                       SR
101 |                     </span>
102 |                     <button
103 |                       onClick={() => toggleWishlist(product.id)}
104 |                       className="absolute top-4 right-4 size-12 rounded-2xl bg-background/80 backdrop-blur-md border border-border/40 flex items-center justify-center text-red-500 shadow-lg hover:scale-110 active:scale-95 transition-all"
105 |                     >
106 |                       <FiHeart className="size-5 fill-current" />
107 |                     </button>
108 |                     <div className="absolute top-4 left-4">
109 |                       <span className="px-3 py-1 rounded-full bg-background/80 backdrop-blur-md border border-border/40 text-[10px] font-bold uppercase tracking-widest">
110 |                         {product.category}
111 |                       </span>
112 |                     </div>
113 |                   </div>
114 | 
115 |                   <div className="p-10 flex flex-col flex-1">
116 |                     <h3 className="font-black text-2xl tracking-tighter mb-2 leading-tight group-hover:text-primary transition-colors">
117 |                       {product.title}
118 |                     </h3>
119 |                     <p className="text-muted-foreground text-sm font-medium leading-relaxed mb-8 line-clamp-2">
120 |                       {product.description}
121 |                     </p>
122 | 
123 |                     <div className="mt-auto space-y-4">
124 |                       <div className="flex items-center justify-between">
125 |                         <span className="text-3xl font-black tracking-tighter">
126 |                           ${product.price}
127 |                         </span>
128 |                         <div className="flex gap-2">
129 |                           <Link
130 |                             href={`/product/${product.id}`}
131 |                             className={cn(
132 |                               buttonVariants({ variant: 'outline', size: 'icon' }),
133 |                               'size-12 rounded-2xl'
134 |                             )}
135 |                           >
136 |                             <FiExternalLink className="size-5" />
137 |                           </Link>
138 |                           <Button
139 |                             className="h-12 px-6 rounded-2xl font-bold uppercase text-xs"
140 |                             onClick={(e) => {
141 |                               e.stopPropagation()
142 |                               addItem(product)
143 |                             }}
144 |                           >
145 |                             <FiShoppingCart className="mr-2" /> Add to Cart
146 |                           </Button>
147 |                         </div>
148 |                       </div>
149 |                       <Button
150 |                         variant="ghost"
151 |                         onClick={() => toggleWishlist(product.id)}
152 |                         className="w-full text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl py-6 font-bold uppercase text-[10px] tracking-widest gap-2"
153 |                       >
154 |                         <FiTrash2 className="size-4" /> Remove from Wishlist
155 |                       </Button>
156 |                     </div>
157 |                   </div>
158 |                 </motion.div>
159 |               ))}
160 |             </AnimatePresence>
161 |           </div>
162 |         )}
163 |       </div>
164 |     </main>
165 |   )
166 | }
167 |
```

### File: `apps/web/app/error.tsx`

> 60 lines | 1.9 KB

```tsx
 1 | 'use client';
 2 | 
 3 | import { useEffect } from 'react';
 4 | import { motion } from 'framer-motion';
 5 | import { AlertCircle, Home, RefreshCcw } from 'lucide-react';
 6 | import Link from 'next/link';
 7 | import { Button } from '@/components/ui/button';
 8 | 
 9 | export default function ErrorPage({
10 |   error,
11 |   reset,
12 | }: {
13 |   error: Error & { digest?: string };
14 |   reset: () => void;
15 | }) {
16 |   useEffect(() => {
17 |     // Log the error to an error reporting service
18 |     console.error(error);
19 |   }, [error]);
20 | 
21 |   return (
22 |     <main className="min-h-[80vh] flex items-center justify-center p-6 text-center">
23 |       <motion.div
24 |         initial={{ opacity: 0, scale: 0.95 }}
25 |         animate={{ opacity: 1, scale: 1 }}
26 |         className="max-w-md w-full space-y-6"
27 |       >
28 |         <div className="size-20 mx-auto rounded-3xl bg-secondary/30 flex items-center justify-center border border-border/50">
29 |           <AlertCircle className="size-10 text-destructive" />
30 |         </div>
31 |         
32 |         <div className="space-y-2">
33 |           <h1 className="text-3xl font-black uppercase tracking-tighter">Something went wrong</h1>
34 |           <p className="text-muted-foreground font-medium">
35 |             We encountered an unexpected error while processing your request.
36 |           </p>
37 |         </div>
38 | 
39 |         <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
40 |           <Button 
41 |             onClick={() => reset()} 
42 |             className="w-full sm:w-auto rounded-xl font-black uppercase tracking-widest gap-2"
43 |           >
44 |             <RefreshCcw className="size-4" /> Try Again
45 |           </Button>
46 |           <Button 
47 |             asChild
48 |             variant="outline"
49 |             className="w-full sm:w-auto rounded-xl font-black uppercase tracking-widest gap-2"
50 |           >
51 |             <Link href="/">
52 |               <Home className="size-4" /> Go Home
53 |             </Link>
54 |           </Button>
55 |         </div>
56 |       </motion.div>
57 |     </main>
58 |   );
59 | }
60 |
```

### File: `apps/web/app/global-error.tsx`

> 64 lines | 2.1 KB

```tsx
 1 | 'use client';
 2 | 
 3 | import { useEffect } from 'react';
 4 | import { motion } from 'framer-motion';
 5 | import { AlertTriangle, Home, RefreshCcw } from 'lucide-react';
 6 | import Link from 'next/link';
 7 | import { Button } from '@/components/ui/button';
 8 | 
 9 | export default function GlobalError({
10 |   error,
11 |   reset,
12 | }: {
13 |   error: Error & { digest?: string };
14 |   reset: () => void;
15 | }) {
16 |   useEffect(() => {
17 |     // Log the error to an error reporting service
18 |     console.error(error);
19 |   }, [error]);
20 | 
21 |   return (
22 |     <html lang="en">
23 |       <body>
24 |         <main className="min-h-screen bg-background flex items-center justify-center p-6 text-center">
25 |           <motion.div
26 |             initial={{ opacity: 0, y: 20 }}
27 |             animate={{ opacity: 1, y: 0 }}
28 |             className="max-w-md w-full space-y-6"
29 |           >
30 |             <div className="size-20 mx-auto rounded-3xl bg-destructive/10 flex items-center justify-center border border-destructive/20 shadow-inner">
31 |               <AlertTriangle className="size-10 text-destructive" />
32 |             </div>
33 |             
34 |             <div className="space-y-2">
35 |               <h1 className="text-3xl font-black uppercase tracking-tighter">System Error</h1>
36 |               <p className="text-muted-foreground font-medium">
37 |                 A critical error occurred while rendering this page. Our team has been notified.
38 |               </p>
39 |             </div>
40 | 
41 |             <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
42 |               <Button 
43 |                 onClick={() => reset()} 
44 |                 className="w-full sm:w-auto rounded-xl font-black uppercase tracking-widest gap-2"
45 |               >
46 |                 <RefreshCcw className="size-4" /> Try Again
47 |               </Button>
48 |               <Button 
49 |                 asChild
50 |                 variant="outline"
51 |                 className="w-full sm:w-auto rounded-xl font-black uppercase tracking-widest gap-2"
52 |               >
53 |                 <Link href="/">
54 |                   <Home className="size-4" /> Return Home
55 |                 </Link>
56 |               </Button>
57 |             </div>
58 |           </motion.div>
59 |         </main>
60 |       </body>
61 |     </html>
62 |   );
63 | }
64 |
```

### File: `apps/web/app/globals.css`

> 129 lines | 4.3 KB

```css
  1 | @import "tailwindcss";
  2 | @import "tw-animate-css";
  3 | 
  4 | @custom-variant dark (&:is(.dark *));
  5 | 
  6 | @theme inline {
  7 |     --font-heading: var(--font-sans);
  8 |     --font-sans: var(--font-sans);
  9 |     --color-sidebar-ring: var(--sidebar-ring);
 10 |     --color-sidebar-border: var(--sidebar-border);
 11 |     --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
 12 |     --color-sidebar-accent: var(--sidebar-accent);
 13 |     --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
 14 |     --color-sidebar-primary: var(--sidebar-primary);
 15 |     --color-sidebar-foreground: var(--sidebar-foreground);
 16 |     --color-sidebar: var(--sidebar);
 17 |     --color-chart-5: var(--chart-5);
 18 |     --color-chart-4: var(--chart-4);
 19 |     --color-chart-3: var(--chart-3);
 20 |     --color-chart-2: var(--chart-2);
 21 |     --color-chart-1: var(--chart-1);
 22 |     --color-ring: var(--ring);
 23 |     --color-input: var(--input);
 24 |     --color-border: var(--border);
 25 |     --color-destructive: var(--destructive);
 26 |     --color-accent-foreground: var(--accent-foreground);
 27 |     --color-accent: var(--accent);
 28 |     --color-muted-foreground: var(--muted-foreground);
 29 |     --color-muted: var(--muted);
 30 |     --color-secondary-foreground: var(--secondary-foreground);
 31 |     --color-secondary: var(--secondary);
 32 |     --color-primary-foreground: var(--primary-foreground);
 33 |     --color-primary: var(--primary);
 34 |     --color-popover-foreground: var(--popover-foreground);
 35 |     --color-popover: var(--popover);
 36 |     --color-card-foreground: var(--card-foreground);
 37 |     --color-card: var(--card);
 38 |     --color-foreground: var(--foreground);
 39 |     --color-background: var(--background);
 40 |     --radius-sm: calc(var(--radius) * 0.6);
 41 |     --radius-md: calc(var(--radius) * 0.8);
 42 |     --radius-lg: var(--radius);
 43 |     --radius-xl: calc(var(--radius) * 1.4);
 44 |     --radius-2xl: calc(var(--radius) * 1.8);
 45 |     --radius-3xl: calc(var(--radius) * 2.2);
 46 |     --radius-4xl: calc(var(--radius) * 2.6);
 47 | }
 48 | 
 49 | :root {
 50 |     --background: oklch(1 0 0);
 51 |     --foreground: oklch(0.145 0 0);
 52 |     --card: oklch(1 0 0);
 53 |     --card-foreground: oklch(0.145 0 0);
 54 |     --popover: oklch(1 0 0);
 55 |     --popover-foreground: oklch(0.145 0 0);
 56 |     --primary: oklch(0.205 0 0);
 57 |     --primary-foreground: oklch(0.985 0 0);
 58 |     --secondary: oklch(0.97 0 0);
 59 |     --secondary-foreground: oklch(0.205 0 0);
 60 |     --muted: oklch(0.97 0 0);
 61 |     --muted-foreground: oklch(0.556 0 0);
 62 |     --accent: oklch(0.97 0 0);
 63 |     --accent-foreground: oklch(0.205 0 0);
 64 |     --destructive: oklch(0.577 0.245 27.325);
 65 |     --border: oklch(0.922 0 0);
 66 |     --input: oklch(0.922 0 0);
 67 |     --ring: oklch(0.708 0 0);
 68 |     --chart-1: oklch(0.87 0 0);
 69 |     --chart-2: oklch(0.556 0 0);
 70 |     --chart-3: oklch(0.439 0 0);
 71 |     --chart-4: oklch(0.371 0 0);
 72 |     --chart-5: oklch(0.269 0 0);
 73 |     --radius: 0.625rem;
 74 |     --sidebar: oklch(0.985 0 0);
 75 |     --sidebar-foreground: oklch(0.145 0 0);
 76 |     --sidebar-primary: oklch(0.205 0 0);
 77 |     --sidebar-primary-foreground: oklch(0.985 0 0);
 78 |     --sidebar-accent: oklch(0.97 0 0);
 79 |     --sidebar-accent-foreground: oklch(0.205 0 0);
 80 |     --sidebar-border: oklch(0.922 0 0);
 81 |     --sidebar-ring: oklch(0.708 0 0);
 82 | }
 83 | 
 84 | .dark {
 85 |     --background: oklch(0.145 0 0);
 86 |     --foreground: oklch(0.985 0 0);
 87 |     --card: oklch(0.205 0 0);
 88 |     --card-foreground: oklch(0.985 0 0);
 89 |     --popover: oklch(0.205 0 0);
 90 |     --popover-foreground: oklch(0.985 0 0);
 91 |     --primary: oklch(0.922 0 0);
 92 |     --primary-foreground: oklch(0.205 0 0);
 93 |     --secondary: oklch(0.269 0 0);
 94 |     --secondary-foreground: oklch(0.985 0 0);
 95 |     --muted: oklch(0.269 0 0);
 96 |     --muted-foreground: oklch(0.708 0 0);
 97 |     --accent: oklch(0.269 0 0);
 98 |     --accent-foreground: oklch(0.985 0 0);
 99 |     --destructive: oklch(0.704 0.191 22.216);
100 |     --border: oklch(1 0 0 / 10%);
101 |     --input: oklch(1 0 0 / 15%);
102 |     --ring: oklch(0.556 0 0);
103 |     --chart-1: oklch(0.87 0 0);
104 |     --chart-2: oklch(0.556 0 0);
105 |     --chart-3: oklch(0.439 0 0);
106 |     --chart-4: oklch(0.371 0 0);
107 |     --chart-5: oklch(0.269 0 0);
108 |     --sidebar: oklch(0.205 0 0);
109 |     --sidebar-foreground: oklch(0.985 0 0);
110 |     --sidebar-primary: oklch(0.488 0.243 264.376);
111 |     --sidebar-primary-foreground: oklch(0.985 0 0);
112 |     --sidebar-accent: oklch(0.269 0 0);
113 |     --sidebar-accent-foreground: oklch(0.985 0 0);
114 |     --sidebar-border: oklch(1 0 0 / 10%);
115 |     --sidebar-ring: oklch(0.556 0 0);
116 | }
117 | 
118 | @layer base {
119 |   * {
120 |     @apply border-border outline-ring/50;
121 |     }
122 |   body {
123 |     @apply bg-background text-foreground;
124 |     }
125 |   html {
126 |     @apply font-sans;
127 |     }
128 | }
129 |
```

### File: `apps/web/app/layout.tsx`

> 73 lines | 2.4 KB

```tsx
 1 | import '@/lib/env'
 2 | import type {Metadata} from 'next';
 3 | import Script from 'next/script';
 4 | import './globals.css';
 5 | import { Navbar } from '@/components/navbar';
 6 | import { Geist } from "next/font/google";
 7 | import { cn } from "@/lib/utils";
 8 | 
 9 | import { ThemeProvider } from '@/components/theme-provider';
10 | import { AuthProvider } from '@/lib/auth-provider';
11 | import { WishlistProvider } from '@/lib/wishlist-context';
12 | import { StoreProvider } from '@/lib/store-context';
13 | import { TooltipProvider } from '@/components/ui/tooltip';
14 | import { CartProvider } from '@/lib/cart-context';
15 | import { CookieConsent } from '@/components/cookie-consent';
16 | import { Footer } from '@/components/footer';
17 | import { createClient } from '@/lib/supabase/server';
18 | 
19 | const geist = Geist({subsets:['latin'],variable:'--font-sans'});
20 | 
21 | export const metadata: Metadata = {
22 |   title: 'Solo Risk Digital Shop',
23 |   description: 'Premium digital assets and custom software solutions.',
24 | };
25 | 
26 | export default async function RootLayout({children}: {children: React.ReactNode}) {
27 |   const supabase = await createClient();
28 |   const { data: { user } } = await supabase.auth.getUser();
29 | 
30 |   let profile = null;
31 |   if (user) {
32 |     try {
33 |       const { data } = await supabase
34 |         .from('profiles')
35 |         .select('*')
36 |         .eq('id', user.id)
37 |         .single();
38 |       profile = data;
39 |     } catch (error) {
40 |       console.error('Error fetching profile in RootLayout:', error);
41 |     }
42 |   }
43 | 
44 |   return (
45 |     <html lang="en" className={cn("font-sans", geist.variable)} suppressHydrationWarning>
46 |       <body suppressHydrationWarning className="antialiased">
47 |         <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
48 |           <AuthProvider initialUser={user} initialProfile={profile}>
49 |             <TooltipProvider>
50 |               <WishlistProvider>
51 |                 <StoreProvider>
52 |                   <CartProvider>
53 |                     <Navbar />
54 |                     <div className="flex flex-col min-h-screen">
55 |                       {children}
56 |                     </div>
57 |                     <Footer />
58 |                     <CookieConsent />
59 |                     <Script
60 |                       src="https://checkout.razorpay.com/v1/checkout.js"
61 |                       strategy="lazyOnload"
62 |                     />
63 |                   </CartProvider>
64 |                 </StoreProvider>
65 |               </WishlistProvider>
66 |             </TooltipProvider>
67 |           </AuthProvider>
68 |         </ThemeProvider>
69 |       </body>
70 |     </html>
71 |   );
72 | }
73 |
```

### File: `apps/web/app/not-found.tsx`

> 34 lines | 1.3 KB

```tsx
 1 | import { MapPinOff, Home } from 'lucide-react';
 2 | import Link from 'next/link';
 3 | import { buttonVariants } from '@/components/ui/button';
 4 | import { cn } from '@/lib/utils';
 5 | 
 6 | export default function NotFound() {
 7 |   return (
 8 |     <main className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
 9 |       <div className="size-24 mb-8 rounded-3xl bg-secondary/30 flex items-center justify-center border border-border/50 shadow-inner">
10 |         <MapPinOff className="size-12 text-muted-foreground" />
11 |       </div>
12 |       
13 |       <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4 text-primary/10 select-none">
14 |         404
15 |       </h1>
16 |       
17 |       <div className="space-y-3 relative z-10 -mt-10 mb-8">
18 |         <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">
19 |           Page Not Found
20 |         </h2>
21 |         <p className="text-muted-foreground font-medium max-w-sm mx-auto">
22 |           The asset or page you are looking for has been moved or no longer exists.
23 |         </p>
24 |       </div>
25 | 
26 |       <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
27 |         <Link href="/" className={cn(buttonVariants(), "w-full sm:w-auto rounded-xl font-black uppercase tracking-widest gap-2")}>
28 |           <Home className="size-4" /> Return Home
29 |         </Link>
30 |       </div>
31 |     </main>
32 |   );
33 | }
34 |
```

### File: `apps/web/app/page.tsx`

> 87 lines | 3.7 KB

```tsx
 1 | import React from 'react'
 2 | import { FiArrowRight, FiStar, FiClock } from 'react-icons/fi'
 3 | import Link from 'next/link'
 4 | import { HomeHero } from '@/components/home-hero'
 5 | import { ProductCard } from '@/components/product-card'
 6 | import { FeatureGrid } from '@/components/feature-grid'
 7 | import { createClient } from '@/lib/supabase/server'
 8 | 
 9 | export default async function Home() {
10 |   const supabase = await createClient()
11 | 
12 |   const { data: topSellers } = await supabase
13 |     .from('products')
14 |     .select('*')
15 |     .eq('status', 'active')
16 |     .order('popularity', { ascending: false })
17 |     .limit(3)
18 | 
19 |   const { data: recentlyAdded } = await supabase
20 |     .from('products')
21 |     .select('*')
22 |     .eq('status', 'active')
23 |     .order('created_at', { ascending: false })
24 |     .limit(3)
25 | 
26 |   return (
27 |     <main className="relative w-full flex flex-col pt-16 overflow-hidden">
28 |       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent -z-10 pointer-events-none" />
29 |       <HomeHero />
30 |       <section className="py-32 px-6">
31 |         <div className="container mx-auto max-w-7xl">
32 |           <div className="mb-32">
33 |             <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
34 |               <div>
35 |                 <div className="flex items-center gap-3 text-primary mb-4">
36 |                   <FiStar className="size-6" />
37 |                   <span className="text-xs font-black uppercase tracking-[0.3em]">Market Favorites</span>
38 |                 </div>
39 |                 <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">
40 |                   Top <span className="text-muted-foreground">Sellers.</span>
41 |                 </h2>
42 |               </div>
43 |               <Link
44 |                 href="/product?sort=popularity"
45 |                 className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors"
46 |               >
47 |                 View All <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
48 |               </Link>
49 |             </div>
50 |             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
51 |               {(topSellers ?? []).map((product, idx) => (
52 |                 <ProductCard key={`top-${product.id}`} product={product} delay={idx * 0.1} />
53 |               ))}
54 |             </div>
55 |           </div>
56 | 
57 |           <div>
58 |             <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
59 |               <div>
60 |                 <div className="flex items-center gap-3 text-primary mb-4">
61 |                   <FiClock className="size-6" />
62 |                   <span className="text-xs font-black uppercase tracking-[0.3em]">Just Landed</span>
63 |                 </div>
64 |                 <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">
65 |                   Newly <span className="text-muted-foreground">Added.</span>
66 |                 </h2>
67 |               </div>
68 |               <Link
69 |                 href="/product?sort=newest"
70 |                 className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors"
71 |               >
72 |                 View All <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
73 |               </Link>
74 |             </div>
75 |             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
76 |               {(recentlyAdded ?? []).map((product, idx) => (
77 |                 <ProductCard key={`recent-${product.id}`} product={product} delay={idx * 0.1} />
78 |               ))}
79 |             </div>
80 |           </div>
81 |         </div>
82 |       </section>
83 |       <FeatureGrid />
84 |     </main>
85 |   )
86 | }
87 |
```

### File: `apps/web/components/admin/ProductFormDialog.tsx`

> 370 lines | 13.0 KB

```tsx
  1 | 'use client'
  2 | 
  3 | import React, { useState, useEffect } from 'react'
  4 | import { useForm, useWatch } from 'react-hook-form'
  5 | import { zodResolver } from '@hookform/resolvers/zod'
  6 | import { z } from 'zod'
  7 | import {
  8 |   Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
  9 | } from '@/components/ui/dialog'
 10 | import { Button } from '@/components/ui/button'
 11 | import { Input } from '@/components/ui/input'
 12 | import { Label } from '@/components/ui/label'
 13 | import { Textarea } from '@/components/ui/textarea'
 14 | 
 15 | const productFormSchema = z.object({
 16 |   title: z.string().min(3, 'Min 3 chars').max(100),
 17 |   description: z.string().min(10, 'Min 10 chars').max(2000),
 18 |   price: z.number({ message: 'Enter a number' }).positive().max(9999),
 19 |   category: z.enum(['Website', 'Mobile Apps', 'Extensions', 'AI Agents']),
 20 |   subcategory: z.string().optional(),
 21 |   tags: z.string(),
 22 |   features: z.string(),
 23 |   is_new: z.boolean(),
 24 |   is_sale: z.boolean(),
 25 |   discount: z.number().min(0).max(90),
 26 | })
 27 | 
 28 | type FormValues = z.infer<typeof productFormSchema>
 29 | 
 30 | interface ProductFormDialogProps {
 31 |   open: boolean
 32 |   onOpenChange: (open: boolean) => void
 33 |   existingProduct?: any | null   // null = create mode, object = edit mode
 34 |   onSuccess?: () => void
 35 | }
 36 | 
 37 | export function ProductFormDialog({
 38 |   open,
 39 |   onOpenChange,
 40 |   existingProduct,
 41 |   onSuccess,
 42 | }: ProductFormDialogProps) {
 43 |   const isEditMode = Boolean(existingProduct)
 44 | 
 45 |   const [uploading, setUploading] = useState(false)
 46 |   const [templateKey, setTemplateKey] = useState('')
 47 |   const [coverKey, setCoverKey] = useState('')
 48 |   const [formError, setFormError] = useState('')
 49 | 
 50 |   const {
 51 |     register,
 52 |     handleSubmit,
 53 |     reset,
 54 |     control,
 55 |     formState: { errors, isSubmitting },
 56 |   } = useForm<FormValues>({
 57 |     resolver: zodResolver(productFormSchema),
 58 |     defaultValues: {
 59 |       title: '',
 60 |       description: '',
 61 |       price: 0,
 62 |       category: 'Website',
 63 |       subcategory: '',
 64 |       tags: '',
 65 |       features: '',
 66 |       is_new: false,
 67 |       is_sale: false,
 68 |       discount: 0,
 69 |     },
 70 |   })
 71 | 
 72 |   // Correctly use useWatch from react-hook-form — no missing import
 73 |   const isSale = useWatch({ control, name: 'is_sale' })
 74 | 
 75 |   // Populate form when editing
 76 |   useEffect(() => {
 77 |     if (existingProduct) {
 78 |       reset({
 79 |         title: existingProduct.title ?? '',
 80 |         description: existingProduct.description ?? '',
 81 |         price: existingProduct.price ?? 0,
 82 |         category: existingProduct.category ?? 'Website',
 83 |         subcategory: existingProduct.subcategory ?? '',
 84 |         tags: (existingProduct.tags ?? []).join(', '),
 85 |         features: (existingProduct.features ?? []).join('\n'),
 86 |         is_new: existingProduct.is_new ?? false,
 87 |         is_sale: existingProduct.is_sale ?? false,
 88 |         discount: existingProduct.discount ?? 0,
 89 |       })
 90 |       setTemplateKey(existingProduct.r2_key ?? '')
 91 |       setCoverKey(existingProduct.cover_r2_key ?? '')
 92 |     } else {
 93 |       reset({
 94 |         title: '', description: '', price: 0, category: 'Website',
 95 |         subcategory: '', tags: '', features: '',
 96 |         is_new: false, is_sale: false, discount: 0,
 97 |       })
 98 |       setTemplateKey('')
 99 |       setCoverKey('')
100 |     }
101 |     setFormError('')
102 |   }, [existingProduct, reset, open])
103 | 
104 |   const uploadFile = async (file: File, type: 'template' | 'cover'): Promise<string> => {
105 |     const res = await fetch('/api/upload', {
106 |       method: 'POST',
107 |       headers: { 'Content-Type': 'application/json' },
108 |       body: JSON.stringify({ contentType: file.type, size: file.size, uploadType: type }),
109 |     })
110 |     if (!res.ok) {
111 |       const err = await res.json()
112 |       throw new Error(err.error || 'Failed to get upload URL')
113 |     }
114 |     const { uploadUrl, key } = await res.json()
115 |     const uploadRes = await fetch(uploadUrl, {
116 |       method: 'PUT',
117 |       body: file,
118 |       headers: { 'Content-Type': file.type },
119 |     })
120 |     if (!uploadRes.ok) throw new Error('Failed to upload file to R2')
121 |     return key
122 |   }
123 | 
124 |   const handleTemplateUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
125 |     const file = e.target.files?.[0]
126 |     if (!file) return
127 |     setUploading(true)
128 |     setFormError('')
129 |     try {
130 |       const key = await uploadFile(file, 'template')
131 |       setTemplateKey(key)
132 |     } catch (err) {
133 |       setFormError(err instanceof Error ? err.message : 'Template upload failed')
134 |     } finally {
135 |       setUploading(false)
136 |     }
137 |   }
138 | 
139 |   const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
140 |     const file = e.target.files?.[0]
141 |     if (!file) return
142 |     setUploading(true)
143 |     setFormError('')
144 |     try {
145 |       const key = await uploadFile(file, 'cover')
146 |       setCoverKey(key)
147 |     } catch (err) {
148 |       setFormError(err instanceof Error ? err.message : 'Cover upload failed')
149 |     } finally {
150 |       setUploading(false)
151 |     }
152 |   }
153 | 
154 |   const onSubmit = async (data: FormValues) => {
155 |     setFormError('')
156 |     if (!templateKey) {
157 |       setFormError('Template ZIP file is required')
158 |       return
159 |     }
160 | 
161 |     const payload = {
162 |       ...(isEditMode ? { id: existingProduct.id } : {}),
163 |       title: data.title,
164 |       description: data.description,
165 |       price: data.price,
166 |       category: data.category,
167 |       subcategory: data.subcategory || null,
168 |       tags: data.tags.split(',').map((t) => t.trim()).filter(Boolean),
169 |       features: data.features.split('\n').map((f) => f.trim()).filter(Boolean),
170 |       r2_key: templateKey,
171 |       cover_r2_key: coverKey || null,
172 |       is_new: data.is_new,
173 |       is_sale: data.is_sale,
174 |       discount: data.discount,
175 |       status: 'active',
176 |     }
177 | 
178 |     try {
179 |       const res = await fetch('/api/products', {
180 |         method: isEditMode ? 'PATCH' : 'POST',
181 |         headers: { 'Content-Type': 'application/json' },
182 |         body: JSON.stringify(payload),
183 |       })
184 |       if (!res.ok) {
185 |         const err = await res.json()
186 |         throw new Error(err.error?.message ?? err.error ?? 'Failed to save product')
187 |       }
188 |       onOpenChange(false)
189 |       onSuccess?.()
190 |     } catch (err) {
191 |       setFormError(err instanceof Error ? err.message : 'Unknown error')
192 |     }
193 |   }
194 | 
195 |   return (
196 |     <Dialog open={open} onOpenChange={onOpenChange}>
197 |       <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2rem]">
198 |         <DialogHeader>
199 |           <DialogTitle className="font-black uppercase tracking-tighter">
200 |             {isEditMode ? 'Edit Product' : 'Add New Product'}
201 |           </DialogTitle>
202 |         </DialogHeader>
203 | 
204 |         <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-2">
205 |           {formError && (
206 |             <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm">
207 |               {formError}
208 |             </div>
209 |           )}
210 | 
211 |           <div className="space-y-1.5">
212 |             <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
213 |               Title *
214 |             </Label>
215 |             <Input {...register('title')} placeholder="Aura Dashboard" />
216 |             {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
217 |           </div>
218 | 
219 |           <div className="space-y-1.5">
220 |             <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
221 |               Description *
222 |             </Label>
223 |             <Textarea rows={4} {...register('description')} placeholder="A sleek admin dashboard..." />
224 |             {errors.description && <p className="text-xs text-destructive">{errors.description.message}</p>}
225 |           </div>
226 | 
227 |           <div className="grid grid-cols-2 gap-4">
228 |             <div className="space-y-1.5">
229 |               <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
230 |                 Price (USD) *
231 |               </Label>
232 |               <Input type="number" step="0.01" min="0" {...register('price', { valueAsNumber: true })} />
233 |               {errors.price && <p className="text-xs text-destructive">{errors.price.message}</p>}
234 |             </div>
235 |             <div className="space-y-1.5">
236 |               <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
237 |                 Category *
238 |               </Label>
239 |               <select
240 |                 {...register('category')}
241 |                 className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm font-medium"
242 |               >
243 |                 <option value="Website">Website</option>
244 |                 <option value="Mobile Apps">Mobile Apps</option>
245 |                 <option value="Extensions">Extensions</option>
246 |                 <option value="AI Agents">AI Agents</option>
247 |               </select>
248 |             </div>
249 |           </div>
250 | 
251 |           <div className="space-y-1.5">
252 |             <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
253 |               Subcategory
254 |             </Label>
255 |             <Input {...register('subcategory')} placeholder="Frontend Only" />
256 |           </div>
257 | 
258 |           <div className="space-y-1.5">
259 |             <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
260 |               Tags (comma separated)
261 |             </Label>
262 |             <Input {...register('tags')} placeholder="React, Tailwind, Next.js" />
263 |           </div>
264 | 
265 |           <div className="space-y-1.5">
266 |             <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
267 |               Features (one per line)
268 |             </Label>
269 |             <Textarea
270 |               rows={4}
271 |               {...register('features')}
272 |               placeholder={"Responsive design\nDark mode\nFramer Motion animations"}
273 |             />
274 |           </div>
275 | 
276 |           <div className="space-y-1.5">
277 |             <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
278 |               Template ZIP file {!isEditMode && '*'}
279 |             </Label>
280 |             <input
281 |               type="file"
282 |               accept=".zip,application/zip,application/x-zip-compressed"
283 |               onChange={handleTemplateUpload}
284 |               disabled={uploading}
285 |               className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-secondary/50 file:text-foreground hover:file:bg-secondary/80 cursor-pointer"
286 |             />
287 |             {templateKey && (
288 |               <p className="text-xs text-emerald-600 font-bold">✓ Template uploaded</p>
289 |             )}
290 |           </div>
291 | 
292 |           <div className="space-y-1.5">
293 |             <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
294 |               Cover image (optional)
295 |             </Label>
296 |             <input
297 |               type="file"
298 |               accept="image/webp,image/jpeg,image/png"
299 |               onChange={handleCoverUpload}
300 |               disabled={uploading}
301 |               className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-secondary/50 file:text-foreground hover:file:bg-secondary/80 cursor-pointer"
302 |             />
303 |             {coverKey && (
304 |               <p className="text-xs text-emerald-600 font-bold">✓ Cover uploaded</p>
305 |             )}
306 |           </div>
307 | 
308 |           <div className="flex gap-6 pt-2">
309 |             <label className="flex items-center gap-2 cursor-pointer">
310 |               <input
311 |                 type="checkbox"
312 |                 {...register('is_new')}
313 |                 className="rounded border-border"
314 |               />
315 |               <span className="text-sm font-bold">Mark as New</span>
316 |             </label>
317 |             <label className="flex items-center gap-2 cursor-pointer">
318 |               <input
319 |                 type="checkbox"
320 |                 {...register('is_sale')}
321 |                 className="rounded border-border"
322 |               />
323 |               <span className="text-sm font-bold">On Sale</span>
324 |             </label>
325 |           </div>
326 | 
327 |           {/* Conditionally rendered discount field — uses useWatch, not watch() */}
328 |           {isSale && (
329 |             <div className="space-y-1.5">
330 |               <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
331 |                 Discount (%)
332 |               </Label>
333 |               <Input
334 |                 type="number"
335 |                 step="1"
336 |                 min="0"
337 |                 max="90"
338 |                 {...register('discount', { valueAsNumber: true })}
339 |               />
340 |               {errors.discount && (
341 |                 <p className="text-xs text-destructive">{errors.discount.message}</p>
342 |               )}
343 |             </div>
344 |           )}
345 | 
346 |           <DialogFooter className="pt-4">
347 |             <Button
348 |               type="button"
349 |               variant="outline"
350 |               onClick={() => onOpenChange(false)}
351 |               className="rounded-xl font-bold"
352 |             >
353 |               Cancel
354 |             </Button>
355 |             <Button
356 |               type="submit"
357 |               disabled={isSubmitting || uploading}
358 |               className="rounded-xl font-black uppercase tracking-tight"
359 |             >
360 |               {isSubmitting
361 |                 ? isEditMode ? 'Saving...' : 'Creating...'
362 |                 : isEditMode ? 'Save Changes' : 'Create Product'}
363 |             </Button>
364 |           </DialogFooter>
365 |         </form>
366 |       </DialogContent>
367 |     </Dialog>
368 |   )
369 | }
370 |
```

### File: `apps/web/components/admin/sidebar.tsx`

> 205 lines | 8.0 KB

```tsx
  1 | "use client";
  2 | 
  3 | import React, { useState } from "react";
  4 | import Link from "next/link";
  5 | import { usePathname } from "next/navigation";
  6 | import {
  7 |   LayoutDashboard,
  8 |   ShoppingBag,
  9 |   ShoppingCart,
 10 |   Users,
 11 |   BarChart3,
 12 |   Settings,
 13 |   LogOut,
 14 |   Menu,
 15 |   X,
 16 |   ChevronRight,
 17 |   Zap,
 18 |   Store,
 19 |   ArrowLeft,
 20 | } from "lucide-react";
 21 | import { cn } from "@/lib/utils";
 22 | import { motion, AnimatePresence } from "motion/react";
 23 | import { ThemeToggle } from "@/components/admin/theme-toggle";
 24 | import { createClient } from "@/lib/supabase/client";
 25 | 
 26 | const NAV_ITEMS = [
 27 |   { label: "Overview", href: "/admin", icon: LayoutDashboard },
 28 |   { label: "Products", href: "/admin/products", icon: ShoppingBag },
 29 |   { label: "Orders", href: "/admin/orders", icon: ShoppingCart },
 30 |   { label: "Users", href: "/admin/users", icon: Users },
 31 |   { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
 32 |   { label: "Settings", href: "/admin/settings", icon: Settings },
 33 | ];
 34 | 
 35 | export function AdminSidebar() {
 36 |   const pathname = usePathname();
 37 |   const [collapsed, setCollapsed] = useState(false);
 38 |   const [mobileOpen, setMobileOpen] = useState(false);
 39 | 
 40 |   const handleLogout = async () => {
 41 |     try {
 42 |       const supabase = createClient();
 43 |       await supabase.auth.signOut();
 44 |       window.location.href = "/login";
 45 |     } catch (error) {
 46 |       console.error("Failed to sign out from admin dashboard:", error);
 47 |     }
 48 |   };
 49 | 
 50 |   const SidebarContent = () => (
 51 |     <div className="flex flex-col h-full">
 52 |       {/* Logo */}
 53 |       <div className={cn(
 54 |         "flex items-center gap-3 px-6 py-6 border-b border-sidebar-border",
 55 |         collapsed && "px-4 justify-center"
 56 |       )}>
 57 |         <div className="size-8 rounded-xl bg-primary flex items-center justify-center shrink-0">
 58 |           <Zap className="size-4 text-primary-foreground" />
 59 |         </div>
 60 |         {!collapsed && (
 61 |           <div>
 62 |             <div className="text-sm font-black tracking-tighter uppercase text-sidebar-foreground">Solo Risk</div>
 63 |             <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Admin</div>
 64 |           </div>
 65 |         )}
 66 |       </div>
 67 | 
 68 |       {/* Nav */}
 69 |       <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
 70 |         {/* Back to Store */}
 71 |         <Link
 72 |           href="/"
 73 |           className="flex items-center gap-3 px-3 py-2.5 mb-4 rounded-xl text-sm font-semibold text-muted-foreground hover:bg-secondary hover:text-foreground transition-all w-full relative group border border-border/40 shadow-sm"
 74 |         >
 75 |           <ArrowLeft className="size-4 shrink-0" />
 76 |           {!collapsed && <span className="flex-1">Back to Store</span>}
 77 |           {collapsed && (
 78 |             <div className="absolute left-full ml-2 px-2 py-1 bg-popover border border-border rounded-lg text-[11px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-lg">
 79 |               Back to Store
 80 |             </div>
 81 |           )}
 82 |         </Link>
 83 | 
 84 |         {NAV_ITEMS.map((item) => {
 85 |           const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
 86 |           return (
 87 |             <Link
 88 |               key={item.href}
 89 |               href={item.href}
 90 |               onClick={() => setMobileOpen(false)}
 91 |               className={cn(
 92 |                 "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 group relative",
 93 |                 isActive
 94 |                   ? "bg-primary text-primary-foreground shadow-lg shadow-primary/10"
 95 |                   : "text-sidebar-foreground hover:bg-secondary/50 hover:text-foreground"
 96 |               )}
 97 |             >
 98 |               <item.icon className={cn("size-4 shrink-0", collapsed && "size-5")} />
 99 |               {!collapsed && <span className="flex-1">{item.label}</span>}
100 |               {!collapsed && isActive && <ChevronRight className="size-3 opacity-70" />}
101 |               {collapsed && (
102 |                 <div className="absolute left-full ml-2 px-2 py-1 bg-popover border border-border rounded-lg text-[11px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-lg">
103 |                   {item.label}
104 |                 </div>
105 |               )}
106 |             </Link>
107 |           );
108 |         })}
109 |       </nav>
110 | 
111 |       {/* Bottom */}
112 |       <div className={cn("px-3 pb-6 space-y-1 border-t border-sidebar-border pt-4")}>
113 |         {/* Back to Store */}
114 |         <Link
115 |           href="/"
116 |           className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-all w-full relative group"
117 |         >
118 |           <Store className="size-4 shrink-0" />
119 |           {!collapsed && <span>Back to Store</span>}
120 |           {collapsed && (
121 |             <div className="absolute left-full ml-2 px-2 py-1 bg-popover border border-border rounded-lg text-[11px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-lg">
122 |               Back to Store
123 |             </div>
124 |           )}
125 |         </Link>
126 | 
127 |         {/* Theme Toggle */}
128 |         <ThemeToggle collapsed={collapsed} />
129 | 
130 |         {/* Collapse toggle (desktop only) */}
131 |         <button
132 |           onClick={() => setCollapsed(!collapsed)}
133 |           className="hidden md:flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-all w-full relative group"
134 |         >
135 |           <Menu className="size-4 shrink-0" />
136 |           {!collapsed && <span>Collapse</span>}
137 |           {collapsed && (
138 |             <div className="absolute left-full ml-2 px-2 py-1 bg-popover border border-border rounded-lg text-[11px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-lg">
139 |               Expand
140 |             </div>
141 |           )}
142 |         </button>
143 | 
144 |         <button 
145 |           onClick={handleLogout}
146 |           className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all w-full"
147 |         >
148 |           <LogOut className="size-4 shrink-0" />
149 |           {!collapsed && <span>Sign Out</span>}
150 |         </button>
151 |       </div>
152 |     </div>
153 |   );
154 | 
155 |   return (
156 |     <>
157 |       {/* Desktop Sidebar */}
158 |       <aside className={cn(
159 |         "hidden md:flex flex-col h-screen sticky top-0 bg-sidebar border-r border-sidebar-border transition-all duration-300 shrink-0",
160 |         collapsed ? "w-16" : "w-60"
161 |       )}>
162 |         <SidebarContent />
163 |       </aside>
164 | 
165 |       {/* Mobile Toggle */}
166 |       <button
167 |         onClick={() => setMobileOpen(true)}
168 |         className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-xl bg-background border border-border shadow-md"
169 |       >
170 |         <Menu className="size-5" />
171 |       </button>
172 | 
173 |       {/* Mobile Sidebar */}
174 |       <AnimatePresence>
175 |         {mobileOpen && (
176 |           <>
177 |             <motion.div
178 |               initial={{ opacity: 0 }}
179 |               animate={{ opacity: 1 }}
180 |               exit={{ opacity: 0 }}
181 |               onClick={() => setMobileOpen(false)}
182 |               className="md:hidden fixed inset-0 bg-black/50 z-40"
183 |             />
184 |             <motion.aside
185 |               initial={{ x: -280 }}
186 |               animate={{ x: 0 }}
187 |               exit={{ x: -280 }}
188 |               transition={{ type: "spring", damping: 30, stiffness: 300 }}
189 |               className="md:hidden fixed left-0 top-0 h-full w-72 bg-sidebar border-r border-sidebar-border z-50"
190 |             >
191 |               <button
192 |                 onClick={() => setMobileOpen(false)}
193 |                 className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-secondary/50 transition-colors"
194 |               >
195 |                 <X className="size-4" />
196 |               </button>
197 |               <SidebarContent />
198 |             </motion.aside>
199 |           </>
200 |         )}
201 |       </AnimatePresence>
202 |     </>
203 |   );
204 | }
205 |
```

### File: `apps/web/components/admin/theme-provider.tsx`

> 12 lines | 0.3 KB

```tsx
 1 | 'use client';
 2 | 
 3 | import * as React from 'react';
 4 | import { ThemeProvider as NextThemesProvider } from 'next-themes';
 5 | 
 6 | export function ThemeProvider({
 7 |   children,
 8 |   ...props
 9 | }: React.ComponentProps<typeof NextThemesProvider>) {
10 |   return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
11 | }
12 |
```

### File: `apps/web/components/admin/theme-toggle.tsx`

> 46 lines | 1.6 KB

```tsx
 1 | 'use client';
 2 | 
 3 | import * as React from 'react';
 4 | import { useTheme } from 'next-themes';
 5 | import { Sun, Moon } from 'lucide-react';
 6 | import { motion, AnimatePresence } from 'framer-motion';
 7 | 
 8 | export function ThemeToggle({ collapsed = false }: { collapsed?: boolean }) {
 9 |   const { theme, setTheme } = useTheme();
10 |   const [mounted, setMounted] = React.useState(false);
11 | 
12 |   React.useEffect(() => setMounted(true), []);
13 |   if (!mounted) return null;
14 | 
15 |   const isDark = theme === 'dark';
16 | 
17 |   return (
18 |     <button
19 |       onClick={() => setTheme(isDark ? 'light' : 'dark')}
20 |       aria-label="Toggle theme"
21 |       className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-all w-full relative group"
22 |     >
23 |       <AnimatePresence mode="wait" initial={false}>
24 |         <motion.span
25 |           key={isDark ? 'moon' : 'sun'}
26 |           initial={{ rotate: -90, opacity: 0 }}
27 |           animate={{ rotate: 0, opacity: 1 }}
28 |           exit={{ rotate: 90, opacity: 0 }}
29 |           transition={{ duration: 0.2 }}
30 |           className="shrink-0"
31 |         >
32 |           {isDark ? <Moon className="size-4" /> : <Sun className="size-4" />}
33 |         </motion.span>
34 |       </AnimatePresence>
35 |       {!collapsed && (
36 |         <span>{isDark ? 'Dark Mode' : 'Light Mode'}</span>
37 |       )}
38 |       {collapsed && (
39 |         <div className="absolute left-full ml-2 px-2 py-1 bg-popover border border-border rounded-lg text-[11px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-lg">
40 |           Toggle Theme
41 |         </div>
42 |       )}
43 |     </button>
44 |   );
45 | }
46 |
```

### File: `apps/web/components/ui/button.tsx`

> 66 lines | 1.9 KB

```tsx
 1 | import * as React from "react"
 2 | import { Slot } from "@radix-ui/react-slot"
 3 | import { cva, type VariantProps } from "class-variance-authority"
 4 | 
 5 | import { cn } from "@/lib/utils"
 6 | 
 7 | const buttonVariants = cva(
 8 |   "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
 9 |   {
10 |     variants: {
11 |       variant: {
12 |         default:
13 |           "bg-primary text-primary-foreground shadow hover:bg-primary/90",
14 |         destructive:
15 |           "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
16 |         outline:
17 |           "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
18 |         secondary:
19 |           "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
20 |         ghost:
21 |           "hover:bg-accent hover:text-accent-foreground",
22 |         link:
23 |           "text-primary underline-offset-4 hover:underline",
24 |       },
25 |       size: {
26 |         default: "h-9 px-4 py-2",
27 |         sm: "h-8 rounded-md px-3 text-xs",
28 |         lg: "h-10 rounded-md px-8",
29 |         icon: "h-9 w-9",
30 |         "icon-sm": "h-8 w-8",
31 |         "icon-xs": "h-7 w-7",
32 |         "icon-lg": "h-10 w-10",
33 |         xs: "h-7 px-2 text-xs",
34 |       },
35 |     },
36 |     defaultVariants: {
37 |       variant: "default",
38 |       size: "default",
39 |     },
40 |   }
41 | )
42 | 
43 | export interface ButtonProps
44 |   extends React.ButtonHTMLAttributes<HTMLButtonElement>,
45 |     VariantProps<typeof buttonVariants> {
46 |   asChild?: boolean
47 | }
48 | 
49 | const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
50 |   ({ className, variant, size, asChild = false, ...props }, ref) => {
51 |     const Comp = asChild ? Slot : "button"
52 | 
53 |     return (
54 |       <Comp
55 |         className={cn(buttonVariants({ variant, size, className }))}
56 |         ref={ref}
57 |         {...props}
58 |       />
59 |     )
60 |   }
61 | )
62 | 
63 | Button.displayName = "Button"
64 | 
65 | export { Button, buttonVariants }
66 |
```

### File: `apps/web/components/ui/card.tsx`

> 104 lines | 2.6 KB

```tsx
  1 | import * as React from "react"
  2 | 
  3 | import { cn } from "@/lib/utils"
  4 | 
  5 | function Card({
  6 |   className,
  7 |   size = "default",
  8 |   ...props
  9 | }: React.ComponentProps<"div"> & { size?: "default" | "sm" }) {
 10 |   return (
 11 |     <div
 12 |       data-slot="card"
 13 |       data-size={size}
 14 |       className={cn(
 15 |         "group/card flex flex-col gap-4 overflow-hidden rounded-xl bg-card py-4 text-sm text-card-foreground ring-1 ring-foreground/10 has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:gap-3 data-[size=sm]:py-3 data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",
 16 |         className
 17 |       )}
 18 |       {...props}
 19 |     />
 20 |   )
 21 | }
 22 | 
 23 | function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
 24 |   return (
 25 |     <div
 26 |       data-slot="card-header"
 27 |       className={cn(
 28 |         "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-4 group-data-[size=sm]/card:px-3 has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-4 group-data-[size=sm]/card:[.border-b]:pb-3",
 29 |         className
 30 |       )}
 31 |       {...props}
 32 |     />
 33 |   )
 34 | }
 35 | 
 36 | function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
 37 |   return (
 38 |     <div
 39 |       data-slot="card-title"
 40 |       className={cn(
 41 |         "font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm",
 42 |         className
 43 |       )}
 44 |       {...props}
 45 |     />
 46 |   )
 47 | }
 48 | 
 49 | function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
 50 |   return (
 51 |     <div
 52 |       data-slot="card-description"
 53 |       className={cn("text-sm text-muted-foreground", className)}
 54 |       {...props}
 55 |     />
 56 |   )
 57 | }
 58 | 
 59 | function CardAction({ className, ...props }: React.ComponentProps<"div">) {
 60 |   return (
 61 |     <div
 62 |       data-slot="card-action"
 63 |       className={cn(
 64 |         "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
 65 |         className
 66 |       )}
 67 |       {...props}
 68 |     />
 69 |   )
 70 | }
 71 | 
 72 | function CardContent({ className, ...props }: React.ComponentProps<"div">) {
 73 |   return (
 74 |     <div
 75 |       data-slot="card-content"
 76 |       className={cn("px-4 group-data-[size=sm]/card:px-3", className)}
 77 |       {...props}
 78 |     />
 79 |   )
 80 | }
 81 | 
 82 | function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
 83 |   return (
 84 |     <div
 85 |       data-slot="card-footer"
 86 |       className={cn(
 87 |         "flex items-center rounded-b-xl border-t bg-muted/50 p-4 group-data-[size=sm]/card:p-3",
 88 |         className
 89 |       )}
 90 |       {...props}
 91 |     />
 92 |   )
 93 | }
 94 | 
 95 | export {
 96 |   Card,
 97 |   CardHeader,
 98 |   CardFooter,
 99 |   CardTitle,
100 |   CardAction,
101 |   CardDescription,
102 |   CardContent,
103 | }
104 |
```

### File: `apps/web/components/ui/dialog.tsx`

> 187 lines | 4.5 KB

```tsx
  1 | "use client"
  2 | 
  3 | import * as React from "react"
  4 | import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
  5 | 
  6 | import { cn } from "@/lib/utils"
  7 | import { Button } from "@/components/ui/button"
  8 | import { XIcon } from "lucide-react"
  9 | 
 10 | function Dialog({ ...props }: DialogPrimitive.Root.Props) {
 11 |   return <DialogPrimitive.Root data-slot="dialog" {...props} />
 12 | }
 13 | 
 14 | function DialogTrigger({
 15 |   asChild,
 16 |   ...props
 17 | }: DialogPrimitive.Trigger.Props & { asChild?: boolean }) {
 18 |   if (asChild && React.isValidElement(props.children)) {
 19 |     const { children, ...rest } = props
 20 |     return (
 21 |       <DialogPrimitive.Trigger
 22 |         data-slot="dialog-trigger"
 23 |         render={children}
 24 |         {...rest}
 25 |       />
 26 |     )
 27 |   }
 28 |   return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
 29 | }
 30 | 
 31 | function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
 32 |   return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
 33 | }
 34 | 
 35 | function DialogClose({
 36 |   asChild,
 37 |   ...props
 38 | }: DialogPrimitive.Close.Props & { asChild?: boolean }) {
 39 |   if (asChild && React.isValidElement(props.children)) {
 40 |     const { children, ...rest } = props
 41 |     return (
 42 |       <DialogPrimitive.Close
 43 |         data-slot="dialog-close"
 44 |         render={children}
 45 |         {...rest}
 46 |       />
 47 |     )
 48 |   }
 49 |   return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
 50 | }
 51 | 
 52 | function DialogOverlay({
 53 |   className,
 54 |   ...props
 55 | }: DialogPrimitive.Backdrop.Props) {
 56 |   return (
 57 |     <DialogPrimitive.Backdrop
 58 |       data-slot="dialog-overlay"
 59 |       className={cn(
 60 |         "fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
 61 |         className
 62 |       )}
 63 |       {...props}
 64 |     />
 65 |   )
 66 | }
 67 | 
 68 | function DialogContent({
 69 |   className,
 70 |   children,
 71 |   showCloseButton = true,
 72 |   ...props
 73 | }: DialogPrimitive.Popup.Props & {
 74 |   showCloseButton?: boolean
 75 | }) {
 76 |   return (
 77 |     <DialogPortal>
 78 |       <DialogOverlay />
 79 |       <DialogPrimitive.Popup
 80 |         data-slot="dialog-content"
 81 |         className={cn(
 82 |           "fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
 83 |           className
 84 |         )}
 85 |         {...props}
 86 |       >
 87 |         {children}
 88 |         {showCloseButton && (
 89 |           <DialogPrimitive.Close
 90 |             data-slot="dialog-close"
 91 |             render={
 92 |               <Button
 93 |                 variant="ghost"
 94 |                 className="absolute top-2 right-2"
 95 |                 size="icon-sm"
 96 |               />
 97 |             }
 98 |           >
 99 |             <XIcon
100 |             />
101 |             <span className="sr-only">Close</span>
102 |           </DialogPrimitive.Close>
103 |         )}
104 |       </DialogPrimitive.Popup>
105 |     </DialogPortal>
106 |   )
107 | }
108 | 
109 | function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
110 |   return (
111 |     <div
112 |       data-slot="dialog-header"
113 |       className={cn("flex flex-col gap-2", className)}
114 |       {...props}
115 |     />
116 |   )
117 | }
118 | 
119 | function DialogFooter({
120 |   className,
121 |   showCloseButton = false,
122 |   children,
123 |   ...props
124 | }: React.ComponentProps<"div"> & {
125 |   showCloseButton?: boolean
126 | }) {
127 |   return (
128 |     <div
129 |       data-slot="dialog-footer"
130 |       className={cn(
131 |         "-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end",
132 |         className
133 |       )}
134 |       {...props}
135 |     >
136 |       {children}
137 |       {showCloseButton && (
138 |         <DialogPrimitive.Close render={<Button variant="outline" />}>
139 |           Close
140 |         </DialogPrimitive.Close>
141 |       )}
142 |     </div>
143 |   )
144 | }
145 | 
146 | function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
147 |   return (
148 |     <DialogPrimitive.Title
149 |       data-slot="dialog-title"
150 |       className={cn(
151 |         "font-heading text-base leading-none font-medium",
152 |         className
153 |       )}
154 |       {...props}
155 |     />
156 |   )
157 | }
158 | 
159 | function DialogDescription({
160 |   className,
161 |   ...props
162 | }: DialogPrimitive.Description.Props) {
163 |   return (
164 |     <DialogPrimitive.Description
165 |       data-slot="dialog-description"
166 |       className={cn(
167 |         "text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
168 |         className
169 |       )}
170 |       {...props}
171 |     />
172 |   )
173 | }
174 | 
175 | export {
176 |   Dialog,
177 |   DialogClose,
178 |   DialogContent,
179 |   DialogDescription,
180 |   DialogFooter,
181 |   DialogHeader,
182 |   DialogOverlay,
183 |   DialogPortal,
184 |   DialogTitle,
185 |   DialogTrigger,
186 | }
187 |
```

### File: `apps/web/components/ui/input.tsx`

> 21 lines | 1.0 KB

```tsx
 1 | import * as React from "react"
 2 | import { Input as InputPrimitive } from "@base-ui/react/input"
 3 | 
 4 | import { cn } from "@/lib/utils"
 5 | 
 6 | function Input({ className, type, ...props }: React.ComponentProps<"input">) {
 7 |   return (
 8 |     <InputPrimitive
 9 |       type={type}
10 |       data-slot="input"
11 |       className={cn(
12 |         "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
13 |         className
14 |       )}
15 |       {...props}
16 |     />
17 |   )
18 | }
19 | 
20 | export { Input }
21 |
```

### File: `apps/web/components/ui/label.tsx`

> 21 lines | 0.5 KB

```tsx
 1 | "use client"
 2 | 
 3 | import * as React from "react"
 4 | 
 5 | import { cn } from "@/lib/utils"
 6 | 
 7 | function Label({ className, ...props }: React.ComponentProps<"label">) {
 8 |   return (
 9 |     <label
10 |       data-slot="label"
11 |       className={cn(
12 |         "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
13 |         className
14 |       )}
15 |       {...props}
16 |     />
17 |   )
18 | }
19 | 
20 | export { Label }
21 |
```

### File: `apps/web/components/ui/separator.tsx`

> 26 lines | 0.5 KB

```tsx
 1 | "use client"
 2 | 
 3 | import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
 4 | 
 5 | import { cn } from "@/lib/utils"
 6 | 
 7 | function Separator({
 8 |   className,
 9 |   orientation = "horizontal",
10 |   ...props
11 | }: SeparatorPrimitive.Props) {
12 |   return (
13 |     <SeparatorPrimitive
14 |       data-slot="separator"
15 |       orientation={orientation}
16 |       className={cn(
17 |         "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",
18 |         className
19 |       )}
20 |       {...props}
21 |     />
22 |   )
23 | }
24 | 
25 | export { Separator }
26 |
```

### File: `apps/web/components/ui/tabs.tsx`

> 105 lines | 5.4 KB

```tsx
  1 | "use client"
  2 | 
  3 | import * as React from "react"
  4 | import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
  5 | import { cva, type VariantProps } from "class-variance-authority"
  6 | 
  7 | import { cn } from "@/lib/utils"
  8 | 
  9 | function Tabs({
 10 |   className,
 11 |   orientation = "horizontal",
 12 |   ...props
 13 | }: TabsPrimitive.Root.Props) {
 14 |   return (
 15 |     <TabsPrimitive.Root
 16 |       data-slot="tabs"
 17 |       data-orientation={orientation}
 18 |       className={cn(
 19 |         "group/tabs flex gap-2 data-horizontal:flex-col",
 20 |         className
 21 |       )}
 22 |       {...props}
 23 |     />
 24 |   )
 25 | }
 26 | 
 27 | const tabsListVariants = cva(
 28 |   "group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none",
 29 |   {
 30 |     variants: {
 31 |       variant: {
 32 |         default: "bg-muted",
 33 |         line: "gap-1 bg-transparent",
 34 |       },
 35 |     },
 36 |     defaultVariants: {
 37 |       variant: "default",
 38 |     },
 39 |   }
 40 | )
 41 | 
 42 | function TabsList({
 43 |   className,
 44 |   variant = "default",
 45 |   ...props
 46 | }: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
 47 |   return (
 48 |     <TabsPrimitive.List
 49 |       data-slot="tabs-list"
 50 |       data-variant={variant}
 51 |       className={cn(tabsListVariants({ variant }), className)}
 52 |       {...props}
 53 |     />
 54 |   )
 55 | }
 56 | 
 57 | function TabsTrigger({
 58 |   className,
 59 |   asChild,
 60 |   ...props
 61 | }: TabsPrimitive.Tab.Props & { asChild?: boolean }) {
 62 |   if (asChild && React.isValidElement(props.children)) {
 63 |     const { children, ...rest } = props
 64 |     return (
 65 |       <TabsPrimitive.Tab
 66 |         data-slot="tabs-trigger"
 67 |         className={cn(
 68 |           "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
 69 |           "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent",
 70 |           "data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground",
 71 |           "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
 72 |           className
 73 |         )}
 74 |         render={children}
 75 |         {...rest}
 76 |       />
 77 |     )
 78 |   }
 79 |   return (
 80 |     <TabsPrimitive.Tab
 81 |       data-slot="tabs-trigger"
 82 |       className={cn(
 83 |         "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg:shrink-0 [&_svg:not([class*='size-'])]:size-4",
 84 |         "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent",
 85 |         "data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground",
 86 |         "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
 87 |         className
 88 |       )}
 89 |       {...props}
 90 |     />
 91 |   )
 92 | }
 93 | 
 94 | function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
 95 |   return (
 96 |     <TabsPrimitive.Panel
 97 |       data-slot="tabs-content"
 98 |       className={cn("flex-1 text-sm outline-none", className)}
 99 |       {...props}
100 |     />
101 |   )
102 | }
103 | 
104 | export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
105 |
```

### File: `apps/web/components/ui/textarea.tsx`

> 19 lines | 0.8 KB

```tsx
 1 | import * as React from "react"
 2 | 
 3 | import { cn } from "@/lib/utils"
 4 | 
 5 | function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
 6 |   return (
 7 |     <textarea
 8 |       data-slot="textarea"
 9 |       className={cn(
10 |         "flex field-sizing-content min-h-16 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
11 |         className
12 |       )}
13 |       {...props}
14 |     />
15 |   )
16 | }
17 | 
18 | export { Textarea }
19 |
```

### File: `apps/web/components/ui/tooltip.tsx`

> 81 lines | 3.1 KB

```tsx
 1 | "use client"
 2 | 
 3 | import * as React from "react"
 4 | import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"
 5 | 
 6 | import { cn } from "@/lib/utils"
 7 | 
 8 | function TooltipProvider({
 9 |   delay = 0,
10 |   ...props
11 | }: TooltipPrimitive.Provider.Props) {
12 |   return (
13 |     <TooltipPrimitive.Provider
14 |       data-slot="tooltip-provider"
15 |       delay={delay}
16 |       {...props}
17 |     />
18 |   )
19 | }
20 | 
21 | function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
22 |   return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
23 | }
24 | 
25 | function TooltipTrigger({
26 |   asChild,
27 |   ...props
28 | }: TooltipPrimitive.Trigger.Props & { asChild?: boolean }) {
29 |   if (asChild && React.isValidElement(props.children)) {
30 |     const { children, ...rest } = props
31 |     return (
32 |       <TooltipPrimitive.Trigger
33 |         data-slot="tooltip-trigger"
34 |         render={children}
35 |         {...rest}
36 |       />
37 |     )
38 |   }
39 |   return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
40 | }
41 | 
42 | function TooltipContent({
43 |   className,
44 |   side = "top",
45 |   sideOffset = 4,
46 |   align = "center",
47 |   alignOffset = 0,
48 |   children,
49 |   ...props
50 | }: TooltipPrimitive.Popup.Props &
51 |   Pick<
52 |     TooltipPrimitive.Positioner.Props,
53 |     "align" | "alignOffset" | "side" | "sideOffset"
54 |   >) {
55 |   return (
56 |     <TooltipPrimitive.Portal>
57 |       <TooltipPrimitive.Positioner
58 |         align={align}
59 |         alignOffset={alignOffset}
60 |         side={side}
61 |         sideOffset={sideOffset}
62 |         className="isolate z-50"
63 |       >
64 |         <TooltipPrimitive.Popup
65 |           data-slot="tooltip-content"
66 |           className={cn(
67 |             "z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background has-data-[slot=kbd]:pr-1.5 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
68 |             className
69 |           )}
70 |           {...props}
71 |         >
72 |           {children}
73 |           <TooltipPrimitive.Arrow className="z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground data-[side=bottom]:top-1 data-[side=inline-end]:top-1/2! data-[side=inline-end]:-left-1 data-[side=inline-end]:-translate-y-1/2 data-[side=inline-start]:top-1/2! data-[side=inline-start]:-right-1 data-[side=inline-start]:-translate-y-1/2 data-[side=left]:top-1/2! data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2 data-[side=right]:top-1/2! data-[side=right]:-left-1 data-[side=right]:-translate-y-1/2 data-[side=top]:-bottom-2.5" />
74 |         </TooltipPrimitive.Popup>
75 |       </TooltipPrimitive.Positioner>
76 |     </TooltipPrimitive.Portal>
77 |   )
78 | }
79 | 
80 | export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
81 |
```

### File: `apps/web/components/about-hero.tsx`

> 57 lines | 2.5 KB

```tsx
 1 | 'use client';
 2 | 
 3 | import React from "react";
 4 | import { motion } from "motion/react";
 5 | import { FiTarget, FiAward } from "react-icons/fi";
 6 | import Image from "next/image";
 7 | 
 8 | export function AboutHero() {
 9 |   return (
10 |     <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
11 |       <motion.div
12 |         initial={{ opacity: 0, x: -20 }}
13 |         animate={{ opacity: 1, x: 0 }}
14 |         transition={{ duration: 0.6 }}
15 |       >
16 |         <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest mb-4">
17 |            <FiTarget className="size-3" />
18 |            <span>Our Mission</span>
19 |         </div>
20 |         <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 uppercase leading-[0.85]">
21 |           Risk. <br />
22 |           Iterate. <br />
23 |           <span className="text-muted-foreground">Succeed.</span>
24 |         </h1>
25 |         <p className="text-lg text-muted-foreground font-medium leading-relaxed mb-6">
26 |           Solo Risk was founded on the belief that the greatest digital innovations come from bold choices and calculated risks. We build the tools that empower creators to bypass the mundane and jump straight into growth.
27 |         </p>
28 |         <p className="text-base text-muted-foreground font-medium leading-relaxed">
29 |           Based in the digital frontier, we are a collective of engineers, designers, and strategists who believe in clean terminal states and unshakeable code.
30 |         </p>
31 |       </motion.div>
32 | 
33 |       <div className="relative">
34 |          <div className="aspect-square bg-secondary/10 rounded-[3rem] relative overflow-hidden group border border-border/40">
35 |             <motion.div 
36 |               whileHover={{ scale: 1.05 }}
37 |               transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
38 |               className="relative w-full h-full"
39 |             >
40 |               <Image 
41 |                 src="/profile.webp" 
42 |                 alt="Solo Risk Profile" 
43 |                 fill 
44 |                 className="object-cover transition-all duration-700 grayscale-[0.4] group-hover:grayscale-0"
45 |                 priority
46 |               />
47 |             </motion.div>
48 |             <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent pointer-events-none" />
49 |             <div className="absolute top-8 right-8 grid grid-cols-4 gap-2">
50 |                {[...Array(16)].map((_, i) => <div key={`dot-${i}`} className="size-1 rounded-full bg-foreground/20" />)}
51 |             </div>
52 |          </div>
53 |       </div>
54 |     </div>
55 |   );
56 | }
57 |
```

### File: `apps/web/components/cookie-consent.tsx`

> 94 lines | 3.5 KB

```tsx
 1 | 'use client';
 2 | 
 3 | import React, { useState, useEffect } from 'react';
 4 | import { motion, AnimatePresence } from 'motion/react';
 5 | import { Info, X } from 'lucide-react';
 6 | import { Button } from '@/components/ui/button';
 7 | import { usePathname } from 'next/navigation';
 8 | 
 9 | export function CookieConsent() {
10 |   const pathname = usePathname();
11 |   const [isVisible, setIsVisible] = useState(false);
12 | 
13 |   useEffect(() => {
14 |     // Check if user has already made a choice
15 |     const consent = localStorage.getItem('cookie-consent');
16 |     if (!consent) {
17 |       // Delay showing the banner for a better UX
18 |       const timer = setTimeout(() => {
19 |         setIsVisible(true);
20 |       }, 2000);
21 |       return () => clearTimeout(timer);
22 |     }
23 |   }, []);
24 | 
25 |   const handleAccept = () => {
26 |     localStorage.setItem('cookie-consent', 'accepted');
27 |     setIsVisible(false);
28 |   };
29 | 
30 |   const handleDecline = () => {
31 |     localStorage.setItem('cookie-consent', 'declined');
32 |     setIsVisible(false);
33 |   };
34 | 
35 |   const isAdminRoute = pathname?.startsWith('/admin');
36 |   if (isAdminRoute || !isVisible) return null;
37 | 
38 |   return (
39 |     <AnimatePresence>
40 |       {isVisible && (
41 |         <motion.div
42 |           initial={{ y: 100, opacity: 0 }}
43 |           animate={{ y: 0, opacity: 1 }}
44 |           exit={{ y: 100, opacity: 0 }}
45 |           transition={{ type: 'spring', damping: 20, stiffness: 100 }}
46 |           className="fixed bottom-6 left-6 right-6 z-[100] md:left-auto md:max-w-md"
47 |         >
48 |           <div className="bg-background/80 backdrop-blur-xl border border-border/40 p-6 rounded-[2rem] shadow-2xl overflow-hidden relative group">
49 |             {/* Background design elements */}
50 |             <div className="absolute -top-10 -right-10 size-32 bg-primary/5 rounded-full blur-3xl transition-transform group-hover:scale-150 duration-700" />
51 |             
52 |             <div className="relative flex flex-col gap-4">
53 |               <div className="flex items-start justify-between gap-4">
54 |                 <div className="p-3 rounded-2xl bg-primary/10 text-primary">
55 |                   <Info className="size-5" />
56 |                 </div>
57 |                 <button 
58 |                   onClick={handleDecline}
59 |                   className="p-2 hover:bg-secondary rounded-xl transition-colors text-muted-foreground"
60 |                 >
61 |                   <X className="size-4" />
62 |                 </button>
63 |               </div>
64 | 
65 |               <div className="space-y-2">
66 |                 <h3 className="font-black uppercase tracking-tight text-sm">Cookie Policy</h3>
67 |                 <p className="text-xs text-muted-foreground leading-relaxed">
68 |                   We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking &quot;Accept All&quot;, you consent to our use of cookies.
69 |                 </p>
70 |               </div>
71 | 
72 |               <div className="flex flex-col sm:flex-row gap-3 pt-2">
73 |                 <Button 
74 |                   onClick={handleAccept}
75 |                   className="flex-1 rounded-xl bg-foreground text-background font-black uppercase tracking-tighter text-[10px] h-11"
76 |                 >
77 |                   Accept All
78 |                 </Button>
79 |                 <Button 
80 |                   variant="outline"
81 |                   onClick={handleDecline}
82 |                   className="flex-1 rounded-xl border-border/40 text-[10px] font-black uppercase tracking-tighter h-11"
83 |                 >
84 |                   Reject Non-Essential
85 |                 </Button>
86 |               </div>
87 |             </div>
88 |           </div>
89 |         </motion.div>
90 |       )}
91 |     </AnimatePresence>
92 |   );
93 | }
94 |
```

### File: `apps/web/components/expertise-card.tsx`

> 52 lines | 2.1 KB

```tsx
 1 | 'use client';
 2 | 
 3 | import React from 'react';
 4 | import { motion } from 'motion/react';
 5 | import { FiCheckCircle } from 'react-icons/fi';
 6 | 
 7 | export function ExpertiseCard() {
 8 |   return (
 9 |     <motion.div 
10 |       initial={{ opacity: 0, y: 20 }}
11 |       whileInView={{ opacity: 1, y: 0 }}
12 |       viewport={{ once: true }}
13 |       transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
14 |       whileHover={{ y: -5 }}
15 |       className="group relative bg-foreground p-10 rounded-[2.5rem] text-background overflow-hidden cursor-default shadow-xl"
16 |     >
17 |        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
18 |        
19 |        <motion.div
20 |          initial={{ scale: 0.8 }}
21 |          whileInView={{ scale: 1 }}
22 |          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
23 |        >
24 |          <FiCheckCircle className="size-10 mb-6 text-primary group-hover:scale-110 transition-transform" />
25 |        </motion.div>
26 | 
27 |        <h4 className="text-3xl font-black mb-4 tracking-tighter uppercase leading-none">Guaranteed <br /> Expertise.</h4>
28 |        <p className="text-sm font-medium text-background/60 leading-relaxed max-w-[240px]">
29 |          Every project is guided by experienced experts, ensuring quality and attention from start to finish.
30 |        </p>
31 |        
32 |        <div className="mt-8 flex gap-1">
33 |           {[...Array(5)].map((_, i) => (
34 |             <div key={i} className="h-1 w-8 bg-background/10 rounded-full overflow-hidden">
35 |               <motion.div 
36 |                 initial={{ x: "-100%" }}
37 |                 whileInView={{ x: "0%" }}
38 |                 transition={{ delay: 0.4 + (i * 0.1), duration: 0.8 }}
39 |                 className="h-full bg-primary w-full" 
40 |               />
41 |             </div>
42 |           ))}
43 |        </div>
44 | 
45 |        {/* Decorative corner element */}
46 |        <div className="absolute bottom-4 right-4 opacity-10 font-black text-[10px] uppercase tracking-[0.3em] group-hover:opacity-30 transition-opacity">
47 |          Verified
48 |        </div>
49 |     </motion.div>
50 |   );
51 | }
52 |
```

### File: `apps/web/components/feature-grid.tsx`

> 47 lines | 2.4 KB

```tsx
 1 | 'use client';
 2 | 
 3 | import React from 'react';
 4 | import { motion } from 'motion/react';
 5 | import { Card, CardContent } from '@/components/ui/card';
 6 | import { FiCode, FiLayers, FiZap, FiShield } from 'react-icons/fi';
 7 | 
 8 | const FEATURES = [
 9 |   { icon: FiCode, title: "Clean Architecture", desc: "Production-ready codebases optimized for scale and absolute readability." },
10 |   { icon: FiLayers, title: "Impactful Design", desc: "User experiences that command attention and convert visitors into believers." },
11 |   { icon: FiZap, title: "Speed to Market", desc: "Skip the early struggle with pre-built components that save hundreds of hours." },
12 |   { icon: FiShield, title: "Rock-Solid Build", desc: "Engineered for maximum reliability with security as a non-negotiable standard." }
13 | ];
14 | 
15 | export function FeatureGrid() {
16 |   return (
17 |     <section className="py-32 bg-secondary/5 relative overflow-hidden">
18 |       <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border/40 to-transparent" />
19 |       <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
20 |       
21 |       <div className="container mx-auto max-w-7xl px-6 relative z-10">
22 |         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
23 |           {FEATURES.map((feature, idx) => (
24 |             <motion.div
25 |               key={`feature-${idx}`}
26 |               initial={{ opacity: 0, y: 20 }}
27 |               whileInView={{ opacity: 1, y: 0 }}
28 |               viewport={{ once: true }}
29 |               transition={{ delay: idx * 0.1 }}
30 |             >
31 |               <Card className="bg-background/40 backdrop-blur-md border-border/40 hover:border-primary/20 transition-all duration-700 rounded-[2.5rem] h-full shadow-none group hover:bg-background/80">
32 |                 <CardContent className="p-10">
33 |                   <div className="size-14 rounded-2xl bg-foreground text-background flex items-center justify-center mb-8 group-hover:rotate-[10deg] transition-transform duration-500">
34 |                     <feature.icon className="w-7 h-7" />
35 |                   </div>
36 |                   <h3 className="text-2xl font-black tracking-tighter mb-4">{feature.title}</h3>
37 |                   <p className="text-muted-foreground font-medium leading-relaxed">{feature.desc}</p>
38 |                 </CardContent>
39 |               </Card>
40 |             </motion.div>
41 |           ))}
42 |         </div>
43 |       </div>
44 |     </section>
45 |   );
46 | }
47 |
```

### File: `apps/web/components/footer.tsx`

> 62 lines | 3.7 KB

```tsx
 1 | "use client";
 2 | 
 3 | import React from "react";
 4 | import Link from "next/link";
 5 | import { FaInstagram, FaFacebook, FaYoutube, FaThreads } from "react-icons/fa6";
 6 | import { usePathname } from "next/navigation";
 7 | 
 8 | export function Footer() {
 9 |   const pathname = usePathname();
10 |   const isAdminRoute = pathname?.startsWith('/admin');
11 |   if (isAdminRoute) return null;
12 |   return (
13 |     <footer className="py-20 border-t border-border/40 bg-background">
14 |       <div className="container mx-auto px-6">
15 |         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
16 |           <div>
17 |             <div className="text-2xl font-black tracking-tighter mb-2">SOLO RISK</div>
18 |             <p className="text-muted-foreground text-sm font-medium">Engineering the future of digital commerce.</p>
19 |           </div>
20 |           <div className="grid grid-cols-2 sm:grid-cols-3 gap-10">
21 |             <div className="flex flex-col gap-3">
22 |               <span className="text-xs font-bold uppercase tracking-widest text-foreground/40 text-nowrap">Explore</span>
23 |               <Link href="/product" className="text-sm font-semibold hover:text-primary transition-colors">Products</Link>
24 |               <Link href="/solution" className="text-sm font-semibold hover:text-primary transition-colors">Solutions</Link>
25 |             </div>
26 |             <div className="flex flex-col gap-3">
27 |               <span className="text-xs font-bold uppercase tracking-widest text-foreground/40 text-nowrap">Company</span>
28 |               <Link href="/about" className="text-sm font-semibold hover:text-primary transition-colors">About Us</Link>
29 |               <Link href="/ai-content" className="text-sm font-semibold hover:text-primary transition-colors">Ai Content</Link>
30 |             </div>
31 |             <div className="flex flex-col gap-3">
32 |               <span className="text-xs font-bold uppercase tracking-widest text-foreground/40 text-nowrap">Connect</span>
33 |               <a href="mailto:solorisk.business@gmail.com" className="text-sm font-semibold hover:text-primary transition-colors break-all">solorisk.business@gmail.com</a>
34 |               <div className="flex gap-4 mt-2">
35 |                 <a href="https://www.instagram.com/solo.risk?igsh=dTdrbHd6NjBpbm5p" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
36 |                   <FaInstagram className="size-5" />
37 |                 </a>
38 |                 <a href="https://www.threads.com/@solo.risk" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
39 |                   <FaThreads className="size-5" />
40 |                 </a>
41 |                 <a href="https://youtube.com/@solo-risk?si=O_3oXIMwe6u4cyjN" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
42 |                   <FaYoutube className="size-5" />
43 |                 </a>
44 |                 <a href="https://www.facebook.com/share/19s5NiPmWf/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
45 |                   <FaFacebook className="size-5" />
46 |                 </a>
47 |               </div>
48 |             </div>
49 |           </div>
50 |         </div>
51 |         <div className="mt-20 pt-10 border-t border-border/20 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
52 |           <p>© 2026 Solo Risk. All rights reserved.</p>
53 |           <div className="flex gap-6">
54 |             <Link href="#" className="hover:text-foreground">Privacy</Link>
55 |             <Link href="#" className="hover:text-foreground">Terms</Link>
56 |           </div>
57 |         </div>
58 |       </div>
59 |     </footer>
60 |   );
61 | }
62 |
```

### File: `apps/web/components/home-hero.tsx`

> 53 lines | 2.3 KB

```tsx
 1 | 'use client';
 2 | 
 3 | import React from 'react';
 4 | import { motion } from 'motion/react';
 5 | import { FiArrowRight, FiZap } from 'react-icons/fi';
 6 | import Link from 'next/link';
 7 | import { buttonVariants } from '@/components/ui/button';
 8 | import { cn } from '@/lib/utils';
 9 | 
10 | export function HomeHero() {
11 |   return (
12 |     <section className="relative pt-20 pb-12 md:pt-32 md:pb-20 px-6 text-center">
13 |       <div className="container mx-auto max-w-6xl">
14 |         <motion.div
15 |           initial={{ opacity: 0, y: 30 }}
16 |           animate={{ opacity: 1, y: 0 }}
17 |           transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
18 |         >
19 |           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-6">
20 |             <FiZap className="w-3 h-3 animate-pulse" />
21 |             <span>Digital Innovation Factory</span>
22 |           </div>
23 |           
24 |           <h1 className="text-5xl md:text-7xl lg:text-7xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/50 leading-[0.85] uppercase">
25 |             Build <br />
26 |             Beyond.
27 |           </h1>
28 |           
29 |           <p className="max-w-xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 font-medium tracking-tight">
30 |             Premium digital assets and custom-engineered solutions for innovators who refuse to settle for vanilla.
31 |           </p>
32 |           
33 |           <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
34 |             <Link 
35 |               href="/product" 
36 |               className={cn(buttonVariants({ size: "lg" }), "h-14 px-8 rounded-xl text-base font-bold group shadow-2xl hover:shadow-primary/25 transition-all duration-500 hover:scale-105 active:scale-100")}
37 |             >
38 |               Browse Shop
39 |               <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
40 |             </Link>
41 |             <Link 
42 |               href="/solution" 
43 |               className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-14 px-8 rounded-xl text-base font-bold border-border/60 hover:bg-secondary/20 transition-all")}
44 |             >
45 |               Custom Hire
46 |             </Link>
47 |           </div>
48 |         </motion.div>
49 |       </div>
50 |     </section>
51 |   );
52 | }
53 |
```

### File: `apps/web/components/inquiry-form.tsx`

> 41 lines | 2.0 KB

```tsx
 1 | 'use client';
 2 | 
 3 | import React from 'react';
 4 | import { FiSend } from 'react-icons/fi';
 5 | import { Button } from '@/components/ui/button';
 6 | import { Input } from '@/components/ui/input';
 7 | import { Textarea } from '@/components/ui/textarea';
 8 | import { motion } from 'motion/react';
 9 | 
10 | export function InquiryForm() {
11 |   return (
12 |     <motion.div
13 |       initial={{ opacity: 0, scale: 0.95 }}
14 |       whileInView={{ opacity: 1, scale: 1 }}
15 |       viewport={{ once: true }}
16 |     >
17 |       <div className="bg-secondary/10 rounded-[2.5rem] p-8 md:p-10 border border-border/40 relative overflow-hidden">
18 |         <h2 className="text-3xl font-black mb-4 tracking-tighter uppercase">Tell us about your project</h2>
19 |         <p className="text-sm text-muted-foreground mb-8 font-medium">Fill out the form and our lead engineer will get back to you within 24 hours.</p>
20 | 
21 |         <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
22 |           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
23 |             <Input placeholder="Your Name" className="h-12 rounded-xl bg-background border-border/40 px-5" />
24 |             <Input placeholder="Company Email" className="h-12 rounded-xl bg-background border-border/40 px-5" />
25 |           </div>
26 |           <Input placeholder="Budget Range (e.g. $10k - $50k)" className="h-12 rounded-xl bg-background border-border/40 px-5" />
27 |           <Textarea placeholder="Project Details" className="min-h-32 rounded-xl bg-background border-border/40 p-5" />
28 |           <Button className="w-full h-14 rounded-xl text-base font-bold group">
29 |             Send Inquiry
30 |             <FiSend className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
31 |           </Button>
32 |           
33 |           <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] text-center mt-6">
34 |             Form not working? Contact directly at <a href="mailto:solorisk.business@gmail.com" className="text-primary hover:underline transition-all">solorisk.business@gmail.com</a>
35 |           </p>
36 |         </form>
37 |       </div>
38 |     </motion.div>
39 |   );
40 | }
41 |
```

### File: `apps/web/components/navbar.tsx`

> 365 lines | 16.7 KB

```tsx
  1 | 'use client';
  2 | 
  3 | import React, { useState, useEffect } from 'react';
  4 | import Link from 'next/link';
  5 | import { usePathname } from 'next/navigation';
  6 | import { motion, AnimatePresence } from 'motion/react';
  7 | import { FiMenu, FiX, FiShoppingCart, FiUser, FiZap, FiSun, FiMoon, FiHeart, FiLogOut, FiShield } from 'react-icons/fi';
  8 | import { useTheme } from 'next-themes';
  9 | import { cn } from '@/lib/utils';
 10 | import { Button, buttonVariants } from '@/components/ui/button';
 11 | import { useCart } from '@/lib/cart-context';
 12 | import { useAuth } from '@/lib/auth-provider';
 13 | import { CATEGORIES } from '@/lib/data';
 14 | import Image from 'next/image';
 15 | 
 16 | const NAV_LINKS = [
 17 |   { label: 'Home', href: '/' },
 18 |   { label: 'Products', href: '/product' },
 19 |   { label: 'Ai Content', href: '/ai-content' },
 20 |   { label: 'Hire Us', href: '/solution' },
 21 |   { label: 'About', href: '/about' },
 22 | ];
 23 | 
 24 | export function Navbar() {
 25 |   const [isOpen, setIsOpen] = useState(false);
 26 |   const [scrolled, setScrolled] = useState(false);
 27 |   const [mounted, setMounted] = useState(false);
 28 |   const { theme, setTheme } = useTheme();
 29 |   const pathname = usePathname();
 30 | 
 31 |   const { totalItems } = useCart();
 32 |   const { user, profile, role, signOut } = useAuth();
 33 |   const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
 34 | 
 35 |   useEffect(() => {
 36 |     requestAnimationFrame(() => setMounted(true));
 37 |     const handleScroll = () => setScrolled(window.scrollY > 20);
 38 |     window.addEventListener('scroll', handleScroll);
 39 |     return () => window.removeEventListener('scroll', handleScroll);
 40 |   }, []);
 41 | 
 42 |   const isAdminRoute = pathname?.startsWith('/admin');
 43 |   if (isAdminRoute) return null;
 44 | 
 45 |   return (
 46 |     <nav
 47 |       className={cn(
 48 |         'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b',
 49 |         scrolled
 50 |           ? 'bg-background/80 backdrop-blur-xl border-border/40 py-3'
 51 |           : 'bg-transparent border-transparent py-5'
 52 |       )}
 53 |     >
 54 |       <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
 55 |         {/* Logo */}
 56 |         <Link href="/" className="flex items-center gap-1.5 md:gap-2 group shrink-0">
 57 |           <div className="size-7 md:size-8 rounded-lg bg-foreground text-background flex items-center justify-center font-bold text-lg md:text-xl group-hover:scale-110 transition-transform">
 58 |             S
 59 |           </div>
 60 |           <span className="font-black tracking-tighter text-lg md:text-xl">SOLO RISK</span>
 61 |         </Link>
 62 | 
 63 |         {/* Desktop Nav */}
 64 |         <div className="hidden lg:flex items-center gap-1">
 65 |           {NAV_LINKS.map((link) => (
 66 |             <div key={`nav-container-${link.href}`} className="relative group/nav-item">
 67 |               <Link
 68 |                 href={link.href}
 69 |                 className={cn(
 70 |                   'px-4 py-2 text-sm font-medium rounded-full transition-all relative inline-flex items-center gap-1',
 71 |                   pathname === link.href || (link.label === 'Products' && pathname.startsWith('/product'))
 72 |                     ? 'text-foreground bg-secondary/20'
 73 |                     : 'text-muted-foreground hover:text-foreground hover:bg-secondary/10'
 74 |                 )}
 75 |               >
 76 |                 {link.label}
 77 |                 {(pathname === link.href || (link.label === 'Products' && pathname.startsWith('/product'))) && (
 78 |                   <motion.div
 79 |                     layoutId="active-nav"
 80 |                     className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-foreground"
 81 |                   />
 82 |                 )}
 83 |               </Link>
 84 | 
 85 |               {/* Products Dropdown */}
 86 |               {link.label === 'Products' && (
 87 |                 <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover/nav-item:opacity-100 group-hover/nav-item:visible transition-all duration-300 translate-y-2 group-hover/nav-item:translate-y-0 z-[60]">
 88 |                   <div className="w-[600px] bg-background/80 backdrop-blur-2xl border border-border/40 rounded-[2.5rem] shadow-2xl p-8 grid grid-cols-2 gap-8 ring-1 ring-black/5 dark:ring-white/5">
 89 |                     <div className="flex flex-col gap-6">
 90 |                       <div className="space-y-1">
 91 |                         <h3 className="text-[10px] font-black uppercase tracking-widest text-primary">Discover</h3>
 92 |                         <p className="text-xl font-black tracking-tight uppercase">Categories</p>
 93 |                       </div>
 94 |                       <div className="grid gap-2">
 95 |                         {CATEGORIES.map((cat) => (
 96 |                           <Link
 97 |                             key={`nav-cat-${cat.name}`}
 98 |                             href={`/product?category=${encodeURIComponent(cat.name)}`}
 99 |                             className="group/cat-item flex flex-col p-4 rounded-2xl hover:bg-secondary/50 transition-all border border-transparent hover:border-border/40"
100 |                           >
101 |                             <span className="font-bold text-sm group-hover/cat-item:text-primary transition-colors">{cat.name}</span>
102 |                             <span className="text-[10px] text-muted-foreground line-clamp-1">{cat.description}</span>
103 |                           </Link>
104 |                         ))}
105 |                       </div>
106 |                     </div>
107 |                     
108 |                     <div className="flex flex-col gap-6 bg-secondary/20 rounded-[1.5rem] p-6 justify-between">
109 |                       <div className="space-y-4">
110 |                         <div className="size-12 rounded-2xl bg-foreground text-background flex items-center justify-center font-bold text-2xl">
111 |                           S
112 |                         </div>
113 |                         <div className="space-y-2">
114 |                           <h4 className="font-black uppercase tracking-tight">Need a Custom Solution?</h4>
115 |                           <p className="text-xs text-muted-foreground leading-relaxed">
116 |                             Beyond templates, we build high-performance software tailored to your specific workflow.
117 |                           </p>
118 |                         </div>
119 |                       </div>
120 |                       <Link 
121 |                         href="/solution"
122 |                         className="inline-flex items-center justify-center h-12 px-6 rounded-xl bg-foreground text-background text-xs font-black uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all"
123 |                       >
124 |                         View Services
125 |                       </Link>
126 |                     </div>
127 |                   </div>
128 |                 </div>
129 |               )}
130 |             </div>
131 |           ))}
132 |         </div>
133 | 
134 |         {/* Actions - Combined some on smaller desktop/tablet */}
135 |         <div className="hidden lg:flex items-center gap-2 lg:gap-3">
136 |           <div className="flex items-center gap-2">
137 |             <Button 
138 |               variant="ghost" 
139 |               size="icon" 
140 |               className="rounded-full"
141 |               onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
142 |             >
143 |               {mounted && (theme === 'dark' ? <FiMoon className="size-5" /> : <FiSun className="size-5" />)}
144 |               {!mounted && <div className="size-5" />}
145 |             </Button>
146 |             <Link 
147 |               href="/wishlist" 
148 |               className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full")}
149 |             >
150 |               <FiHeart className="size-5" />
151 |             </Link>
152 |           </div>
153 |           <Link 
154 |             href="/cart" 
155 |             className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full relative")}
156 |           >
157 |             <FiShoppingCart className="size-5" />
158 |             {mounted && totalItems > 0 && (
159 |               <span className="absolute -top-1 -right-1 size-5 bg-primary text-primary-foreground text-[10px] font-black rounded-full flex items-center justify-center shadow-lg">
160 |                 {totalItems}
161 |               </span>
162 |             )}
163 |           </Link>
164 |           
165 |           {user ? (
166 |             <div className="relative">
167 |               <button 
168 |                 onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
169 |                 className="size-10 rounded-full border border-border/40 overflow-hidden hover:ring-2 hover:ring-primary/20 transition-all flex items-center justify-center bg-secondary/50"
170 |               >
171 |                 {profile?.avatar_url ? (
172 |                   <Image src={profile.avatar_url} alt={profile.full_name || 'User'} width={40} height={40} referrerPolicy="no-referrer" />
173 |                 ) : (
174 |                   <FiUser className="size-5" />
175 |                 )}
176 |               </button>
177 |               
178 |               <AnimatePresence>
179 |                 {isUserMenuOpen && (
180 |                   <>
181 |                     <motion.div 
182 |                       initial={{ opacity: 0 }}
183 |                       animate={{ opacity: 1 }}
184 |                       exit={{ opacity: 0 }}
185 |                       className="fixed inset-0 z-40" 
186 |                       onClick={() => setIsUserMenuOpen(false)}
187 |                     />
188 |                     <motion.div
189 |                       initial={{ opacity: 0, y: 10, scale: 0.95 }}
190 |                       animate={{ opacity: 1, y: 0, scale: 1 }}
191 |                       exit={{ opacity: 0, y: 10, scale: 0.95 }}
192 |                       className="absolute top-full right-0 mt-4 w-56 bg-background/80 backdrop-blur-2xl border border-border/40 rounded-2xl shadow-2xl p-2 z-50 overflow-hidden"
193 |                     >
194 |                       <div className="px-3 py-2 border-b border-border/40 mb-1">
195 |                         <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">Account</p>
196 |                         <p className="font-bold truncate">{profile?.full_name || user.email}</p>
197 |                       </div>
198 |                       <Link 
199 |                         href="/profile"
200 |                         onClick={() => setIsUserMenuOpen(false)}
201 |                         className="w-full flex items-center gap-2 px-3 py-2 text-sm font-semibold hover:bg-secondary/50 rounded-xl transition-colors mb-1"
202 |                       >
203 |                         <FiUser /> Profile
204 |                       </Link>
205 |                       {role === 'admin' && (
206 |                         <Link 
207 |                           href="/admin"
208 |                           onClick={() => setIsUserMenuOpen(false)}
209 |                           className="w-full flex items-center gap-2 px-3 py-2 text-sm font-semibold text-primary hover:bg-secondary/50 rounded-xl transition-colors mb-1"
210 |                         >
211 |                           <FiShield className="size-4" /> Admin Panel
212 |                         </Link>
213 |                       )}
214 |                       <button 
215 |                         onClick={() => { signOut(); setIsUserMenuOpen(false); }}
216 |                         className="w-full flex items-center gap-2 px-3 py-2 text-sm font-semibold text-destructive hover:bg-destructive/5 rounded-xl transition-colors"
217 |                       >
218 |                         <FiLogOut /> Logout
219 |                       </button>
220 |                     </motion.div>
221 |                   </>
222 |                 )}
223 |               </AnimatePresence>
224 |             </div>
225 |           ) : (
226 |             <Link 
227 |               href="/login" 
228 |               className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full")}
229 |             >
230 |               <FiUser className="size-5" />
231 |             </Link>
232 |           )}
233 |         </div>
234 | 
235 |         {/* Mobile Toggle & Actions */}
236 |         <div className="flex items-center gap-2 lg:hidden">
237 |           <Button 
238 |             variant="ghost" 
239 |             size="icon" 
240 |             className="rounded-full hidden md:flex"
241 |             onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
242 |           >
243 |             {mounted && (theme === 'dark' ? <FiSun className="size-5" /> : <FiMoon className="size-5" />)}
244 |             {!mounted && <div className="size-5" />}
245 |           </Button>
246 |           <Link 
247 |             href={user ? "/profile" : "/login"} 
248 |             className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full bg-secondary/20")}
249 |           >
250 |             <FiUser className="size-5" />
251 |           </Link>
252 |           <Link 
253 |             href="/cart" 
254 |             className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full relative bg-secondary/20")}
255 |           >
256 |             <FiShoppingCart className="size-5" />
257 |             {mounted && totalItems > 0 && (
258 |               <span className="absolute -top-1 -right-1 size-5 bg-primary text-primary-foreground text-[10px] font-black rounded-full flex items-center justify-center shadow-lg">
259 |                 {totalItems}
260 |               </span>
261 |             )}
262 |           </Link>
263 |           <Button
264 |             variant="ghost" 
265 |             size="icon"
266 |             onClick={() => setIsOpen(!isOpen)}
267 |             className="rounded-full"
268 |           >
269 |             {isOpen ? <FiX className="size-6" /> : <FiMenu className="size-6" />}
270 |           </Button>
271 |         </div>
272 |       </div>
273 | 
274 |       {/* Mobile Menu */}
275 |       <AnimatePresence>
276 |         {isOpen && (
277 |           <motion.div
278 |             initial={{ opacity: 0, height: 0 }}
279 |             animate={{ opacity: 1, height: 'auto' }}
280 |             exit={{ opacity: 0, height: 0 }}
281 |             className="lg:hidden bg-background border-b border-border/40 overflow-hidden"
282 |           >
283 |             <div className="px-6 py-8 flex flex-col gap-4">
284 |               {NAV_LINKS.map((link) => (
285 |                 <Link
286 |                   key={`mobile-nav-${link.href}`}
287 |                   href={link.href}
288 |                   onClick={() => setIsOpen(false)}
289 |                   className={cn(
290 |                     'text-2xl font-bold tracking-tight py-2',
291 |                     pathname === link.href ? 'text-primary' : 'text-muted-foreground'
292 |                   )}
293 |                 >
294 |                   {link.label}
295 |                 </Link>
296 |               ))}
297 |               <div className="pt-6 border-t border-border/40 flex flex-col gap-4">
298 |                 <div className="flex items-center justify-between px-2">
299 |                   <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest text-[10px]">Theme</span>
300 |                   <Button 
301 |                     variant="ghost" 
302 |                     size="sm" 
303 |                     className="gap-2 rounded-xl"
304 |                     onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
305 |                   >
306 |                     {mounted && (theme === 'dark' ? (
307 |                       <><FiSun className="size-4" /> Light Mode</>
308 |                     ) : (
309 |                       <><FiMoon className="size-4" /> Dark Mode</>
310 |                     ))}
311 |                   </Button>
312 |                 </div>
313 |                 <Link
314 |                   href={user ? "/profile" : "/login"}
315 |                   onClick={() => setIsOpen(false)}
316 |                   className={cn(buttonVariants(), "flex items-center justify-center gap-2")}
317 |                 >
318 |                   <FiUser /> Account
319 |                 </Link>
320 |                 {user && role === 'admin' && (
321 |                   <Link
322 |                     href="/admin"
323 |                     onClick={() => setIsOpen(false)}
324 |                     className={cn(buttonVariants({ variant: "outline" }), "flex items-center justify-center gap-2 text-primary border-primary/20 hover:bg-primary/5")}
325 |                   >
326 |                     <FiShield className="size-4" /> Admin Panel
327 |                   </Link>
328 |                 )}
329 |                 <Link 
330 |                   href="/wishlist"
331 |                   onClick={() => setIsOpen(false)}
332 |                   className={cn(buttonVariants({ variant: "outline" }), "gap-2")}
333 |                 >
334 |                    <FiHeart /> Wishlist
335 |                 </Link>
336 |                 <Link 
337 |                   href="/cart"
338 |                   onClick={() => setIsOpen(false)}
339 |                   className={cn(buttonVariants({ variant: "outline" }), "gap-2 relative justify-start")}
340 |                 >
341 |                   <FiShoppingCart /> Cart
342 |                   {mounted && totalItems > 0 && (
343 |                     <span className="ml-auto size-5 bg-primary text-primary-foreground text-[10px] font-black rounded-full flex items-center justify-center">
344 |                       {totalItems}
345 |                     </span>
346 |                   )}
347 |                 </Link>
348 | 
349 |                 {user && (
350 |                   <button
351 |                     onClick={() => { signOut(); setIsOpen(false); }}
352 |                     className={cn(buttonVariants({ variant: "destructive" }), "gap-2 mt-2")}
353 |                   >
354 |                     <FiLogOut /> Logout
355 |                   </button>
356 |                 )}
357 |               </div>
358 |             </div>
359 |           </motion.div>
360 |         )}
361 |       </AnimatePresence>
362 |     </nav>
363 |   );
364 | }
365 |
```

### File: `apps/web/components/product-actions.tsx`

> 84 lines | 2.9 KB

```tsx
 1 | 'use client'
 2 | 
 3 | import React, { useState } from 'react'
 4 | import { motion, AnimatePresence } from 'motion/react'
 5 | import { FiShoppingCart, FiCreditCard, FiHeart, FiShield } from 'react-icons/fi'
 6 | import { Button } from '@/components/ui/button'
 7 | import { useWishlist } from '@/lib/wishlist-context'
 8 | import { useCart } from '@/lib/cart-context'
 9 | import { useRouter } from 'next/navigation'
10 | import { cn } from '@/lib/utils'
11 | import type { Product } from '@/lib/data'
12 | 
13 | interface ProductActionsProps {
14 |   product: Product
15 | }
16 | 
17 | export function ProductActions({ product }: ProductActionsProps) {
18 |   const { toggleWishlist, isInWishlist } = useWishlist()
19 |   const { addItem } = useCart()
20 |   const router = useRouter()
21 |   const [isFlying, setIsFlying] = useState(false)
22 | 
23 |   const handleAddToCart = () => {
24 |     addItem(product)
25 |     setIsFlying(true)
26 |     setTimeout(() => setIsFlying(false), 1000)
27 |   }
28 | 
29 |   const handleBuyNow = () => {
30 |     addItem(product)
31 |     router.push('/cart')
32 |   }
33 | 
34 |   return (
35 |     <div className="space-y-8">
36 |       <div className="flex flex-col sm:flex-row gap-4 pt-8">
37 |         <Button
38 |           onClick={handleAddToCart}
39 |           className="relative h-16 flex-1 rounded-2xl text-lg font-black uppercase tracking-tight bg-foreground text-background hover:scale-[1.02] transition-all overflow-hidden"
40 |         >
41 |           <AnimatePresence>
42 |             {isFlying && (
43 |               <motion.div
44 |                 initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
45 |                 animate={{ x: 300, y: -500, scale: 0.1, opacity: 0 }}
46 |                 transition={{ duration: 0.8, ease: 'easeIn' }}
47 |                 className="absolute inset-0 bg-primary flex items-center justify-center z-10"
48 |               >
49 |                 <FiShoppingCart className="size-8" />
50 |               </motion.div>
51 |             )}
52 |           </AnimatePresence>
53 |           <FiShoppingCart className="mr-2" /> Add to Cart
54 |         </Button>
55 |         <Button
56 |           onClick={handleBuyNow}
57 |           className="h-16 flex-1 rounded-2xl text-lg font-black uppercase tracking-tight bg-primary text-primary-foreground hover:scale-[1.02] transition-all"
58 |         >
59 |           <FiCreditCard className="mr-2" /> Buy Now
60 |         </Button>
61 |         <Button
62 |           variant="outline"
63 |           size="icon"
64 |           onClick={() => toggleWishlist(product.id)}
65 |           className={cn(
66 |             'h-16 w-16 rounded-2xl transition-all border-border/40 shrink-0',
67 |             isInWishlist(product.id)
68 |               ? 'text-red-500 bg-red-500/5 border-red-500/20'
69 |               : 'hover:bg-secondary'
70 |           )}
71 |         >
72 |           <FiHeart className={cn('size-6', isInWishlist(product.id) && 'fill-current')} />
73 |         </Button>
74 |       </div>
75 |       <div className="flex items-center gap-3 text-muted-foreground/60 justify-center sm:justify-start">
76 |         <FiShield className="size-4" />
77 |         <span className="text-[10px] font-bold uppercase tracking-widest">
78 |           Enterprise Grade Security & Support Included
79 |         </span>
80 |       </div>
81 |     </div>
82 |   )
83 | }
84 |
```

### File: `apps/web/components/product-card.tsx`

> 133 lines | 5.8 KB

```tsx
  1 | 'use client';
  2 | 
  3 | import React, { useState } from 'react';
  4 | import { motion, AnimatePresence } from 'framer-motion';
  5 | import { FiHeart, FiShoppingCart, FiCreditCard, FiArrowRight } from 'react-icons/fi';
  6 | import { useRouter } from 'next/navigation';
  7 | import { useWishlist } from '@/lib/wishlist-context';
  8 | import { useCart } from '@/lib/cart-context';
  9 | import { cn } from '@/lib/utils';
 10 | import {
 11 |   Tooltip,
 12 |   TooltipContent,
 13 |   TooltipProvider,
 14 |   TooltipTrigger,
 15 | } from "@/components/ui/tooltip";
 16 | import { CATEGORIES } from '@/lib/data';
 17 | 
 18 | export function ProductCard({ product, delay }: { product: any; delay: number }) {
 19 |   const { toggleWishlist, isInWishlist } = useWishlist();
 20 |   const { addItem } = useCart();
 21 |   const router = useRouter();
 22 |   const [isFlying, setIsFlying] = useState(false);
 23 | 
 24 |   const handleAddToCart = (e: React.MouseEvent) => {
 25 |     e.stopPropagation();
 26 |     addItem(product);
 27 |     setIsFlying(true);
 28 |     setTimeout(() => setIsFlying(false), 1000);
 29 |   };
 30 | 
 31 |   const handleBuyNow = (e: React.MouseEvent) => {
 32 |     e.stopPropagation();
 33 |     addItem(product);
 34 |     router.push(`/cart`);
 35 |   };
 36 | 
 37 |   return (
 38 |     <motion.div
 39 |       initial={{ opacity: 0, y: 20 }}
 40 |       whileInView={{ opacity: 1, y: 0 }}
 41 |       viewport={{ once: true }}
 42 |       transition={{ delay }}
 43 |       onClick={() => router.push(`/product/${product.id}`)}
 44 |       className="group relative border border-border/40 bg-card rounded-[2rem] overflow-hidden hover:border-primary/20 transition-all duration-500 flex flex-col hover:shadow-2xl cursor-pointer h-full"
 45 |     >
 46 |       <div className="aspect-[4/3] bg-secondary/20 relative flex items-center justify-center overflow-hidden">
 47 |         <span className="text-6xl font-black text-foreground/5 group-hover:text-primary/10 group-hover:scale-110 transition-all duration-700 select-none uppercase">SR</span>
 48 |         
 49 |         <div className="absolute top-4 left-4 flex flex-col gap-2 scale-90 origin-top-left">
 50 |           <TooltipProvider>
 51 |             <Tooltip>
 52 |               <TooltipTrigger asChild onClick={(e) => e.stopPropagation()}>
 53 |                 <span className="px-3 py-1 rounded-full bg-background/80 backdrop-blur-md border border-border/40 text-[10px] font-bold uppercase tracking-widest cursor-help">
 54 |                   {product.category}
 55 |                 </span>
 56 |               </TooltipTrigger>
 57 |               <TooltipContent className="bg-foreground text-background font-bold text-[10px] uppercase tracking-widest p-2">
 58 |                 <p>{CATEGORIES.find(c => c.name === product.category)?.description}</p>
 59 |               </TooltipContent>
 60 |             </Tooltip>
 61 |           </TooltipProvider>
 62 | 
 63 |           {product.isNew && (
 64 |             <motion.span 
 65 |               initial={{ opacity: 0, x: -10 }}
 66 |               animate={{ opacity: 1, x: 0 }}
 67 |               className="px-3 py-1 rounded-full bg-blue-500 text-white text-[9px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20"
 68 |             >
 69 |               New
 70 |             </motion.span>
 71 |           )}
 72 | 
 73 |           {product.isSale && (
 74 |             <motion.span 
 75 |               initial={{ opacity: 0, x: -10 }}
 76 |               animate={{ opacity: 1, x: 0 }}
 77 |               className="px-3 py-1 rounded-full bg-red-500 text-white text-[9px] font-black uppercase tracking-widest shadow-lg shadow-red-500/20"
 78 |             >
 79 |               Sale -{product.discount}%
 80 |             </motion.span>
 81 |           )}
 82 |         </div>
 83 | 
 84 |         <button 
 85 |           onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product.id); }}
 86 |           className={cn(
 87 |             "absolute top-4 right-4 size-10 rounded-full flex items-center justify-center transition-all bg-background/80 backdrop-blur-md border border-border/40 hover:scale-110 z-10",
 88 |             isInWishlist(product.id) ? "text-red-500 fill-red-500 border-red-500/20" : "text-muted-foreground hover:text-foreground"
 89 |           )}
 90 |         >
 91 |           <FiHeart className={cn("size-4", isInWishlist(product.id) && "fill-current")} />
 92 |         </button>
 93 |       </div>
 94 | 
 95 |       <div className="p-6 lg:p-8 flex flex-col flex-1">
 96 |         <div className="flex justify-between items-start gap-4 mb-4">
 97 |           <h3 className="font-bold text-xl tracking-tight leading-tight group-hover:text-primary transition-colors line-clamp-1 uppercase">{product.title}</h3>
 98 |           <span className="text-2xl font-black tracking-tighter">${product.price}</span>
 99 |         </div>
100 |         
101 |         <p className="text-muted-foreground text-sm font-medium leading-relaxed mb-8 line-clamp-2">{product.description}</p>
102 |         
103 |         <div className="mt-auto flex gap-2">
104 |           <button 
105 |             onClick={handleAddToCart}
106 |             className="relative flex-1 py-4 rounded-2xl bg-foreground text-background font-bold text-sm hover:scale-[1.02] transition-all active:scale-[0.98] flex items-center justify-center overflow-hidden"
107 |           >
108 |             <AnimatePresence>
109 |               {isFlying && (
110 |                 <motion.div
111 |                   initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
112 |                   animate={{ x: 200, y: -400, scale: 0.1, opacity: 0 }}
113 |                   transition={{ duration: 0.8, ease: "easeIn" }}
114 |                   className="absolute inset-0 bg-primary flex items-center justify-center z-10"
115 |                 >
116 |                   <FiShoppingCart className="size-6" />
117 |                 </motion.div>
118 |               )}
119 |             </AnimatePresence>
120 |             Add to Cart
121 |           </button>
122 |           <button 
123 |             onClick={handleBuyNow}
124 |             className="px-6 rounded-2xl bg-primary text-primary-foreground font-black text-sm hover:scale-[1.02] transition-all flex items-center justify-center"
125 |           >
126 |             <FiCreditCard className="size-4" />
127 |           </button>
128 |         </div>
129 |       </div>
130 |     </motion.div>
131 |   );
132 | }
133 |
```

### File: `apps/web/components/product-filter-sidebar.tsx`

> 111 lines | 4.6 KB

```tsx
  1 | 'use client';
  2 | 
  3 | import React from 'react';
  4 | import { useRouter, useSearchParams } from 'next/navigation';
  5 | import { FiCheck, FiChevronDown } from 'react-icons/fi';
  6 | import { CATEGORIES } from '@/lib/data';
  7 | import {
  8 |   Tooltip,
  9 |   TooltipContent,
 10 |   TooltipProvider,
 11 |   TooltipTrigger,
 12 | } from "@/components/ui/tooltip";
 13 | import { motion, AnimatePresence } from 'motion/react';
 14 | import { cn } from '@/lib/utils';
 15 | 
 16 | export function ProductFilterSidebar() {
 17 |   const router = useRouter();
 18 |   const searchParams = useSearchParams();
 19 |   
 20 |   const selectedCategory = searchParams.get('category') || 'All';
 21 |   const selectedSubcategory = searchParams.get('subcategory') || 'All';
 22 | 
 23 |   const updateFilters = (category: string, subcategory: string = 'All') => {
 24 |     const params = new URLSearchParams(searchParams.toString());
 25 |     if (category === 'All') {
 26 |       params.delete('category');
 27 |       params.delete('subcategory');
 28 |     } else {
 29 |       params.set('category', category);
 30 |       if (subcategory === 'All') {
 31 |         params.delete('subcategory');
 32 |       } else {
 33 |         params.set('subcategory', subcategory);
 34 |       }
 35 |     }
 36 |     params.set('page', '1');
 37 |     router.push(`/product?${params.toString()}`, { scroll: false });
 38 |   };
 39 | 
 40 |   return (
 41 |     <aside className="hidden lg:block w-64 shrink-0">
 42 |       <div className="sticky top-28 space-y-8">
 43 |         <div>
 44 |           <div className="flex items-center justify-between mb-6">
 45 |             <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Categories</h3>
 46 |             {selectedCategory !== "All" && (
 47 |               <span className="size-2 rounded-full bg-primary animate-pulse" />
 48 |             )}
 49 |           </div>
 50 |           <ul className="space-y-1">
 51 |             <li>
 52 |               <button
 53 |                 onClick={() => updateFilters("All")}
 54 |                 className={`w-full text-left px-4 py-3 rounded-xl transition-all text-sm font-bold flex items-center justify-between ${selectedCategory === "All" ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' : 'hover:bg-secondary text-muted-foreground hover:text-foreground'}`}
 55 |               >
 56 |                 All Products
 57 |                 {selectedCategory === "All" && <FiCheck className="size-4" />}
 58 |               </button>
 59 |             </li>
 60 |             {CATEGORIES.map((cat) => (
 61 |               <li key={`category-nav-${cat.name}`} className="space-y-1">
 62 |                 <TooltipProvider>
 63 |                   <Tooltip>
 64 |                     <TooltipTrigger
 65 |                       onClick={() => updateFilters(cat.name)}
 66 |                       className={`w-full text-left px-4 py-3 rounded-xl transition-all text-sm font-bold flex items-center justify-between ${selectedCategory === cat.name ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' : 'hover:bg-secondary text-muted-foreground hover:text-foreground'}`}
 67 |                     >
 68 |                       {cat.name}
 69 |                       {selectedCategory === cat.name && <FiCheck className="size-4" />}
 70 |                     </TooltipTrigger>
 71 |                     <TooltipContent side="right" className="bg-foreground text-background font-bold text-[10px] uppercase tracking-widest p-3">
 72 |                       <p>{cat.description}</p>
 73 |                     </TooltipContent>
 74 |                   </Tooltip>
 75 |                 </TooltipProvider>
 76 |                 
 77 |                 <AnimatePresence>
 78 |                   {selectedCategory === cat.name && cat.subcategories && (
 79 |                     <motion.ul
 80 |                       initial={{ opacity: 0, height: 0 }}
 81 |                       animate={{ opacity: 1, height: "auto" }}
 82 |                       exit={{ opacity: 0, height: 0 }}
 83 |                       className="pl-4 space-y-1 overflow-hidden"
 84 |                     >
 85 |                       {cat.subcategories.map((sub) => (
 86 |                         <li key={`sub-${sub}`}>
 87 |                           <button
 88 |                             onClick={() => updateFilters(cat.name, sub)}
 89 |                             className={cn(
 90 |                               "w-full text-left px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
 91 |                               selectedSubcategory === sub 
 92 |                                 ? "text-primary bg-primary/5" 
 93 |                                 : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
 94 |                             )}
 95 |                           >
 96 |                             {sub}
 97 |                           </button>
 98 |                         </li>
 99 |                       ))}
100 |                     </motion.ul>
101 |                   )}
102 |                 </AnimatePresence>
103 |               </li>
104 |             ))}
105 |           </ul>
106 |         </div>
107 |       </div>
108 |     </aside>
109 |   );
110 | }
111 |
```

### File: `apps/web/components/product-list.tsx`

> 210 lines | 9.6 KB

```tsx
  1 | 'use client';
  2 | 
  3 | import React, { useState } from 'react';
  4 | import { motion, AnimatePresence } from 'motion/react';
  5 | import { FiHeart, FiArrowRight, FiShoppingCart, FiCreditCard, FiSearch, FiArrowLeft } from 'react-icons/fi';
  6 | import { useRouter } from 'next/navigation';
  7 | import { useWishlist } from '@/lib/wishlist-context';
  8 | import { useCart } from '@/lib/cart-context';
  9 | import { cn } from '@/lib/utils';
 10 | import {
 11 |   Tooltip,
 12 |   TooltipContent,
 13 |   TooltipProvider,
 14 |   TooltipTrigger,
 15 | } from "@/components/ui/tooltip";
 16 | import { CATEGORIES } from '@/lib/data';
 17 | import { Button } from '@/components/ui/button';
 18 | import Link from 'next/link';
 19 | 
 20 | interface ProductListProps {
 21 |   products: any[];
 22 |   currentPage: number;
 23 |   totalPages: number;
 24 | }
 25 | 
 26 | export function ProductList({ products, currentPage, totalPages }: ProductListProps) {
 27 |   const { toggleWishlist, isInWishlist } = useWishlist();
 28 |   const { addItem } = useCart();
 29 |   const router = useRouter();
 30 |   const [isFlying, setIsFlying] = useState<string | null>(null);
 31 | 
 32 |   const handleAddToCart = (product: any) => {
 33 |     addItem(product);
 34 |     setIsFlying(product.id);
 35 |     setTimeout(() => setIsFlying(null), 1000);
 36 |   };
 37 | 
 38 |   const handleBuyNow = (product: any) => {
 39 |     addItem(product);
 40 |     router.push(`/cart`);
 41 |   };
 42 | 
 43 |   const updatePage = (page: number) => {
 44 |     const params = new URLSearchParams(window.location.search);
 45 |     params.set('page', page.toString());
 46 |     router.push(`/product?${params.toString()}`);
 47 |   };
 48 | 
 49 |   if (products.length === 0) {
 50 |     return (
 51 |       <div className="col-span-full py-20 text-center">
 52 |         <div className="size-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
 53 |           <FiSearch className="size-8 text-muted-foreground" />
 54 |         </div>
 55 |         <h3 className="text-2xl font-black tracking-tighter uppercase mb-2">No results found</h3>
 56 |         <p className="text-muted-foreground mb-8">Try adjusting your filters or search query.</p>
 57 |         <Button onClick={() => router.push('/product')} variant="outline" className="rounded-xl px-10 h-14 font-black uppercase tracking-tight">Clear Filters</Button>
 58 |       </div>
 59 |     );
 60 |   }
 61 | 
 62 |   return (
 63 |     <div className="flex-1">
 64 |       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
 65 |         {products.map((product) => (
 66 |           <motion.div
 67 |             layout
 68 |             initial={{ opacity: 0 }}
 69 |             animate={{ opacity: 1 }}
 70 |             whileHover={{ y: -8 }}
 71 |             key={`product-${product.id}`}
 72 |             onClick={() => router.push(`/product/${product.id}`)}
 73 |             className="group relative border border-border/40 bg-card rounded-[2rem] overflow-hidden hover:border-primary/20 transition-all duration-500 flex flex-col hover:shadow-2xl cursor-pointer"
 74 |           >
 75 |             <div className="aspect-[4/3] bg-secondary/20 relative flex items-center justify-center">
 76 |                <span className="text-6xl font-black text-foreground/5 group-hover:text-primary/10 transition-colors uppercase select-none">SR</span>
 77 |                <div className="absolute top-4 left-4 flex flex-col gap-2 scale-90 origin-top-left">
 78 |                   <TooltipProvider>
 79 |                     <Tooltip>
 80 |                       <TooltipTrigger onClick={(e) => e.stopPropagation()}>
 81 |                         <span className="px-3 py-1 rounded-full bg-background/80 backdrop-blur-md border border-border/40 text-[10px] font-bold uppercase tracking-widest cursor-help">
 82 |                           {product.category}
 83 |                         </span>
 84 |                       </TooltipTrigger>
 85 |                       <TooltipContent className="bg-foreground text-background font-bold text-[10px] uppercase tracking-widest p-2">
 86 |                         <p>{CATEGORIES.find(c => c.name === product.category)?.description}</p>
 87 |                       </TooltipContent>
 88 |                     </Tooltip>
 89 |                   </TooltipProvider>
 90 | 
 91 |                   {product.isNew && (
 92 |                     <motion.span 
 93 |                       initial={{ opacity: 0, x: -10 }}
 94 |                       animate={{ opacity: 1, x: 0 }}
 95 |                       className="px-3 py-1 rounded-full bg-blue-500 text-white text-[9px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20"
 96 |                     >
 97 |                       New
 98 |                     </motion.span>
 99 |                   )}
100 | 
101 |                   {product.isSale && (
102 |                     <motion.span 
103 |                       initial={{ opacity: 0, x: -10 }}
104 |                       animate={{ opacity: 1, x: 0 }}
105 |                       className="px-3 py-1 rounded-full bg-red-500 text-white text-[9px] font-black uppercase tracking-widest shadow-lg shadow-red-500/20"
106 |                     >
107 |                       Sale -{product.discount}%
108 |                     </motion.span>
109 |                   )}
110 |                </div>
111 |                <button 
112 |                 onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product.id); }}
113 |                 className={cn(
114 |                   "absolute top-4 right-4 size-10 rounded-full flex items-center justify-center transition-all bg-background/80 backdrop-blur-md border border-border/40 hover:scale-110",
115 |                   isInWishlist(product.id) ? "text-red-500 fill-red-500 border-red-500/20" : "text-muted-foreground hover:text-foreground"
116 |                 )}
117 |                >
118 |                   <FiHeart className={cn("size-4", isInWishlist(product.id) && "fill-current")} />
119 |                </button>
120 |             </div>
121 |             <div className="p-5 sm:p-6 lg:p-8 flex flex-col flex-1">
122 |               <div className="flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-4 mb-4">
123 |                 <h3 className="font-bold text-lg lg:text-xl tracking-tight leading-tight group-hover:text-primary transition-colors line-clamp-1">{product.title}</h3>
124 |                 <TooltipProvider>
125 |                   <Tooltip>
126 |                     <TooltipTrigger onClick={(e) => e.stopPropagation()}>
127 |                       <span className="text-xl lg:text-2xl font-black tracking-tighter cursor-help">
128 |                         ${product.price}
129 |                       </span>
130 |                     </TooltipTrigger>
131 |                     <TooltipContent className="bg-foreground text-background font-bold text-[10px] uppercase tracking-widest p-3">
132 |                       <p>One-time payment for digital license.</p>
133 |                     </TooltipContent>
134 |                   </Tooltip>
135 |                 </TooltipProvider>
136 |               </div>
137 |               <p className="text-muted-foreground text-xs lg:text-sm font-medium leading-relaxed mb-6 lg:mb-8 line-clamp-2">{product.description}</p>
138 |               <div className="mt-auto space-y-4">
139 |                 <div className="flex flex-col sm:flex-row gap-2">
140 |                   <button 
141 |                     onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}
142 |                     className="relative flex-1 py-3 lg:py-4 rounded-xl lg:rounded-2xl bg-foreground text-background font-bold text-xs lg:text-sm hover:scale-[1.02] transition-all active:scale-[0.98] flex items-center justify-center overflow-hidden"
143 |                   >
144 |                     <AnimatePresence>
145 |                       {isFlying === product.id && (
146 |                         <motion.div
147 |                           initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
148 |                           animate={{ x: 200, y: -400, scale: 0.1, opacity: 0 }}
149 |                           transition={{ duration: 0.8, ease: "easeIn" }}
150 |                           className="absolute inset-0 bg-primary flex items-center justify-center z-10"
151 |                         >
152 |                           <FiShoppingCart className="size-6" />
153 |                         </motion.div>
154 |                       )}
155 |                     </AnimatePresence>
156 |                     Add to Cart
157 |                   </button>
158 |                   <button 
159 |                     onClick={(e) => { e.stopPropagation(); handleBuyNow(product); }}
160 |                     className="px-4 md:px-6 rounded-xl md:rounded-2xl bg-primary text-primary-foreground font-black text-xs md:text-sm hover:scale-[1.02] transition-all flex items-center justify-center py-3 md:py-0"
161 |                   >
162 |                     <FiCreditCard className="size-4" />
163 |                   </button>
164 |                 </div>
165 |               </div>
166 |             </div>
167 |           </motion.div>
168 |         ))}
169 |       </div>
170 | 
171 |       {totalPages > 1 && (
172 |         <div className="mt-16 flex items-center justify-center gap-2">
173 |           <Button
174 |             variant="outline"
175 |             size="sm"
176 |             disabled={currentPage === 1}
177 |             onClick={() => updatePage(currentPage - 1)}
178 |             className="rounded-xl h-12 w-12 p-0"
179 |           >
180 |             <FiArrowLeft />
181 |           </Button>
182 |           {Array.from({ length: totalPages }).map((_, i) => (
183 |             <Button
184 |               key={`page-${i + 1}`}
185 |               variant={currentPage === i + 1 ? "default" : "outline"}
186 |               size="sm"
187 |               onClick={() => updatePage(i + 1)}
188 |               className={cn(
189 |                 "rounded-xl h-12 w-12 font-black",
190 |                 currentPage === i + 1 ? "bg-foreground text-background" : ""
191 |               )}
192 |             >
193 |               {i + 1}
194 |             </Button>
195 |           ))}
196 |           <Button
197 |             variant="outline"
198 |             size="sm"
199 |             disabled={currentPage === totalPages}
200 |             onClick={() => updatePage(currentPage + 1)}
201 |             className="rounded-xl h-12 w-12 p-0"
202 |           >
203 |             <FiArrowRight />
204 |           </Button>
205 |         </div>
206 |       )}
207 |     </div>
208 |   );
209 | }
210 |
```

### File: `apps/web/components/product-search-sort.tsx`

> 172 lines | 8.1 KB

```tsx
  1 | 'use client';
  2 | 
  3 | import React, { useState, useEffect } from 'react';
  4 | import { useRouter, useSearchParams } from 'next/navigation';
  5 | import { FiSearch, FiChevronDown, FiXCircle } from 'react-icons/fi';
  6 | import { Button } from '@/components/ui/button';
  7 | import { motion, AnimatePresence } from 'motion/react';
  8 | import { CATEGORIES } from '@/lib/data';
  9 | 
 10 | const SORT_OPTIONS = [
 11 |   { label: "Newest First", value: "newest" },
 12 |   { label: "Price: Low to High", value: "price_asc" },
 13 |   { label: "Price: High to Low", value: "price_desc" },
 14 |   { label: "Most Popular", value: "popularity" },
 15 | ];
 16 | 
 17 | export function ProductSearchSort() {
 18 |   const router = useRouter();
 19 |   const searchParams = useSearchParams();
 20 |   
 21 |   const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
 22 |   const [isSortOpen, setIsSortOpen] = useState(false);
 23 |   const [isCategoryMobileOpen, setIsCategoryMobileOpen] = useState(false);
 24 | 
 25 |   const selectedCategory = searchParams.get('category') || 'All';
 26 |   const sortBy = searchParams.get('sort') || 'newest';
 27 | 
 28 |   useEffect(() => {
 29 |     const timer = setTimeout(() => {
 30 |       const params = new URLSearchParams(searchParams.toString());
 31 |       if (searchQuery) params.set('q', searchQuery);
 32 |       else params.delete('q');
 33 |       params.set('page', '1');
 34 |       router.push(`/product?${params.toString()}`, { scroll: false });
 35 |     }, 300);
 36 |     return () => clearTimeout(timer);
 37 |   }, [searchQuery, router, searchParams]);
 38 | 
 39 |   const updateSort = (val: string) => {
 40 |     const params = new URLSearchParams(searchParams.toString());
 41 |     params.set('sort', val);
 42 |     router.push(`/product?${params.toString()}`, { scroll: false });
 43 |     setIsSortOpen(false);
 44 |   };
 45 | 
 46 |   const clearFilters = () => {
 47 |     setSearchQuery('');
 48 |     router.push('/product');
 49 |   };
 50 | 
 51 |   const isFiltered = searchParams.has('category') || searchParams.has('subcategory') || searchParams.has('q');
 52 | 
 53 |   return (
 54 |     <motion.div 
 55 |       initial={{ opacity: 0, y: -20 }}
 56 |       animate={{ opacity: 1, y: 0 }}
 57 |       transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
 58 |       className="flex w-full mb-12 border-b border-border/40 pb-8"
 59 |     >
 60 |       <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6 lg:gap-4 w-full">
 61 |         {/* Search */}
 62 |         <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
 63 |           <div className="relative group w-full lg:w-auto">
 64 |             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
 65 |               <FiSearch className="text-muted-foreground group-focus-within:text-foreground transition-colors" />
 66 |             </div>
 67 |             <input
 68 |               type="text"
 69 |               placeholder="Search products..."
 70 |               value={searchQuery}
 71 |               onChange={(e) => setSearchQuery(e.target.value)}
 72 |               className="w-full sm:w-80 lg:w-96 pl-10 pr-4 py-2.5 bg-background/80 backdrop-blur-xl border border-border/40 rounded-full focus:outline-none focus:border-foreground/30 focus:ring-1 focus:ring-foreground/30 transition-all text-sm text-foreground placeholder:text-muted-foreground"
 73 |             />
 74 |           </div>
 75 |           {isFiltered && (
 76 |             <Button 
 77 |               variant="ghost" 
 78 |               size="sm" 
 79 |               onClick={clearFilters}
 80 |               className="rounded-full text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground h-10 px-4 w-full sm:w-auto"
 81 |             >
 82 |               <FiXCircle className="mr-2" /> Clear All
 83 |             </Button>
 84 |           )}
 85 |         </div>
 86 |         
 87 |         {/* Mobile Category & Sort */}
 88 |         <div className="flex flex-row gap-3 w-full lg:w-auto justify-end">
 89 |           {/* Category Dropdown (Mobile/Tablet Only) */}
 90 |           <div className="relative flex-1 lg:hidden">
 91 |             <button
 92 |               onClick={() => setIsCategoryMobileOpen(!isCategoryMobileOpen)}
 93 |               className="w-full px-4 py-2.5 bg-background/80 backdrop-blur-xl border border-border/40 rounded-full flex items-center justify-center gap-2 hover:bg-primary/5 transition-colors text-sm group"
 94 |             >
 95 |               <span className="text-foreground font-medium truncate">
 96 |                 Cat: {selectedCategory}
 97 |               </span>
 98 |               <FiChevronDown className={`shrink-0 text-muted-foreground group-hover:text-foreground transition-transform duration-300 ${isCategoryMobileOpen ? 'rotate-180' : ''}`} />
 99 |             </button>
100 |             <AnimatePresence>
101 |               {isCategoryMobileOpen && (
102 |                 <motion.div
103 |                   initial={{ opacity: 0, scale: 0.95 }}
104 |                   animate={{ opacity: 1, scale: 1 }}
105 |                   exit={{ opacity: 0, scale: 0.95 }}
106 |                   className="absolute left-0 mt-2 w-56 bg-background/90 border border-border/40 rounded-2xl shadow-2xl z-20 backdrop-blur-xl p-1"
107 |                 >
108 |                   <button
109 |                     onClick={() => { router.push('/product'); setIsCategoryMobileOpen(false); }}
110 |                     className={`w-full text-left px-4 py-3 text-sm rounded-xl transition-colors ${selectedCategory === "All" ? 'bg-primary/10 text-primary font-bold' : 'text-muted-foreground hover:bg-secondary'}`}
111 |                   >
112 |                     All Products
113 |                   </button>
114 |                   {CATEGORIES.map((cat) => (
115 |                     <button
116 |                       key={`mobile-cat-${cat.name}`}
117 |                       onClick={() => { 
118 |                         const params = new URLSearchParams(searchParams.toString());
119 |                         params.set('category', cat.name);
120 |                         params.delete('subcategory');
121 |                         router.push(`/product?${params.toString()}`);
122 |                         setIsCategoryMobileOpen(false); 
123 |                       }}
124 |                       className={`w-full text-left px-4 py-3 text-sm rounded-xl transition-colors ${selectedCategory === cat.name ? 'bg-primary/10 text-primary font-bold' : 'text-muted-foreground hover:bg-secondary'}`}
125 |                     >
126 |                       {cat.name}
127 |                     </button>
128 |                   ))}
129 |                 </motion.div>
130 |               )}
131 |             </AnimatePresence>
132 |           </div>
133 | 
134 |           {/* Sort Dropdown */}
135 |           <div className="relative flex-1 md:w-56 md:flex-none">
136 |             <button
137 |               onClick={() => setIsSortOpen(!isSortOpen)}
138 |               className="w-full px-4 py-2.5 bg-background/80 backdrop-blur-xl border border-border/40 rounded-full flex items-center justify-center md:justify-between gap-2 hover:bg-primary/5 transition-colors text-sm group"
139 |             >
140 |               <span className="text-foreground md:text-muted-foreground truncate group-hover:text-foreground transition-colors font-medium">
141 |                 Sort: {SORT_OPTIONS.find(o => o.value === sortBy)?.label}
142 |               </span>
143 |               <FiChevronDown className={`shrink-0 text-muted-foreground group-hover:text-foreground transition-transform duration-300 ${isSortOpen ? 'rotate-180' : ''}`} />
144 |             </button>
145 |             
146 |             <AnimatePresence>
147 |               {isSortOpen && (
148 |                 <motion.div
149 |                   initial={{ opacity: 0, scale: 0.95 }}
150 |                   animate={{ opacity: 1, scale: 1 }}
151 |                   exit={{ opacity: 0, scale: 0.95 }}
152 |                   className="absolute right-0 mt-2 w-56 bg-background/90 border border-border/40 rounded-2xl shadow-2xl z-20 backdrop-blur-xl p-1"
153 |                 >
154 |                   {SORT_OPTIONS.map((option) => (
155 |                     <button
156 |                       key={`sort-option-${option.value}`}
157 |                       onClick={() => updateSort(option.value)}
158 |                       className={`w-full text-left px-4 py-3 text-sm rounded-xl transition-colors ${sortBy === option.value ? 'bg-primary/10 text-primary font-bold' : 'text-muted-foreground hover:bg-secondary'}`}
159 |                     >
160 |                       {option.label}
161 |                     </button>
162 |                   ))}
163 |                 </motion.div>
164 |               )}
165 |             </AnimatePresence>
166 |           </div>
167 |         </div>
168 |       </div>
169 |     </motion.div>
170 |   );
171 | }
172 |
```

### File: `apps/web/components/recently-viewed-list.tsx`

> 72 lines | 2.6 KB

```tsx
 1 | 'use client'
 2 | 
 3 | import React, { useState, useEffect } from 'react'
 4 | import Link from 'next/link'
 5 | import { FiZap } from 'react-icons/fi'
 6 | import { useStore } from '@/lib/store-context'
 7 | import { createClient } from '@/lib/supabase/client'
 8 | 
 9 | export function RecentlyViewedList() {
10 |   const { recentlyViewed } = useStore()
11 |   const [products, setProducts] = useState<any[]>([])
12 | 
13 |   useEffect(() => {
14 |     if (recentlyViewed.length === 0) {
15 |       setProducts([])
16 |       return
17 |     }
18 |     const supabase = createClient()
19 |     supabase
20 |       .from('products')
21 |       .select('*')
22 |       .in('id', recentlyViewed)
23 |       .eq('status', 'active')
24 |       .then(({ data }) => setProducts(data ?? []))
25 |   }, [recentlyViewed])
26 | 
27 |   const viewedProducts = [...products].sort(
28 |     (a, b) => recentlyViewed.indexOf(a.id) - recentlyViewed.indexOf(b.id)
29 |   )
30 | 
31 |   if (viewedProducts.length === 0) return null
32 | 
33 |   return (
34 |     <section className="mt-32 pt-20 border-t border-border/40 overflow-hidden">
35 |       <div className="flex items-center justify-between mb-12">
36 |         <div>
37 |           <h2 className="text-3xl font-black tracking-tighter uppercase mb-2">
38 |             Continue <span className="text-muted-foreground">Browsing.</span>
39 |           </h2>
40 |           <p className="text-muted-foreground font-medium">
41 |             Pick up where you left off with these recently viewed assets.
42 |           </p>
43 |         </div>
44 |       </div>
45 | 
46 |       <div className="flex gap-6 overflow-x-auto pb-10 no-scrollbar snap-x">
47 |         {viewedProducts.map((p) => (
48 |           <Link
49 |             key={`viewed-${p.id}`}
50 |             href={`/product/${p.id}`}
51 |             className="min-w-[280px] md:min-w-[320px] snap-start group p-6 border border-border/40 rounded-[2rem] bg-secondary/5 hover:bg-background transition-all hover:shadow-xl hover:border-primary/20"
52 |           >
53 |             <div className="aspect-[4/3] bg-card rounded-2xl flex items-center justify-center text-foreground/5 font-black text-3xl mb-4 group-hover:text-primary/5 transition-colors">
54 |               SR
55 |             </div>
56 |             <div className="flex justify-between items-center mb-2">
57 |               <h4 className="font-bold text-sm uppercase tracking-tight truncate group-hover:text-primary transition-colors">
58 |                 {p.title}
59 |               </h4>
60 |               <span className="font-black text-sm">${p.price}</span>
61 |             </div>
62 |             <div className="flex items-center justify-between text-[10px] font-bold text-muted-foreground uppercase opacity-40">
63 |               <span>{p.category}</span>
64 |               <FiZap className="size-3" />
65 |             </div>
66 |           </Link>
67 |         ))}
68 |       </div>
69 |     </section>
70 |   )
71 | }
72 |
```

### File: `apps/web/components/recently-viewed-tracker.tsx`

> 15 lines | 0.3 KB

```tsx
 1 | 'use client';
 2 | 
 3 | import { useEffect } from 'react';
 4 | import { useStore } from '@/lib/store-context';
 5 | 
 6 | export function RecentlyViewedTracker({ productId }: { productId: string }) {
 7 |   const { addToRecentlyViewed } = useStore();
 8 | 
 9 |   useEffect(() => {
10 |     addToRecentlyViewed(productId);
11 |   }, [productId, addToRecentlyViewed]);
12 | 
13 |   return null;
14 | }
15 |
```

### File: `apps/web/components/review-section.tsx`

> 122 lines | 5.7 KB

```tsx
  1 | 'use client';
  2 | 
  3 | import React, { useState } from 'react';
  4 | import { motion } from 'motion/react';
  5 | import { FiStar, FiLayers, FiUser } from 'react-icons/fi';
  6 | import { Button } from '@/components/ui/button';
  7 | import { useStore, Review } from '@/lib/store-context';
  8 | import { useAuth } from '@/lib/auth-provider';
  9 | import { cn } from '@/lib/utils';
 10 | import Image from 'next/image';
 11 | 
 12 | interface ReviewSectionProps {
 13 |   productId: string;
 14 | }
 15 | 
 16 | export function ReviewSection({ productId }: ReviewSectionProps) {
 17 |   const { reviews, addReview } = useStore();
 18 |   const { user, profile } = useAuth();
 19 |   const [rating, setRating] = useState(5);
 20 |   const [comment, setComment] = useState("");
 21 | 
 22 |   const productReviews = reviews.filter(r => r.productId === productId);
 23 | 
 24 |   const handleAddReview = (e: React.FormEvent) => {
 25 |     e.preventDefault();
 26 |     if (!comment.trim()) return;
 27 |     
 28 |     const newReview: Review = {
 29 |       productId: productId,
 30 |       userName: profile?.full_name || user?.email?.split('@')[0] || "Anonymous Developer",
 31 |       userAvatar: profile?.avatar_url || undefined,
 32 |       rating,
 33 |       comment,
 34 |       date: new Date().toLocaleDateString(),
 35 |     };
 36 |     addReview(newReview);
 37 |     setComment("");
 38 |   };
 39 | 
 40 |   return (
 41 |     <section className="mb-32">
 42 |       <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
 43 |         <div className="lg:col-span-5">
 44 |           <h2 className="text-4xl font-black tracking-tighter uppercase mb-6">User Reviews</h2>
 45 |           <p className="text-muted-foreground mb-10 font-medium">Join the community of developers who have leveled up their projects with this asset.</p>
 46 |           
 47 |           <div className="bg-secondary/10 border border-border/40 rounded-[2.5rem] p-8 md:p-10 mb-8">
 48 |             <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Write a Review</h3>
 49 |             <form onSubmit={handleAddReview} className="space-y-6">
 50 |               <div className="flex gap-2">
 51 |                 {[1, 2, 3, 4, 5].map((star) => (
 52 |                   <button
 53 |                     key={`rating-star-${star}`}
 54 |                     type="button"
 55 |                     onClick={() => setRating(star)}
 56 |                     className={cn("text-2xl transition-all", rating >= star ? "text-yellow-500" : "text-muted-foreground/30 hover:text-yellow-500/50")}
 57 |                   >
 58 |                     <FiStar className={cn(rating >= star && "fill-current")} />
 59 |                   </button>
 60 |                 ))}
 61 |               </div>
 62 |               <textarea
 63 |                 value={comment}
 64 |                 onChange={(e) => setComment(e.target.value)}
 65 |                 placeholder="Share your thoughts on this asset..."
 66 |                 className="w-full h-32 bg-background border border-border/40 rounded-2xl p-4 text-sm font-medium focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
 67 |               />
 68 |               <Button type="submit" className="w-full h-14 rounded-xl font-bold uppercase tracking-widest text-xs">
 69 |                 Submit Review
 70 |               </Button>
 71 |             </form>
 72 |           </div>
 73 |         </div>
 74 | 
 75 |         <div className="lg:col-span-7">
 76 |            {productReviews.length === 0 ? (
 77 |              <div className="h-full flex flex-col items-center justify-center p-20 border border-border/40 border-dashed rounded-[3rem] text-center">
 78 |                 <FiLayers className="size-10 text-muted-foreground/20 mb-4" />
 79 |                 <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">No reviews yet. Be the first!</p>
 80 |              </div>
 81 |            ) : (
 82 |              <div className="space-y-6">
 83 |                 {productReviews.map((review, idx) => (
 84 |                   <motion.div 
 85 |                     initial={{ opacity: 0, y: 10 }}
 86 |                     animate={{ opacity: 1, y: 0 }}
 87 |                     key={`review-${review.userName}-${idx}`} 
 88 |                     className="p-8 border border-border/40 rounded-[2rem] bg-secondary/5"
 89 |                   >
 90 |                     <div className="flex justify-between items-start mb-6">
 91 |                        <div className="flex items-center gap-4">
 92 |                           <div className="size-12 rounded-full overflow-hidden border border-border/40 bg-secondary/20 flex-shrink-0">
 93 |                             {review.userAvatar ? (
 94 |                               <Image src={review.userAvatar} alt={review.userName} width={48} height={48} referrerPolicy="no-referrer" />
 95 |                             ) : (
 96 |                               <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary">
 97 |                                 <FiUser className="size-6" />
 98 |                               </div>
 99 |                             )}
100 |                           </div>
101 |                           <div>
102 |                              <div className="flex gap-1 mb-1">
103 |                                {[...Array(5)].map((_, i) => (
104 |                                  <FiStar key={`review-star-${idx}-${i}`} className={cn("size-3", i < review.rating ? "text-yellow-500 fill-current" : "text-muted-foreground/20")} />
105 |                                ))}
106 |                              </div>
107 |                              <p className="font-bold text-sm tracking-tight">{review.userName}</p>
108 |                           </div>
109 |                        </div>
110 |                        <span className="text-[10px] font-bold text-muted-foreground uppercase opacity-40">{review.date}</span>
111 |                     </div>
112 |                     <p className="text-muted-foreground text-sm font-medium leading-relaxed italic">&ldquo;{review.comment}&rdquo;</p>
113 |                   </motion.div>
114 |                 ))}
115 |              </div>
116 |            )}
117 |         </div>
118 |       </div>
119 |     </section>
120 |   );
121 | }
122 |
```

### File: `apps/web/components/skeleton-card.tsx`

> 20 lines | 0.8 KB

```tsx
 1 | import React from 'react';
 2 | 
 3 | export const SkeletonCard = () => (
 4 |   <div className="border border-border/40 bg-card rounded-[2rem] overflow-hidden flex flex-col h-full animate-pulse">
 5 |     <div className="aspect-[4/3] bg-secondary/20" />
 6 |     <div className="p-8 space-y-4">
 7 |       <div className="flex justify-between">
 8 |         <div className="h-6 w-1/2 bg-secondary/20 rounded-md" />
 9 |         <div className="h-6 w-1/4 bg-secondary/20 rounded-md" />
10 |       </div>
11 |       <div className="h-4 w-full bg-secondary/10 rounded-md" />
12 |       <div className="h-4 w-2/3 bg-secondary/10 rounded-md" />
13 |       <div className="pt-4 flex gap-2">
14 |         <div className="h-12 flex-1 bg-secondary/20 rounded-2xl" />
15 |         <div className="h-12 w-12 bg-secondary/20 rounded-2xl" />
16 |       </div>
17 |     </div>
18 |   </div>
19 | );
20 |
```

### File: `apps/web/components/theme-provider.tsx`

> 12 lines | 0.3 KB

```tsx
 1 | 'use client';
 2 | 
 3 | import * as React from 'react';
 4 | import { ThemeProvider as NextThemesProvider } from 'next-themes';
 5 | 
 6 | export function ThemeProvider({
 7 |   children,
 8 |   ...props
 9 | }: React.ComponentProps<typeof NextThemesProvider>) {
10 |   return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
11 | }
12 |
```

### File: `apps/web/hooks/use-mobile.ts`

> 20 lines | 0.5 KB

```typescript
 1 | import * as React from "react"
 2 | 
 3 | const MOBILE_BREAKPOINT = 768
 4 | 
 5 | export function useIsMobile() {
 6 |   const [isMobile, setIsMobile] = React.useState<boolean>(false)
 7 | 
 8 |   React.useEffect(() => {
 9 |     const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
10 |     const onChange = () => {
11 |       setIsMobile(mql.matches)
12 |     }
13 |     mql.addEventListener("change", onChange)
14 |     requestAnimationFrame(() => setIsMobile(mql.matches))
15 |     return () => mql.removeEventListener("change", onChange)
16 |   }, [])
17 | 
18 |   return isMobile
19 | }
20 |
```

### File: `apps/web/lib/supabase/admin-guard.ts`

> 34 lines | 0.9 KB

```typescript
 1 | import { createClient } from '@/lib/supabase/server'
 2 | import { NextResponse } from 'next/server'
 3 | 
 4 | // Call at the top of any admin API route.
 5 | // Returns { userId, error } — if error is set, return it immediately.
 6 | export async function requireAdmin(): Promise<
 7 |   { userId: string; errorResponse: null } | { userId: null; errorResponse: NextResponse }
 8 | > {
 9 |   const supabase = await createClient()
10 |   const { data: { user } } = await supabase.auth.getUser()
11 | 
12 |   if (!user) {
13 |     return {
14 |       userId: null,
15 |       errorResponse: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
16 |     }
17 |   }
18 | 
19 |   const { data: profile } = await supabase
20 |     .from('profiles')
21 |     .select('role')
22 |     .eq('id', user.id)
23 |     .single()
24 | 
25 |   if (profile?.role !== 'admin') {
26 |     return {
27 |       userId: null,
28 |       errorResponse: NextResponse.json({ error: 'Forbidden' }, { status: 403 }),
29 |     }
30 |   }
31 | 
32 |   return { userId: user.id, errorResponse: null }
33 | }
34 |
```

### File: `apps/web/lib/supabase/client.ts`

> 9 lines | 0.2 KB

```typescript
1 | import { createBrowserClient } from '@supabase/ssr'
2 | 
3 | export function createClient() {
4 |   return createBrowserClient(
5 |     process.env.NEXT_PUBLIC_SUPABASE_URL!,
6 |     process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
7 |   )
8 | }
9 |
```

### File: `apps/web/lib/supabase/middleware.ts`

> 61 lines | 1.5 KB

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

### File: `apps/web/lib/supabase/server.ts`

> 37 lines | 1.2 KB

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

### File: `apps/web/lib/supabase/service.ts`

> 17 lines | 0.4 KB

```typescript
 1 | import { createClient } from '@supabase/supabase-js'
 2 | 
 3 | // Use ONLY in server-side API routes that need to bypass RLS.
 4 | // NEVER import this in client components or pages.
 5 | export function createServiceClient() {
 6 |   return createClient(
 7 |     process.env.NEXT_PUBLIC_SUPABASE_URL!,
 8 |     process.env.SUPABASE_SERVICE_ROLE_KEY!,
 9 |     {
10 |       auth: {
11 |         autoRefreshToken: false,
12 |         persistSession: false,
13 |       },
14 |     }
15 |   )
16 | }
17 |
```

### File: `apps/web/lib/auth-provider.tsx`

> 145 lines | 3.8 KB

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
 94 |       ;['cart', 'wishlist', 'recentlyViewed', 'productReviews', 'cookie-consent'].forEach(
 95 |         (key) => localStorage.removeItem(key)
 96 |       )
 97 |       setUser(null)
 98 |       setProfile(null)
 99 |       router.push('/')
100 |       router.refresh()
101 |     } catch (error) {
102 |       console.error('Error during signOut:', error)
103 |     }
104 |   }
105 | 
106 |   const updateProfile = async (updates: Partial<Profile>) => {
107 |     if (!user) throw new Error('No user logged in')
108 |     try {
109 |       const { error } = await supabase
110 |         .from('profiles')
111 |         .update(updates)
112 |         .eq('id', user.id)
113 | 
114 |       if (error) throw error
115 |       setProfile(prev => prev ? { ...prev, ...updates } : null)
116 |     } catch (error) {
117 |       console.error('Error updating profile:', error)
118 |       throw error
119 |     }
120 |   }
121 | 
122 |   return (
123 |     <AuthContext.Provider
124 |       value={{
125 |         user,
126 |         profile,
127 |         role: profile?.role ?? null,
128 |         isLoading,
129 |         signOut,
130 |         updateProfile,
131 |       }}
132 |     >
133 |       {children}
134 |     </AuthContext.Provider>
135 |   )
136 | }
137 | 
138 | export const useAuth = () => {
139 |   const context = useContext(AuthContext)
140 |   if (context === undefined) {
141 |     throw new Error('useAuth must be used within an AuthProvider')
142 |   }
143 |   return context
144 | }
145 |
```

### File: `apps/web/lib/cart-context.tsx`

> 120 lines | 3.3 KB

```tsx
  1 | 'use client'
  2 | 
  3 | import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
  4 | import type { Product } from '@/lib/data'
  5 | 
  6 | export interface CartItem {
  7 |   id: string        // UUID from Supabase
  8 |   title: string
  9 |   category: string
 10 |   price: number
 11 |   quantity: number
 12 | }
 13 | 
 14 | interface CartContextType {
 15 |   items: CartItem[]
 16 |   addItem: (product: Product, quantity?: number) => void
 17 |   removeItem: (productId: string) => void
 18 |   updateQuantity: (productId: string, delta: number) => void
 19 |   clearCart: () => void
 20 |   totalItems: number
 21 | }
 22 | 
 23 | const CartContext = createContext<CartContextType | undefined>(undefined)
 24 | 
 25 | export function CartProvider({ children }: { children: React.ReactNode }) {
 26 |   const [items, setItems] = useState<CartItem[]>([])
 27 |   const [isLoaded, setIsLoaded] = useState(false)
 28 | 
 29 |   useEffect(() => {
 30 |     let validatedItems: CartItem[] = []
 31 |     const saved = localStorage.getItem('cart')
 32 |     if (saved) {
 33 |       try {
 34 |         const parsed = JSON.parse(saved)
 35 |         // Migration: clear old number-ID carts
 36 |         if (parsed.length > 0 && typeof parsed[0].id === 'number') {
 37 |           localStorage.removeItem('cart')
 38 |           validatedItems = []
 39 |         } else {
 40 |           // Deduplicate by id
 41 |           const seen = new Set<string>()
 42 |           validatedItems = parsed.filter((item: any) => {
 43 |             if (!item.id || typeof item.id !== 'string') return false
 44 |             if (seen.has(item.id)) return false
 45 |             seen.add(item.id)
 46 |             return true
 47 |           })
 48 |         }
 49 |       } catch (e) {
 50 |         console.error('Failed to parse cart', e)
 51 |       }
 52 |     }
 53 |     requestAnimationFrame(() => {
 54 |       if (validatedItems.length > 0) setItems(validatedItems)
 55 |       setIsLoaded(true)
 56 |     })
 57 |   }, [])
 58 | 
 59 |   useEffect(() => {
 60 |     if (isLoaded) localStorage.setItem('cart', JSON.stringify(items))
 61 |   }, [items, isLoaded])
 62 | 
 63 |   const addItem = useCallback((product: Product, quantity: number = 1) => {
 64 |     setItems((prev) => {
 65 |       const existing = prev.find((item) => item.id === product.id)
 66 |       if (existing) {
 67 |         return prev.map((item) =>
 68 |           item.id === product.id
 69 |             ? { ...item, quantity: item.quantity + quantity }
 70 |             : item
 71 |         )
 72 |       }
 73 |       return [
 74 |         ...prev,
 75 |         {
 76 |           id: product.id,
 77 |           title: product.title,
 78 |           category: product.category,
 79 |           price: product.price,
 80 |           quantity,
 81 |         },
 82 |       ]
 83 |     })
 84 |   }, [])
 85 | 
 86 |   const removeItem = useCallback((productId: string) => {
 87 |     setItems((prev) => prev.filter((item) => item.id !== productId))
 88 |   }, [])
 89 | 
 90 |   const updateQuantity = useCallback((productId: string, delta: number) => {
 91 |     setItems((prev) =>
 92 |       prev.map((item) =>
 93 |         item.id === productId
 94 |           ? { ...item, quantity: Math.max(1, item.quantity + delta) }
 95 |           : item
 96 |       )
 97 |     )
 98 |   }, [])
 99 | 
100 |   const clearCart = useCallback(() => {
101 |     setItems([])
102 |   }, [])
103 | 
104 |   const totalItems = items.reduce((acc, item) => acc + item.quantity, 0)
105 | 
106 |   return (
107 |     <CartContext.Provider
108 |       value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems }}
109 |     >
110 |       {children}
111 |     </CartContext.Provider>
112 |   )
113 | }
114 | 
115 | export function useCart() {
116 |   const context = useContext(CartContext)
117 |   if (context === undefined) throw new Error('useCart must be used within a CartProvider')
118 |   return context
119 | }
120 |
```

### File: `apps/web/lib/data.ts`

> 40 lines | 0.9 KB

```typescript
 1 | export const CATEGORIES = [
 2 |   {
 3 |     name: 'Website',
 4 |     description: 'Full-stack and frontend templates for modern web apps.',
 5 |     subcategories: ['All', 'Frontend Only', 'Backend Only'],
 6 |   },
 7 |   {
 8 |     name: 'Mobile Apps',
 9 |     description: 'Cross-platform mobile kits for iOS and Android.',
10 |   },
11 |   {
12 |     name: 'Extensions',
13 |     description: 'Browser add-ons and productivity tools.',
14 |   },
15 |   {
16 |     name: 'AI Agents',
17 |     description: 'Smart automation and natural language bots.',
18 |   },
19 | ]
20 | 
21 | // Product type used throughout the app
22 | export interface Product {
23 |   id: string
24 |   title: string
25 |   description: string
26 |   price: number
27 |   category: string
28 |   subcategory?: string | null
29 |   tags: string[]
30 |   features: string[]
31 |   r2_key: string
32 |   cover_r2_key?: string | null
33 |   status: 'active' | 'inactive'
34 |   is_new: boolean
35 |   is_sale: boolean
36 |   discount: number
37 |   popularity: number
38 |   created_at: string
39 | }
40 |
```

### File: `apps/web/lib/email.ts`

> 125 lines | 4.8 KB

```typescript
  1 | import { Resend } from 'resend'
  2 | 
  3 | const resend = new Resend(process.env.RESEND_API_KEY!)
  4 | 
  5 | interface OrderItem {
  6 |   product_name: string
  7 |   price: number
  8 |   quantity: number
  9 | }
 10 | 
 11 | interface PurchaseConfirmationParams {
 12 |   to: string
 13 |   orderId: string
 14 |   items: OrderItem[]
 15 |   total: number
 16 | }
 17 | 
 18 | export async function sendPurchaseConfirmation({
 19 |   to,
 20 |   orderId,
 21 |   items,
 22 |   total,
 23 | }: PurchaseConfirmationParams): Promise<void> {
 24 |   const appUrl = process.env.NEXT_PUBLIC_APP_URL!
 25 |   const fromEmail = process.env.RESEND_FROM_EMAIL!
 26 |   const fromName = process.env.RESEND_FROM_NAME!
 27 | 
 28 |   const itemRows = items
 29 |     .map(
 30 |       (item) => `
 31 |       <tr>
 32 |         <td style="padding:8px 12px;border-bottom:1px solid #f0f0f0;">
 33 |           ${item.product_name}${item.quantity > 1 ? ` x${item.quantity}` : ''}
 34 |         </td>
 35 |         <td style="padding:8px 12px;border-bottom:1px solid #f0f0f0;text-align:right;">
 36 |           $${(item.price * item.quantity).toFixed(2)}
 37 |         </td>
 38 |       </tr>`
 39 |     )
 40 |     .join('')
 41 | 
 42 |   const html = `
 43 | <!DOCTYPE html>
 44 | <html lang="en">
 45 | <head>
 46 |   <meta charset="UTF-8" />
 47 |   <meta name="viewport" content="width=device-width, initial-scale=1.0" />
 48 |   <title>Order Confirmation</title>
 49 | </head>
 50 | <body style="margin:0;padding:0;background-color:#f9f9f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
 51 |   <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9f9f9;padding:40px 0;">
 52 |     <tr>
 53 |       <td align="center">
 54 |         <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.06);">
 55 |           <!-- Header -->
 56 |           <tr>
 57 |             <td style="background:#000000;padding:32px 40px;">
 58 |               <h1 style="margin:0;color:#ffffff;font-size:24px;font-weight:900;letter-spacing:-0.5px;">SOLO RISK</h1>
 59 |               <p style="margin:8px 0 0;color:rgba(255,255,255,0.6);font-size:13px;text-transform:uppercase;letter-spacing:2px;">Order Confirmation</p>
 60 |             </td>
 61 |           </tr>
 62 |           <!-- Body -->
 63 |           <tr>
 64 |             <td style="padding:40px;">
 65 |               <h2 style="margin:0 0 8px;font-size:22px;font-weight:800;color:#000;">Payment Successful</h2>
 66 |               <p style="margin:0 0 32px;color:#666;font-size:15px;line-height:1.6;">
 67 |                 Thank you for your purchase. Your digital assets are ready to download from your profile dashboard.
 68 |               </p>
 69 | 
 70 |               <p style="margin:0 0 8px;font-size:11px;font-weight:700;color:#999;text-transform:uppercase;letter-spacing:1.5px;">Order ID</p>
 71 |               <p style="margin:0 0 24px;font-size:13px;font-weight:600;color:#333;font-family:monospace;">${orderId}</p>
 72 | 
 73 |               <!-- Items table -->
 74 |               <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #f0f0f0;border-radius:8px;overflow:hidden;margin-bottom:24px;">
 75 |                 <thead>
 76 |                   <tr style="background:#f9f9f9;">
 77 |                     <th style="padding:10px 12px;text-align:left;font-size:11px;font-weight:700;color:#999;text-transform:uppercase;letter-spacing:1px;">Product</th>
 78 |                     <th style="padding:10px 12px;text-align:right;font-size:11px;font-weight:700;color:#999;text-transform:uppercase;letter-spacing:1px;">Price</th>
 79 |                   </tr>
 80 |                 </thead>
 81 |                 <tbody>
 82 |                   ${itemRows}
 83 |                 </tbody>
 84 |                 <tfoot>
 85 |                   <tr style="background:#f9f9f9;">
 86 |                     <td style="padding:12px;font-weight:800;font-size:14px;">Total</td>
 87 |                     <td style="padding:12px;font-weight:900;font-size:16px;text-align:right;">$${total.toFixed(2)}</td>
 88 |                   </tr>
 89 |                 </tfoot>
 90 |               </table>
 91 | 
 92 |               <a href="${appUrl}/profile"
 93 |                  style="display:inline-block;background:#000;color:#fff;text-decoration:none;padding:14px 28px;border-radius:10px;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:1px;">
 94 |                 Go to Downloads
 95 |               </a>
 96 | 
 97 |               <p style="margin:32px 0 0;font-size:13px;color:#999;line-height:1.6;">
 98 |                 If you have any issues, reply to this email or contact us at
 99 |                 <a href="mailto:solorisk.business@gmail.com" style="color:#000;">solorisk.business@gmail.com</a>
100 |               </p>
101 |             </td>
102 |           </tr>
103 |           <!-- Footer -->
104 |           <tr>
105 |             <td style="background:#f9f9f9;padding:24px 40px;text-align:center;">
106 |               <p style="margin:0;font-size:11px;color:#bbb;">
107 |                 © ${new Date().getFullYear()} Solo Risk. All rights reserved.
108 |               </p>
109 |             </td>
110 |           </tr>
111 |         </table>
112 |       </td>
113 |     </tr>
114 |   </table>
115 | </body>
116 | </html>`
117 | 
118 |   await resend.emails.send({
119 |     from: `${fromName} <${fromEmail}>`,
120 |     to,
121 |     subject: `Order Confirmed — Solo Risk #${orderId.slice(0, 8).toUpperCase()}`,
122 |     html,
123 |   })
124 | }
125 |
```

### File: `apps/web/lib/env.ts`

> 33 lines | 0.8 KB

```typescript
 1 | const REQUIRED_ENV_VARS = [
 2 |   'NEXT_PUBLIC_SUPABASE_URL',
 3 |   'NEXT_PUBLIC_SUPABASE_ANON_KEY',
 4 |   'SUPABASE_SERVICE_ROLE_KEY',
 5 |   'NEXT_PUBLIC_RAZORPAY_KEY_ID',
 6 |   'RAZORPAY_KEY_ID',
 7 |   'RAZORPAY_KEY_SECRET',
 8 |   'RAZORPAY_WEBHOOK_SECRET',
 9 |   'CLOUDFLARE_R2_ACCOUNT_ID',
10 |   'CLOUDFLARE_R2_ACCESS_KEY_ID',
11 |   'CLOUDFLARE_R2_SECRET_ACCESS_KEY',
12 |   'CLOUDFLARE_R2_BUCKET_NAME',
13 |   'RESEND_API_KEY',
14 |   'RESEND_FROM_EMAIL',
15 |   'RESEND_FROM_NAME',
16 |   'UPSTASH_REDIS_REST_URL',
17 |   'UPSTASH_REDIS_REST_TOKEN',
18 |   'CRON_SECRET',
19 |   'ADMIN_EMAILS',
20 |   'NEXT_PUBLIC_APP_URL',
21 | ] as const
22 | 
23 | if (typeof window === 'undefined') {
24 |   const missing = REQUIRED_ENV_VARS.filter((key) => !process.env[key])
25 |   if (missing.length > 0) {
26 |     throw new Error(
27 |       `[SoloRisk] Missing required environment variables:\n  ${missing.join('\n  ')}`
28 |     )
29 |   }
30 | }
31 | 
32 | export {}
33 |
```

### File: `apps/web/lib/r2.ts`

> 80 lines | 1.9 KB

```typescript
 1 | import {
 2 |   S3Client,
 3 |   PutObjectCommand,
 4 |   GetObjectCommand,
 5 |   DeleteObjectCommand,
 6 | } from '@aws-sdk/client-s3'
 7 | import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
 8 | 
 9 | const r2Client = new S3Client({
10 |   region: 'auto',
11 |   endpoint: `https://${process.env.CLOUDFLARE_R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
12 |   credentials: {
13 |     accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID!,
14 |     secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY!,
15 |   },
16 | })
17 | 
18 | const BUCKET = process.env.CLOUDFLARE_R2_BUCKET_NAME!
19 | 
20 | export const ALLOWED_TYPES = {
21 |   template: [
22 |     'application/zip',
23 |     'application/x-zip-compressed',
24 |     'application/octet-stream',
25 |   ],
26 |   cover: ['image/webp', 'image/jpeg', 'image/png'],
27 | }
28 | 
29 | export const MAX_SIZE_BYTES = {
30 |   template: 100 * 1024 * 1024, // 100 MB
31 |   cover: 5 * 1024 * 1024,       // 5 MB
32 | }
33 | 
34 | export function validateUpload(
35 |   type: 'template' | 'cover',
36 |   contentType: string,
37 |   size: number
38 | ): { valid: boolean; error?: string } {
39 |   if (!ALLOWED_TYPES[type].includes(contentType)) {
40 |     return {
41 |       valid: false,
42 |       error: `Invalid file type for ${type}. Allowed: ${ALLOWED_TYPES[type].join(', ')}`,
43 |     }
44 |   }
45 |   if (size > MAX_SIZE_BYTES[type]) {
46 |     return {
47 |       valid: false,
48 |       error: `File too large. Max ${MAX_SIZE_BYTES[type] / 1024 / 1024}MB for ${type}.`,
49 |     }
50 |   }
51 |   return { valid: true }
52 | }
53 | 
54 | export async function getUploadUrl(
55 |   key: string,
56 |   contentType: string,
57 |   expiresIn = 300
58 | ): Promise<string> {
59 |   return getSignedUrl(
60 |     r2Client,
61 |     new PutObjectCommand({ Bucket: BUCKET, Key: key, ContentType: contentType }),
62 |     { expiresIn }
63 |   )
64 | }
65 | 
66 | export async function getDownloadUrl(
67 |   key: string,
68 |   expiresIn = 60
69 | ): Promise<string> {
70 |   return getSignedUrl(
71 |     r2Client,
72 |     new GetObjectCommand({ Bucket: BUCKET, Key: key }),
73 |     { expiresIn }
74 |   )
75 | }
76 | 
77 | export async function deleteObject(key: string): Promise<void> {
78 |   await r2Client.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key }))
79 | }
80 |
```

### File: `apps/web/lib/rate-limit.ts`

> 29 lines | 0.7 KB

```typescript
 1 | import { Ratelimit } from '@upstash/ratelimit'
 2 | import { Redis } from '@upstash/redis'
 3 | 
 4 | const redis = new Redis({
 5 |   url: process.env.UPSTASH_REDIS_REST_URL!,
 6 |   token: process.env.UPSTASH_REDIS_REST_TOKEN!,
 7 | })
 8 | 
 9 | // 10 downloads per user per hour
10 | export const downloadLimiter = new Ratelimit({
11 |   redis,
12 |   limiter: Ratelimit.slidingWindow(10, '1 h'),
13 |   prefix: 'rl:download',
14 | })
15 | 
16 | // 5 order creation attempts per user per 10 minutes
17 | export const orderLimiter = new Ratelimit({
18 |   redis,
19 |   limiter: Ratelimit.slidingWindow(5, '10 m'),
20 |   prefix: 'rl:order',
21 | })
22 | 
23 | // 20 file uploads per admin per hour
24 | export const uploadLimiter = new Ratelimit({
25 |   redis,
26 |   limiter: Ratelimit.slidingWindow(20, '1 h'),
27 |   prefix: 'rl:upload',
28 | })
29 |
```

### File: `apps/web/lib/store-context.tsx`

> 88 lines | 2.3 KB

```tsx
 1 | 'use client'
 2 | 
 3 | import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
 4 | 
 5 | export interface Review {
 6 |   productId: string
 7 |   userName: string
 8 |   userAvatar?: string
 9 |   rating: number
10 |   comment: string
11 |   date: string
12 | }
13 | 
14 | interface StoreContextType {
15 |   recentlyViewed: string[]
16 |   addToRecentlyViewed: (productId: string) => void
17 |   reviews: Review[]
18 |   addReview: (review: Review) => void
19 | }
20 | 
21 | const StoreContext = createContext<StoreContextType | undefined>(undefined)
22 | 
23 | export function StoreProvider({ children }: { children: React.ReactNode }) {
24 |   const [recentlyViewed, setRecentlyViewed] = useState<string[]>([])
25 |   const [reviews, setReviews] = useState<Review[]>([])
26 | 
27 |   useEffect(() => {
28 |     const savedViewed = localStorage.getItem('recentlyViewed')
29 |     const savedReviews = localStorage.getItem('productReviews')
30 | 
31 |     if (savedViewed) {
32 |       try {
33 |         const parsed = JSON.parse(savedViewed)
34 |         // Migration: clear old number-ID recently viewed
35 |         if (parsed.length > 0 && typeof parsed[0] === 'number') {
36 |           localStorage.removeItem('recentlyViewed')
37 |         } else {
38 |           requestAnimationFrame(() => setRecentlyViewed(parsed))
39 |         }
40 |       } catch (e) {
41 |         console.error(e)
42 |       }
43 |     }
44 |     if (savedReviews) {
45 |       try {
46 |         const parsed = JSON.parse(savedReviews)
47 |         requestAnimationFrame(() => setReviews(parsed))
48 |       } catch (e) {
49 |         console.error(e)
50 |       }
51 |     }
52 |   }, [])
53 | 
54 |   useEffect(() => {
55 |     localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed))
56 |   }, [recentlyViewed])
57 | 
58 |   useEffect(() => {
59 |     localStorage.setItem('productReviews', JSON.stringify(reviews))
60 |   }, [reviews])
61 | 
62 |   const addToRecentlyViewed = useCallback((productId: string) => {
63 |     setRecentlyViewed((prev) => {
64 |       const filtered = prev.filter((id) => id !== productId)
65 |       return [productId, ...filtered].slice(0, 5)
66 |     })
67 |   }, [])
68 | 
69 |   const addReview = useCallback((review: Review) => {
70 |     setReviews((prev) => [review, ...prev])
71 |   }, [])
72 | 
73 |   return (
74 |     <StoreContext.Provider
75 |       value={{ recentlyViewed, addToRecentlyViewed, reviews, addReview }}
76 |     >
77 |       {children}
78 |     </StoreContext.Provider>
79 |   )
80 | }
81 | 
82 | export function useStore() {
83 |   const context = useContext(StoreContext)
84 |   if (context === undefined)
85 |     throw new Error('useStore must be used within a StoreProvider')
86 |   return context
87 | }
88 |
```

### File: `apps/web/lib/utils.ts`

> 22 lines | 0.5 KB

```typescript
 1 | import { clsx, type ClassValue } from "clsx"
 2 | import { twMerge } from "tailwind-merge"
 3 | 
 4 | export function cn(...inputs: ClassValue[]) {
 5 |   return twMerge(clsx(inputs))
 6 | }
 7 | 
 8 | export function formatDate(date: string | Date) {
 9 |   return new Date(date).toLocaleDateString("en-US", {
10 |     month: "short",
11 |     day: "numeric",
12 |     year: "numeric",
13 |   });
14 | }
15 | 
16 | export function formatCurrency(amount: number) {
17 |   return new Intl.NumberFormat("en-US", {
18 |     style: "currency",
19 |     currency: "USD",
20 |   }).format(amount);
21 | }
22 |
```

### File: `apps/web/lib/wishlist-context.tsx`

> 67 lines | 1.9 KB

```tsx
 1 | 'use client'
 2 | 
 3 | import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
 4 | 
 5 | interface WishlistContextType {
 6 |   wishlist: string[]
 7 |   toggleWishlist: (productId: string) => void
 8 |   isInWishlist: (productId: string) => boolean
 9 | }
10 | 
11 | const WishlistContext = createContext<WishlistContextType | undefined>(undefined)
12 | 
13 | export function WishlistProvider({ children }: { children: React.ReactNode }) {
14 |   const [wishlist, setWishlist] = useState<string[]>([])
15 | 
16 |   useEffect(() => {
17 |     const saved = localStorage.getItem('wishlist')
18 |     if (saved) {
19 |       try {
20 |         const parsed = JSON.parse(saved)
21 |         // Migration: clear old number-ID wishlists
22 |         if (parsed.length > 0 && typeof parsed[0] === 'number') {
23 |           localStorage.removeItem('wishlist')
24 |           setWishlist([])
25 |           return
26 |         }
27 |         const uniqueIds = Array.from(new Set(parsed)).filter(
28 |           (id): id is string => typeof id === 'string'
29 |         )
30 |         requestAnimationFrame(() => setWishlist(uniqueIds))
31 |       } catch (e) {
32 |         console.error('Failed to parse wishlist', e)
33 |       }
34 |     }
35 |   }, [])
36 | 
37 |   useEffect(() => {
38 |     localStorage.setItem('wishlist', JSON.stringify(wishlist))
39 |   }, [wishlist])
40 | 
41 |   const toggleWishlist = useCallback((productId: string) => {
42 |     setWishlist((prev) =>
43 |       prev.includes(productId)
44 |         ? prev.filter((id) => id !== productId)
45 |         : [...prev, productId]
46 |     )
47 |   }, [])
48 | 
49 |   const isInWishlist = useCallback(
50 |     (productId: string) => wishlist.includes(productId),
51 |     [wishlist]
52 |   )
53 | 
54 |   return (
55 |     <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
56 |       {children}
57 |     </WishlistContext.Provider>
58 |   )
59 | }
60 | 
61 | export function useWishlist() {
62 |   const context = useContext(WishlistContext)
63 |   if (context === undefined)
64 |     throw new Error('useWishlist must be used within a WishlistProvider')
65 |   return context
66 | }
67 |
```

### File: `apps/web/types/global.d.ts`

> 31 lines | 0.6 KB

```typescript
 1 | declare module '*.css'
 2 | 
 3 | interface RazorpayOptions {
 4 |   key: string
 5 |   amount: number
 6 |   currency: string
 7 |   name: string
 8 |   description?: string
 9 |   order_id: string
10 |   handler: (response: {
11 |     razorpay_order_id: string
12 |     razorpay_payment_id: string
13 |     razorpay_signature: string
14 |   }) => void
15 |   prefill?: {
16 |     name?: string
17 |     email?: string
18 |   }
19 |   theme?: { color?: string }
20 |   modal?: { ondismiss?: () => void }
21 | }
22 | 
23 | interface RazorpayInstance {
24 |   open(): void
25 |   on(event: string, callback: () => void): void
26 | }
27 | 
28 | interface Window {
29 |   Razorpay: new (options: RazorpayOptions) => RazorpayInstance
30 | }
31 |
```

### File: `apps/web/.eslintrc.json`

> 4 lines | 0.0 KB

```json
1 | {
2 |   "extends": ["next/core-web-vitals"]
3 | }
4 |
```

### File: `apps/web/middleware.ts`

> 57 lines | 1.8 KB

```typescript
 1 | import { type NextRequest, NextResponse } from 'next/server'
 2 | import { updateSession } from '@/lib/supabase/middleware'
 3 | 
 4 | 
 5 | export async function middleware(request: NextRequest) {
 6 |   try {
 7 |     // Update session and get user
 8 |     const { response, user } = await updateSession(request)
 9 | 
10 |     const isAdminRoute = request.nextUrl.pathname.startsWith('/admin')
11 | 
12 |     if (isAdminRoute && !user) {
13 |       const url = request.nextUrl.clone()
14 |       url.pathname = '/login'
15 |       url.searchParams.set('next', request.nextUrl.pathname)
16 |       return NextResponse.redirect(url)
17 |     }
18 | 
19 |     const protectedRoutes = ['/profile', '/wishlist', '/cart']
20 |     const isProtectedRoute = protectedRoutes.some(route => request.nextUrl.pathname.startsWith(route))
21 | 
22 |     const authRoutes = ['/login', '/signup']
23 |     const isAuthRoute = authRoutes.some(route => request.nextUrl.pathname.startsWith(route))
24 | 
25 |     if (isProtectedRoute && !user) {
26 |       const url = request.nextUrl.clone()
27 |       url.pathname = '/login'
28 |       url.searchParams.set('next', request.nextUrl.pathname)
29 |       return NextResponse.redirect(url)
30 |     }
31 | 
32 |     if (isAuthRoute && user) {
33 |       const url = request.nextUrl.clone()
34 |       url.pathname = '/profile'
35 |       return NextResponse.redirect(url)
36 |     }
37 | 
38 |     return response
39 |   } catch (error) {
40 |     console.error('Middleware execution failed:', error)
41 |     return NextResponse.next()
42 |   }
43 | }
44 | 
45 | export const config = {
46 |   matcher: [
47 |     /*
48 |      * Match all request paths except for the ones starting with:
49 |      * - _next/static (static files)
50 |      * - _next/image (image optimization files)
51 |      * - favicon.ico (favicon file)
52 |      * Feel free to modify this pattern to include more paths.
53 |      */
54 |     '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
55 |   ],
56 | }
57 |
```

### File: `apps/web/next-env.d.ts`

> 7 lines | 0.3 KB

```typescript
1 | /// <reference types="next" />
2 | /// <reference types="next/image-types/global" />
3 | /// <reference path="./.next/types/routes.d.ts" />
4 | 
5 | // NOTE: This file should not be edited
6 | // see https://nextjs.org/docs/app/api-reference/config/typescript for more information.
7 |
```

### File: `apps/web/next.config.ts`

> 46 lines | 1.3 KB

```typescript
 1 | import type { NextConfig } from 'next'
 2 | 
 3 | const nextConfig: NextConfig = {
 4 |   reactStrictMode: true,
 5 |   typescript: { ignoreBuildErrors: false },
 6 |   eslint: { ignoreDuringBuilds: true },
 7 |   images: {
 8 |     remotePatterns: [
 9 |       { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
10 |       { protocol: 'https', hostname: 'api.dicebear.com' },
11 |       { protocol: 'https', hostname: 'cvvwgxioeubakkilbkhp.supabase.co' },
12 |     ],
13 |   },
14 |   output: process.platform === 'win32' ? undefined : 'standalone',
15 |   transpilePackages: ['motion'],
16 |   turbopack: {},
17 |   async headers() {
18 |     return [
19 |       {
20 |         source: '/(.*)',
21 |         headers: [
22 |           { key: 'X-Frame-Options', value: 'DENY' },
23 |           { key: 'X-Content-Type-Options', value: 'nosniff' },
24 |           { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
25 |           {
26 |             key: 'Strict-Transport-Security',
27 |             value: 'max-age=63072000; includeSubDomains; preload',
28 |           },
29 |           {
30 |             key: 'Permissions-Policy',
31 |             value: 'camera=(), microphone=(), geolocation=()',
32 |           },
33 |         ],
34 |       },
35 |     ]
36 |   },
37 |   webpack: (config, { dev }) => {
38 |     if (dev && process.env.DISABLE_HMR === 'true') {
39 |       config.watchOptions = { ignored: /.*/ }
40 |     }
41 |     return config
42 |   },
43 | }
44 | 
45 | export default nextConfig
46 |
```

### File: `apps/web/package.json`

> 60 lines | 1.6 KB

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
13 |     "@aws-sdk/client-s3": "^3.1063.0",
14 |     "@aws-sdk/s3-request-presigner": "^3.1063.0",
15 |     "@base-ui/react": "^1.4.1",
16 |     "@google/genai": "^1.52.0",
17 |     "@hookform/resolvers": "^5.2.2",
18 |     "@radix-ui/react-slot": "^1.2.4",
19 |     "@supabase/ssr": "^0.10.3",
20 |     "@supabase/supabase-js": "^2.105.4",
21 |     "@upstash/ratelimit": "^2.0.8",
22 |     "@upstash/redis": "^1.38.0",
23 |     "autoprefixer": "^10.4.21",
24 |     "class-variance-authority": "^0.7.1",
25 |     "clsx": "^2.1.1",
26 |     "framer-motion": "^12.38.0",
27 |     "lucide-react": "^1.14.0",
28 |     "motion": "^12.23.24",
29 |     "next": "^15.3.3",
30 |     "next-themes": "^0.4.6",
31 |     "postcss": "^8.5.14",
32 |     "razorpay": "^2.9.6",
33 |     "react": "^19.2.1",
34 |     "react-dom": "^19.2.1",
35 |     "react-hook-form": "^7.75.0",
36 |     "react-icons": "^5.6.0",
37 |     "resend": "^6.12.4",
38 |     "tailwind-merge": "^3.3.1",
39 |     "zod": "^4.4.3"
40 |   },
41 |   "devDependencies": {
42 |     "@tailwindcss/postcss": "4.2.4",
43 |     "@tailwindcss/typography": "^0.5.19",
44 |     "@types/node": "^25.6.0",
45 |     "@types/react": "^19",
46 |     "@types/react-dom": "^19",
47 |     "eslint": "^9.39.4",
48 |     "eslint-config-next": "15.3.3",
49 |     "firebase-tools": "^15.17.0",
50 |     "tailwindcss": "4.2.4",
51 |     "tw-animate-css": "^1.4.0",
52 |     "typescript": "6.0.3"
53 |   },
54 |   "overrides": {
55 |     "postcss": "^8.5.14",
56 |     "uuid": "^14.0.0",
57 |     "glob": "^13.0.0"
58 |   }
59 | }
60 |
```

### File: `apps/web/tsconfig.json`

> 26 lines | 0.4 KB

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

### File: `packages/config-eslint/package.json`

> 13 lines | 0.3 KB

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

### File: `packages/config-tailwind/package.json`

> 11 lines | 0.2 KB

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

### File: `packages/config-typescript/base.json`

> 19 lines | 0.4 KB

```json
 1 | {
 2 |   "$schema": "https://json.schemastore.org/tsconfig",
 3 |   "compilerOptions": {
 4 |     "target": "ES2017",
 5 |     "lib": ["dom", "dom.iterable", "esnext"],
 6 |     "allowJs": true,
 7 |     "skipLibCheck": true,
 8 |     "strict": true,
 9 |     "noEmit": true,
10 |     "esModuleInterop": true,
11 |     "module": "esnext",
12 |     "moduleResolution": "bundler",
13 |     "resolveJsonModule": true,
14 |     "isolatedModules": true,
15 |     "jsx": "react-jsx",
16 |     "incremental": true
17 |   }
18 | }
19 |
```

### File: `packages/config-typescript/nextjs.json`

> 8 lines | 0.1 KB

```json
1 | {
2 |   "$schema": "https://json.schemastore.org/tsconfig",
3 |   "extends": "./base.json",
4 |   "compilerOptions": {
5 |     "plugins": [{ "name": "next" }]
6 |   }
7 | }
8 |
```

### File: `packages/config-typescript/package.json`

> 10 lines | 0.2 KB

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

### File: `packages/ui/src/button.tsx`

> 59 lines | 3.2 KB

```tsx
 1 | import { Button as ButtonPrimitive } from "@base-ui/react/button"
 2 | import { cva, type VariantProps } from "class-variance-authority"
 3 | 
 4 | import { cn } from "@solorisk/utils"
 5 | 
 6 | const buttonVariants = cva(
 7 |   "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
 8 |   {
 9 |     variants: {
10 |       variant: {
11 |         default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
12 |         outline:
13 |           "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
14 |         secondary:
15 |           "bg-secondary text-secondary-foreground hover:bg-secondary/80 aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
16 |         ghost:
17 |           "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
18 |         destructive:
19 |           "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
20 |         link: "text-primary underline-offset-4 hover:underline",
21 |       },
22 |       size: {
23 |         default:
24 |           "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
25 |         xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
26 |         sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
27 |         lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
28 |         icon: "size-8",
29 |         "icon-xs":
30 |           "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
31 |         "icon-sm":
32 |           "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
33 |         "icon-lg": "size-9",
34 |       },
35 |     },
36 |     defaultVariants: {
37 |       variant: "default",
38 |       size: "default",
39 |     },
40 |   }
41 | )
42 | 
43 | function Button({
44 |   className,
45 |   variant = "default",
46 |   size = "default",
47 |   ...props
48 | }: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
49 |   return (
50 |     <ButtonPrimitive
51 |       data-slot="button"
52 |       className={cn(buttonVariants({ variant, size, className }))}
53 |       {...props}
54 |     />
55 |   )
56 | }
57 | 
58 | export { Button, buttonVariants }
59 |
```

### File: `packages/ui/src/index.ts`

> 5 lines | 0.1 KB

```typescript
1 | // Re-export all UI components for shared use
2 | // Add imports here as components are extracted from apps/web
3 | 
4 | export * from "./button";
5 |
```

### File: `packages/ui/package.json`

> 30 lines | 0.6 KB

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

### File: `packages/ui/tsconfig.json`

> 24 lines | 0.5 KB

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

### File: `packages/utils/src/index.ts`

> 35 lines | 0.8 KB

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

### File: `packages/utils/package.json`

> 19 lines | 0.3 KB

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

### File: `packages/utils/tsconfig.json`

> 20 lines | 0.5 KB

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

### File: `.gitignore`

> 51 lines | 0.6 KB

```text
 1 | # Dependencies - all nested node_modules
 2 | node_modules
 3 | **/node_modules
 4 | .pnp
 5 | .pnp.js
 6 | 
 7 | # Testing
 8 | coverage
 9 | 
10 | # Next.js
11 | .next/
12 | **/next-env.d.ts
13 | out/
14 | 
15 | # Turbo
16 | .turbo
17 | **/.turbo
18 | 
19 | # Production builds
20 | build
21 | dist
22 | 
23 | # Misc
24 | .DS_Store
25 | *.pem
26 | 
27 | # Debug logs
28 | npm-debug.log*
29 | yarn-debug.log*
30 | yarn-error.log*
31 | pnpm-debug.log*
32 | 
33 | # Local env files
34 | .env*.local
35 | .env.local
36 | .env.development.local
37 | .env.test.local
38 | .env.production.local
39 | 
40 | # Vercel
41 | .vercel
42 | 
43 | # TypeScript build info
44 | *.tsbuildinfo
45 | 
46 | # pnpm lock (keep pnpm-lock.yaml if using pnpm, remove if not)
47 | # pnpm-lock.yaml
48 | 
49 | # Dotenv files (keep .env.example, exclude .env)
50 | .env
51 |
```

### File: `metadata.json`

> 7 lines | 0.2 KB

```json
1 | {
2 |   "name": "SoloRisk Digital",
3 |   "description": "Premium digital assets and custom software engineering solutions for high-risk ideas.",
4 |   "requestFramePermissions": [],
5 |   "majorCapabilities": []
6 | }
7 |
```

### File: `next-env.d.ts`

> 7 lines | 0.3 KB

```typescript
1 | /// <reference types="next" />
2 | /// <reference types="next/image-types/global" />
3 | import "./.next/dev/types/routes.d.ts";
4 | 
5 | // NOTE: This file should not be edited
6 | // see https://nextjs.org/docs/app/api-reference/config/typescript for more information.
7 |
```

### File: `package.json`

> 26 lines | 0.6 KB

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

### File: `pnpm-workspace.yaml`

> 4 lines | 0.0 KB

```yaml
1 | packages:
2 |   - "apps/*"
3 |   - "packages/*"
4 |
```

### File: `skills-lock.json`

> 54 lines | 2.0 KB

```json
 1 | {
 2 |   "version": 1,
 3 |   "skills": {
 4 |     "accessibility": {
 5 |       "source": "addyosmani/web-quality-skills",
 6 |       "sourceType": "github",
 7 |       "skillPath": "skills/accessibility/SKILL.md",
 8 |       "computedHash": "ebfa09617a2ac4fd64afd73267726b787145a8d14294df3f8802b462c91594ab"
 9 |     },
10 |     "best-practices": {
11 |       "source": "addyosmani/web-quality-skills",
12 |       "sourceType": "github",
13 |       "skillPath": "skills/best-practices/SKILL.md",
14 |       "computedHash": "f84707a5ba30771f4c3e672846457e4b0ed4dff5fd268bf0fe6cd17583637671"
15 |     },
16 |     "core-web-vitals": {
17 |       "source": "addyosmani/web-quality-skills",
18 |       "sourceType": "github",
19 |       "skillPath": "skills/core-web-vitals/SKILL.md",
20 |       "computedHash": "4684e264c8e3dd529aefe97c3102814e3b63a9ea21a163d0f835ed506773e3f8"
21 |     },
22 |     "performance": {
23 |       "source": "addyosmani/web-quality-skills",
24 |       "sourceType": "github",
25 |       "skillPath": "skills/performance/SKILL.md",
26 |       "computedHash": "646931a3af896ae12a3cad3d762668cb6487fe3ab179daf8fdc974fb79acfe49"
27 |     },
28 |     "seo": {
29 |       "source": "addyosmani/web-quality-skills",
30 |       "sourceType": "github",
31 |       "skillPath": "skills/seo/SKILL.md",
32 |       "computedHash": "3d72168e266b759454b3e16028e7306ec716f21de6878cac7e98a0a3834ab5db"
33 |     },
34 |     "supabase": {
35 |       "source": "supabase/agent-skills",
36 |       "sourceType": "github",
37 |       "skillPath": "skills/supabase/SKILL.md",
38 |       "computedHash": "5e179217b674b2c9617e54b09578b1119a315c784c22a9f22d940926de082d87"
39 |     },
40 |     "supabase-postgres-best-practices": {
41 |       "source": "supabase/agent-skills",
42 |       "sourceType": "github",
43 |       "skillPath": "skills/supabase-postgres-best-practices/SKILL.md",
44 |       "computedHash": "8e41c7417894e6f394614ee7ca3ee5322b1e58d890255d441f42dea98732597f"
45 |     },
46 |     "web-quality-audit": {
47 |       "source": "addyosmani/web-quality-skills",
48 |       "sourceType": "github",
49 |       "skillPath": "skills/web-quality-audit/SKILL.md",
50 |       "computedHash": "10db799d6bff4fc98a4067aa04fdee2e9f34eaca1c42fd4207a89aafe644a6f0"
51 |     }
52 |   }
53 | }
54 |
```

### File: `supabase_schema.sql`

> 81 lines | 3.1 KB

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

### File: `tsconfig.json`

> 5 lines | 0.1 KB

```json
1 | {
2 |   "extends": "./packages/config-typescript/base.json",
3 |   "exclude": ["apps", "packages", "node_modules"]
4 | }
5 |
```

### File: `turbo.json`

> 25 lines | 0.5 KB

```json
 1 | {
 2 |   "$schema": "https://turbo.build/schema.json",
 3 |   "ui": "tui",
 4 |   "tasks": {
 5 |     "build": {
 6 |       "dependsOn": ["^build"],
 7 |       "inputs": ["$TURBO_DEFAULT$", ".env*"],
 8 |       "outputs": [".next/**", "!.next/cache/**", "dist/**"]
 9 |     },
10 |     "dev": {
11 |       "cache": false,
12 |       "persistent": true
13 |     },
14 |     "lint": {
15 |       "dependsOn": ["^lint"]
16 |     },
17 |     "clean": {
18 |       "cache": false
19 |     },
20 |     "typecheck": {
21 |       "dependsOn": ["^typecheck"]
22 |     }
23 |   }
24 | }
25 |
```

### File: `vercel.json`

> 9 lines | 0.1 KB

```json
1 | {
2 |   "crons": [
3 |     {
4 |       "path": "/api/cron/cleanup-orders",
5 |       "schedule": "*/30 * * * *"
6 |     }
7 |   ]
8 | }
9 |
```

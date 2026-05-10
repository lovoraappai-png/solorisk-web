# Full Project Context

> Generated: 2026-05-10T06:42:28.797Z
> Mode: Full Project
> Files: 96
> Total Lines: 7,062
> Total Size: 281.8 KB
> Directories: 41

---

## 📁 Folder Structure

```
solorisk/
├── apps/
│   ├── admin/
│   │   ├── app/
│   │   │   ├── (dashboard)/
│   │   │   │   ├── analytics/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── orders/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── products/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── settings/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── users/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── layout.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── globals.css
│   │   │   └── layout.tsx
│   │   ├── components/
│   │   │   ├── sidebar.tsx
│   │   │   ├── theme-provider.tsx
│   │   │   └── theme-toggle.tsx
│   │   ├── lib/
│   │   │   └── utils.ts
│   │   ├── next-env.d.ts
│   │   ├── next.config.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── web/
│       ├── app/
│       │   ├── about/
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
│       │   │   └── page.tsx
│       │   ├── solution/
│       │   │   └── page.tsx
│       │   ├── wishlist/
│       │   │   └── page.tsx
│       │   ├── globals.css
│       │   ├── layout.tsx
│       │   └── page.tsx
│       ├── components/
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
│       │   ├── user-context.tsx
│       │   ├── utils.ts
│       │   └── wishlist-context.tsx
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

## 📦 Project Info

- **Name:** solorisk-monorepo
- **Version:** 0.1.0
- **Dev Dependencies:** turbo
- **Scripts:**
  - `dev`: `turbo run dev`
  - `build`: `turbo run build`
  - `lint`: `turbo run lint`
  - `clean`: `turbo run clean`
  - `dev:web`: `turbo run dev --filter=web`
  - `dev:admin`: `turbo run dev --filter=admin`
  - `build:web`: `turbo run build --filter=web`
  - `build:admin`: `turbo run build --filter=admin`

---

## 📄 Source Files

### File: `apps/admin/app/(dashboard)/analytics/page.tsx`

> 78 lines | 3.5 KB

```tsx
 1 | "use client";
 2 | 
 3 | import React from "react";
 4 | import { motion } from "framer-motion";
 5 | import { BarChart3 } from "lucide-react";
 6 | 
 7 | export default function AnalyticsPage() {
 8 |   return (
 9 |     <div className="p-6 md:p-8 max-w-7xl mx-auto">
10 |       {/* Header */}
11 |       <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
12 |         <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.3em] mb-2">
13 |           <BarChart3 className="size-4" />
14 |           <span>Insights</span>
15 |         </div>
16 |         <h1 className="text-3xl font-black tracking-tighter uppercase">Analytics</h1>
17 |         <p className="text-muted-foreground font-medium text-sm mt-1">Revenue and order trends will appear here once data is available.</p>
18 |       </motion.div>
19 | 
20 |       {/* Summary Cards */}
21 |       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
22 |         {[
23 |           { label: "Total Revenue", value: "$0.00" },
24 |           { label: "Total Orders", value: "0" },
25 |           { label: "Avg. Order Value", value: "$0.00" },
26 |         ].map((stat, idx) => (
27 |           <motion.div
28 |             key={stat.label}
29 |             initial={{ opacity: 0, y: 20 }}
30 |             animate={{ opacity: 1, y: 0 }}
31 |             transition={{ delay: idx * 0.07 }}
32 |             className="bg-card border border-border/60 rounded-2xl p-5"
33 |           >
34 |             <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">{stat.label}</p>
35 |             <span className="text-2xl font-black tracking-tight">{stat.value}</span>
36 |           </motion.div>
37 |         ))}
38 |       </div>
39 | 
40 |       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
41 |         {/* Chart Empty State */}
42 |         <motion.div
43 |           initial={{ opacity: 0, y: 20 }}
44 |           animate={{ opacity: 1, y: 0 }}
45 |           transition={{ delay: 0.2 }}
46 |           className="lg:col-span-2 bg-card border border-border/60 rounded-2xl p-6 flex flex-col"
47 |         >
48 |           <h2 className="text-sm font-black uppercase tracking-widest mb-6">Monthly Revenue</h2>
49 |           <div className="flex-1 flex flex-col items-center justify-center py-16 text-center">
50 |             <div className="size-14 rounded-2xl bg-secondary/40 flex items-center justify-center mb-4">
51 |               <BarChart3 className="size-6 text-muted-foreground" />
52 |             </div>
53 |             <p className="text-sm font-bold text-muted-foreground">No data yet</p>
54 |             <p className="text-xs text-muted-foreground/60 mt-1">Revenue chart will populate after your first order.</p>
55 |           </div>
56 |         </motion.div>
57 | 
58 |         {/* Top Products Empty State */}
59 |         <motion.div
60 |           initial={{ opacity: 0, y: 20 }}
61 |           animate={{ opacity: 1, y: 0 }}
62 |           transition={{ delay: 0.3 }}
63 |           className="bg-card border border-border/60 rounded-2xl p-6 flex flex-col"
64 |         >
65 |           <h2 className="text-sm font-black uppercase tracking-widest mb-6">Top Products</h2>
66 |           <div className="flex-1 flex flex-col items-center justify-center py-10 text-center">
67 |             <div className="size-14 rounded-2xl bg-secondary/40 flex items-center justify-center mb-4">
68 |               <BarChart3 className="size-6 text-muted-foreground" />
69 |             </div>
70 |             <p className="text-sm font-bold text-muted-foreground">No data yet</p>
71 |             <p className="text-xs text-muted-foreground/60 mt-1">Top products will appear once orders are placed.</p>
72 |           </div>
73 |         </motion.div>
74 |       </div>
75 |     </div>
76 |   );
77 | }
78 |
```

### File: `apps/admin/app/(dashboard)/orders/page.tsx`

> 88 lines | 3.7 KB

```tsx
 1 | "use client";
 2 | 
 3 | import React, { useState } from "react";
 4 | import { motion } from "framer-motion";
 5 | import { ShoppingCart, Search } from "lucide-react";
 6 | 
 7 | const ALL_STATUSES = ["All", "Completed", "Processing", "Refunded"];
 8 | 
 9 | export default function OrdersPage() {
10 |   const [search, setSearch] = useState("");
11 |   const [statusFilter, setStatusFilter] = useState("All");
12 | 
13 |   return (
14 |     <div className="p-6 md:p-8 max-w-7xl mx-auto">
15 |       <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
16 |         <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.3em] mb-2">
17 |           <ShoppingCart className="size-4" />
18 |           <span>Management</span>
19 |         </div>
20 |         <h1 className="text-3xl font-black tracking-tighter uppercase">Orders</h1>
21 |         <p className="text-muted-foreground font-medium text-sm mt-1">0 total orders</p>
22 |       </motion.div>
23 | 
24 |       {/* Filters */}
25 |       <div className="flex flex-col sm:flex-row gap-3 mb-6">
26 |         <div className="relative flex-1">
27 |           <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
28 |           <input
29 |             value={search}
30 |             onChange={(e) => setSearch(e.target.value)}
31 |             placeholder="Search by order ID or customer..."
32 |             className="w-full pl-11 pr-4 py-3 bg-card border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
33 |           />
34 |         </div>
35 |         <div className="flex gap-2 flex-wrap">
36 |           {ALL_STATUSES.map((s) => (
37 |             <button
38 |               key={s}
39 |               onClick={() => setStatusFilter(s)}
40 |               className={`px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wide transition-all ${
41 |                 statusFilter === s
42 |                   ? "bg-primary text-primary-foreground"
43 |                   : "bg-card border border-border/60 text-muted-foreground hover:text-foreground"
44 |               }`}
45 |             >
46 |               {s}
47 |             </button>
48 |           ))}
49 |         </div>
50 |       </div>
51 | 
52 |       <motion.div
53 |         initial={{ opacity: 0, y: 20 }}
54 |         animate={{ opacity: 1, y: 0 }}
55 |         transition={{ delay: 0.1 }}
56 |         className="bg-card border border-border/60 rounded-2xl overflow-hidden"
57 |       >
58 |         <div className="overflow-x-auto">
59 |           <table className="w-full text-sm">
60 |             <thead>
61 |               <tr className="border-b border-border/40 bg-secondary/20">
62 |                 {["Order", "Customer", "Product", "Amount", "Status", "Date"].map((h) => (
63 |                   <th key={h} className="text-left px-6 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
64 |                     {h}
65 |                   </th>
66 |                 ))}
67 |               </tr>
68 |             </thead>
69 |             <tbody>
70 |               <tr>
71 |                 <td colSpan={6}>
72 |                   <div className="flex flex-col items-center justify-center py-20 text-center px-6">
73 |                     <div className="size-14 rounded-2xl bg-secondary/40 flex items-center justify-center mb-4">
74 |                       <ShoppingCart className="size-6 text-muted-foreground" />
75 |                     </div>
76 |                     <p className="text-sm font-bold text-muted-foreground">No orders yet</p>
77 |                     <p className="text-xs text-muted-foreground/60 mt-1">Orders will appear here once customers start purchasing.</p>
78 |                   </div>
79 |                 </td>
80 |               </tr>
81 |             </tbody>
82 |           </table>
83 |         </div>
84 |       </motion.div>
85 |     </div>
86 |   );
87 | }
88 |
```

### File: `apps/admin/app/(dashboard)/products/page.tsx`

> 76 lines | 3.3 KB

```tsx
 1 | "use client";
 2 | 
 3 | import React, { useState } from "react";
 4 | import { motion } from "framer-motion";
 5 | import { ShoppingBag, Plus, Search } from "lucide-react";
 6 | 
 7 | export default function ProductsPage() {
 8 |   const [search, setSearch] = useState("");
 9 | 
10 |   return (
11 |     <div className="p-6 md:p-8 max-w-7xl mx-auto">
12 |       <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
13 |         <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.3em] mb-2">
14 |           <ShoppingBag className="size-4" />
15 |           <span>Catalogue</span>
16 |         </div>
17 |         <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
18 |           <div>
19 |             <h1 className="text-3xl font-black tracking-tighter uppercase">Products</h1>
20 |             <p className="text-muted-foreground font-medium text-sm mt-1">0 products in your catalogue</p>
21 |           </div>
22 |           <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:bg-primary/90 transition-all hover:scale-105 active:scale-100">
23 |             <Plus className="size-4" /> Add Product
24 |           </button>
25 |         </div>
26 |       </motion.div>
27 | 
28 |       {/* Search */}
29 |       <div className="relative mb-6">
30 |         <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
31 |         <input
32 |           value={search}
33 |           onChange={(e) => setSearch(e.target.value)}
34 |           placeholder="Search products..."
35 |           className="w-full pl-11 pr-4 py-3 bg-card border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all"
36 |         />
37 |       </div>
38 | 
39 |       {/* Empty State */}
40 |       <motion.div
41 |         initial={{ opacity: 0, y: 20 }}
42 |         animate={{ opacity: 1, y: 0 }}
43 |         transition={{ delay: 0.1 }}
44 |         className="bg-card border border-border/60 rounded-2xl overflow-hidden"
45 |       >
46 |         <div className="overflow-x-auto">
47 |           <table className="w-full text-sm">
48 |             <thead>
49 |               <tr className="border-b border-border/40 bg-secondary/20">
50 |                 {["Product", "Category", "Price", "Sales", "Status", "Actions"].map((h) => (
51 |                   <th key={h} className="text-left px-6 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
52 |                     {h}
53 |                   </th>
54 |                 ))}
55 |               </tr>
56 |             </thead>
57 |             <tbody>
58 |               <tr>
59 |                 <td colSpan={6}>
60 |                   <div className="flex flex-col items-center justify-center py-20 text-center px-6">
61 |                     <div className="size-14 rounded-2xl bg-secondary/40 flex items-center justify-center mb-4">
62 |                       <ShoppingBag className="size-6 text-muted-foreground" />
63 |                     </div>
64 |                     <p className="text-sm font-bold text-muted-foreground">No products yet</p>
65 |                     <p className="text-xs text-muted-foreground/60 mt-1">Click &quot;Add Product&quot; to add your first product.</p>
66 |                   </div>
67 |                 </td>
68 |               </tr>
69 |             </tbody>
70 |           </table>
71 |         </div>
72 |       </motion.div>
73 |     </div>
74 |   );
75 | }
76 |
```

### File: `apps/admin/app/(dashboard)/settings/page.tsx`

> 186 lines | 10.2 KB

```tsx
  1 | "use client";
  2 | 
  3 | import React, { useState } from "react";
  4 | import { motion } from "framer-motion";
  5 | import { Settings, Save, Bell, Shield, Globe, Mail } from "lucide-react";
  6 | 
  7 | const SECTIONS = [
  8 |   { id: "general", label: "General", icon: Globe },
  9 |   { id: "notifications", label: "Notifications", icon: Bell },
 10 |   { id: "security", label: "Security", icon: Shield },
 11 |   { id: "email", label: "Email", icon: Mail },
 12 | ];
 13 | 
 14 | export default function SettingsPage() {
 15 |   const [active, setActive] = useState("general");
 16 |   const [saved, setSaved] = useState(false);
 17 | 
 18 |   const handleSave = () => {
 19 |     setSaved(true);
 20 |     setTimeout(() => setSaved(false), 2000);
 21 |   };
 22 | 
 23 |   return (
 24 |     <div className="p-6 md:p-8 max-w-5xl mx-auto">
 25 |       {/* Header */}
 26 |       <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
 27 |         <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.3em] mb-2">
 28 |           <Settings className="size-4" />
 29 |           <span>Configuration</span>
 30 |         </div>
 31 |         <div className="flex items-center justify-between">
 32 |           <div>
 33 |             <h1 className="text-3xl font-black tracking-tighter uppercase">Settings</h1>
 34 |             <p className="text-muted-foreground font-medium text-sm mt-1">Manage your admin preferences and configuration.</p>
 35 |           </div>
 36 |           <button
 37 |             onClick={handleSave}
 38 |             className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:bg-primary/90 transition-all hover:scale-105 active:scale-100"
 39 |           >
 40 |             <Save className="size-4" />
 41 |             {saved ? "Saved!" : "Save Changes"}
 42 |           </button>
 43 |         </div>
 44 |       </motion.div>
 45 | 
 46 |       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
 47 |         {/* Sidebar nav */}
 48 |         <motion.div
 49 |           initial={{ opacity: 0, x: -10 }}
 50 |           animate={{ opacity: 1, x: 0 }}
 51 |           className="bg-card border border-border/60 rounded-2xl p-3 h-fit space-y-1"
 52 |         >
 53 |           {SECTIONS.map((s) => (
 54 |             <button
 55 |               key={s.id}
 56 |               onClick={() => setActive(s.id)}
 57 |               className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold w-full transition-all ${
 58 |                 active === s.id
 59 |                   ? "bg-primary text-primary-foreground"
 60 |                   : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
 61 |               }`}
 62 |             >
 63 |               <s.icon className="size-4" />
 64 |               {s.label}
 65 |             </button>
 66 |           ))}
 67 |         </motion.div>
 68 | 
 69 |         {/* Settings Panel */}
 70 |         <motion.div
 71 |           key={active}
 72 |           initial={{ opacity: 0, y: 10 }}
 73 |           animate={{ opacity: 1, y: 0 }}
 74 |           className="md:col-span-3 bg-card border border-border/60 rounded-2xl p-6 space-y-6"
 75 |         >
 76 |           {active === "general" && (
 77 |             <>
 78 |               <h2 className="text-sm font-black uppercase tracking-widest border-b border-border/40 pb-4">General Settings</h2>
 79 |               {[
 80 |                 { label: "Store Name", placeholder: "Solo Risk", type: "text" },
 81 |                 { label: "Store URL", placeholder: "https://solorisk.com", type: "url" },
 82 |                 { label: "Support Email", placeholder: "solorisk.business@gmail.com", type: "email" },
 83 |               ].map((field) => (
 84 |                 <div key={field.label} className="space-y-2">
 85 |                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{field.label}</label>
 86 |                   <input
 87 |                     type={field.type}
 88 |                     placeholder={field.placeholder}
 89 |                     className="w-full h-11 px-4 bg-background border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
 90 |                   />
 91 |                 </div>
 92 |               ))}
 93 |               <div className="space-y-2">
 94 |                 <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Store Description</label>
 95 |                 <textarea
 96 |                   placeholder="Premium digital assets and custom software solutions."
 97 |                   rows={3}
 98 |                   className="w-full px-4 py-3 bg-background border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
 99 |                 />
100 |               </div>
101 |             </>
102 |           )}
103 | 
104 |           {active === "notifications" && (
105 |             <>
106 |               <h2 className="text-sm font-black uppercase tracking-widest border-b border-border/40 pb-4">Notification Preferences</h2>
107 |               {[
108 |                 { label: "New Order", desc: "Get notified when a new order is placed." },
109 |                 { label: "New User Registration", desc: "Get notified when a new user registers." },
110 |                 { label: "Refund Requested", desc: "Get notified when a refund is requested." },
111 |                 { label: "Low Stock Alert", desc: "Get notified when a product is low in stock." },
112 |                 { label: "Weekly Revenue Report", desc: "Receive a weekly summary of revenue." },
113 |               ].map((item) => (
114 |                 <div key={item.label} className="flex items-center justify-between py-3 border-b border-border/10 last:border-0">
115 |                   <div>
116 |                     <p className="text-sm font-bold">{item.label}</p>
117 |                     <p className="text-xs text-muted-foreground">{item.desc}</p>
118 |                   </div>
119 |                   <label className="relative inline-flex cursor-pointer">
120 |                     <input type="checkbox" defaultChecked className="sr-only peer" />
121 |                     <div className="w-10 h-5 bg-secondary rounded-full peer peer-checked:bg-primary transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-4 after:h-4 after:rounded-full after:bg-white after:shadow after:transition-all peer-checked:after:translate-x-5" />
122 |                   </label>
123 |                 </div>
124 |               ))}
125 |             </>
126 |           )}
127 | 
128 |           {active === "security" && (
129 |             <>
130 |               <h2 className="text-sm font-black uppercase tracking-widest border-b border-border/40 pb-4">Security Settings</h2>
131 |               <div className="space-y-2">
132 |                 <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Current Password</label>
133 |                 <input type="password" placeholder="••••••••" className="w-full h-11 px-4 bg-background border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
134 |               </div>
135 |               <div className="space-y-2">
136 |                 <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">New Password</label>
137 |                 <input type="password" placeholder="••••••••" className="w-full h-11 px-4 bg-background border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
138 |               </div>
139 |               <div className="space-y-2">
140 |                 <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Confirm New Password</label>
141 |                 <input type="password" placeholder="••••••••" className="w-full h-11 px-4 bg-background border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
142 |               </div>
143 |               <div className="pt-2 border-t border-border/20">
144 |                 <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">Two-Factor Authentication</p>
145 |                 <div className="flex items-center justify-between p-4 bg-secondary/20 rounded-xl">
146 |                   <div>
147 |                     <p className="text-sm font-bold">Enable 2FA</p>
148 |                     <p className="text-xs text-muted-foreground">Add an extra layer of security to your account.</p>
149 |                   </div>
150 |                   <label className="relative inline-flex cursor-pointer">
151 |                     <input type="checkbox" className="sr-only peer" />
152 |                     <div className="w-10 h-5 bg-secondary rounded-full peer peer-checked:bg-primary transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-4 after:h-4 after:rounded-full after:bg-white after:shadow after:transition-all peer-checked:after:translate-x-5" />
153 |                   </label>
154 |                 </div>
155 |               </div>
156 |             </>
157 |           )}
158 | 
159 |           {active === "email" && (
160 |             <>
161 |               <h2 className="text-sm font-black uppercase tracking-widest border-b border-border/40 pb-4">Email Configuration</h2>
162 |               {[
163 |                 { label: "SMTP Host", placeholder: "smtp.gmail.com" },
164 |                 { label: "SMTP Port", placeholder: "587" },
165 |                 { label: "SMTP Username", placeholder: "solorisk.business@gmail.com" },
166 |                 { label: "SMTP Password", placeholder: "••••••••", type: "password" },
167 |                 { label: "From Name", placeholder: "Solo Risk" },
168 |                 { label: "From Email", placeholder: "solorisk.business@gmail.com" },
169 |               ].map((field) => (
170 |                 <div key={field.label} className="space-y-2">
171 |                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{field.label}</label>
172 |                   <input
173 |                     type={field.type ?? "text"}
174 |                     placeholder={field.placeholder}
175 |                     className="w-full h-11 px-4 bg-background border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
176 |                   />
177 |                 </div>
178 |               ))}
179 |             </>
180 |           )}
181 |         </motion.div>
182 |       </div>
183 |     </div>
184 |   );
185 | }
186 |
```

### File: `apps/admin/app/(dashboard)/users/page.tsx`

> 67 lines | 2.8 KB

```tsx
 1 | "use client";
 2 | 
 3 | import React, { useState } from "react";
 4 | import { motion } from "framer-motion";
 5 | import { Users, Search } from "lucide-react";
 6 | 
 7 | export default function UsersPage() {
 8 |   const [search, setSearch] = useState("");
 9 | 
10 |   return (
11 |     <div className="p-6 md:p-8 max-w-7xl mx-auto">
12 |       <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
13 |         <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.3em] mb-2">
14 |           <Users className="size-4" />
15 |           <span>Management</span>
16 |         </div>
17 |         <h1 className="text-3xl font-black tracking-tighter uppercase">Users</h1>
18 |         <p className="text-muted-foreground font-medium text-sm mt-1">0 registered users</p>
19 |       </motion.div>
20 | 
21 |       <div className="relative mb-6">
22 |         <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
23 |         <input
24 |           value={search}
25 |           onChange={(e) => setSearch(e.target.value)}
26 |           placeholder="Search by name or email..."
27 |           className="w-full pl-11 pr-4 py-3 bg-card border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
28 |         />
29 |       </div>
30 | 
31 |       <motion.div
32 |         initial={{ opacity: 0, y: 20 }}
33 |         animate={{ opacity: 1, y: 0 }}
34 |         transition={{ delay: 0.1 }}
35 |         className="bg-card border border-border/60 rounded-2xl overflow-hidden"
36 |       >
37 |         <div className="overflow-x-auto">
38 |           <table className="w-full text-sm">
39 |             <thead>
40 |               <tr className="border-b border-border/40 bg-secondary/20">
41 |                 {["User", "Role", "Orders", "Joined", "Status", "Actions"].map((h) => (
42 |                   <th key={h} className="text-left px-6 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
43 |                     {h}
44 |                   </th>
45 |                 ))}
46 |               </tr>
47 |             </thead>
48 |             <tbody>
49 |               <tr>
50 |                 <td colSpan={6}>
51 |                   <div className="flex flex-col items-center justify-center py-20 text-center px-6">
52 |                     <div className="size-14 rounded-2xl bg-secondary/40 flex items-center justify-center mb-4">
53 |                       <Users className="size-6 text-muted-foreground" />
54 |                     </div>
55 |                     <p className="text-sm font-bold text-muted-foreground">No users yet</p>
56 |                     <p className="text-xs text-muted-foreground/60 mt-1">Users will appear here once they sign up.</p>
57 |                   </div>
58 |                 </td>
59 |               </tr>
60 |             </tbody>
61 |           </table>
62 |         </div>
63 |       </motion.div>
64 |     </div>
65 |   );
66 | }
67 |
```

### File: `apps/admin/app/(dashboard)/layout.tsx`

> 20 lines | 0.4 KB

```tsx
 1 | import React from "react";
 2 | import { AdminSidebar } from "@/components/sidebar";
 3 | 
 4 | export default function DashboardLayout({
 5 |   children,
 6 | }: {
 7 |   children: React.ReactNode;
 8 | }) {
 9 |   return (
10 |     <div className="flex h-screen overflow-hidden bg-background">
11 |       <AdminSidebar />
12 |       <main className="flex-1 overflow-y-auto">
13 |         <div className="min-h-full">
14 |           {children}
15 |         </div>
16 |       </main>
17 |     </div>
18 |   );
19 | }
20 |
```

### File: `apps/admin/app/(dashboard)/page.tsx`

> 76 lines | 3.4 KB

```tsx
 1 | "use client";
 2 | 
 3 | import React from "react";
 4 | import { motion } from "framer-motion";
 5 | import {
 6 |   DollarSign, ShoppingBag, Users, ShoppingCart, Activity, ArrowUpRight,
 7 | } from "lucide-react";
 8 | 
 9 | const STATS = [
10 |   { label: "Total Revenue", value: "$0.00", icon: DollarSign, color: "text-emerald-500", bg: "bg-emerald-500/10" },
11 |   { label: "Total Orders", value: "0", icon: ShoppingCart, color: "text-blue-500", bg: "bg-blue-500/10" },
12 |   { label: "Active Products", value: "0", icon: ShoppingBag, color: "text-violet-500", bg: "bg-violet-500/10" },
13 |   { label: "Total Users", value: "0", icon: Users, color: "text-amber-500", bg: "bg-amber-500/10" },
14 | ];
15 | 
16 | export default function OverviewPage() {
17 |   return (
18 |     <div className="p-6 md:p-8 max-w-7xl mx-auto">
19 |       {/* Header */}
20 |       <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
21 |         <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.3em] mb-2">
22 |           <Activity className="size-4" />
23 |           <span>Dashboard</span>
24 |         </div>
25 |         <h1 className="text-3xl font-black tracking-tighter uppercase">Overview</h1>
26 |         <p className="text-muted-foreground font-medium text-sm mt-1">
27 |           Welcome to Solo Risk Admin. Connect your data to get started.
28 |         </p>
29 |       </motion.div>
30 | 
31 |       {/* Stats Grid */}
32 |       <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
33 |         {STATS.map((stat, idx) => (
34 |           <motion.div
35 |             key={stat.label}
36 |             initial={{ opacity: 0, y: 20 }}
37 |             animate={{ opacity: 1, y: 0 }}
38 |             transition={{ delay: idx * 0.07 }}
39 |             className="bg-card border border-border/60 rounded-2xl p-5"
40 |           >
41 |             <div className="flex items-start justify-between mb-4">
42 |               <div className={`size-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
43 |                 <stat.icon className={`size-5 ${stat.color}`} />
44 |               </div>
45 |             </div>
46 |             <div className="text-2xl font-black tracking-tight mb-1">{stat.value}</div>
47 |             <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">{stat.label}</div>
48 |           </motion.div>
49 |         ))}
50 |       </div>
51 | 
52 |       {/* Empty Orders */}
53 |       <motion.div
54 |         initial={{ opacity: 0, y: 20 }}
55 |         animate={{ opacity: 1, y: 0 }}
56 |         transition={{ delay: 0.35 }}
57 |         className="bg-card border border-border/60 rounded-2xl overflow-hidden"
58 |       >
59 |         <div className="flex items-center justify-between px-6 py-4 border-b border-border/40">
60 |           <h2 className="text-sm font-black uppercase tracking-widest">Recent Orders</h2>
61 |           <button className="flex items-center gap-1 text-xs font-bold text-primary hover:underline">
62 |             View All <ArrowUpRight className="size-3" />
63 |           </button>
64 |         </div>
65 |         <div className="flex flex-col items-center justify-center py-20 text-center px-6">
66 |           <div className="size-14 rounded-2xl bg-secondary/40 flex items-center justify-center mb-4">
67 |             <ShoppingCart className="size-6 text-muted-foreground" />
68 |           </div>
69 |           <p className="text-sm font-bold text-muted-foreground">No orders yet</p>
70 |           <p className="text-xs text-muted-foreground/60 mt-1">Orders will appear here once customers start purchasing.</p>
71 |         </div>
72 |       </motion.div>
73 |     </div>
74 |   );
75 | }
76 |
```

### File: `apps/admin/app/globals.css`

> 135 lines | 4.7 KB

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
121 |   }
122 |   body {
123 |     @apply bg-background text-foreground;
124 |   }
125 |   html {
126 |     @apply font-sans;
127 |   }
128 | }
129 | 
130 | /* Scrollbar */
131 | ::-webkit-scrollbar { width: 6px; height: 6px; }
132 | ::-webkit-scrollbar-track { background: transparent; }
133 | ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 9999px; }
134 | ::-webkit-scrollbar-thumb:hover { background: var(--muted-foreground); }
135 |
```

### File: `apps/admin/app/layout.tsx`

> 29 lines | 0.8 KB

```tsx
 1 | import type { Metadata } from "next";
 2 | import "./globals.css";
 3 | import { Geist } from "next/font/google";
 4 | import { cn } from "@/lib/utils";
 5 | import { ThemeProvider } from "@/components/theme-provider";
 6 | 
 7 | const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
 8 | 
 9 | export const metadata: Metadata = {
10 |   title: "Solo Risk Admin",
11 |   description: "Solo Risk Admin Dashboard",
12 | };
13 | 
14 | export default function RootLayout({
15 |   children,
16 | }: {
17 |   children: React.ReactNode;
18 | }) {
19 |   return (
20 |     <html lang="en" className={cn("font-sans", geist.variable)} suppressHydrationWarning>
21 |       <body suppressHydrationWarning className="antialiased">
22 |         <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
23 |           {children}
24 |         </ThemeProvider>
25 |       </body>
26 |     </html>
27 |   );
28 | }
29 |
```

### File: `apps/admin/components/sidebar.tsx`

> 161 lines | 6.1 KB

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
 18 | } from "lucide-react";
 19 | import { cn } from "@/lib/utils";
 20 | import { motion, AnimatePresence } from "motion/react";
 21 | import { ThemeToggle } from "@/components/theme-toggle";
 22 | 
 23 | const NAV_ITEMS = [
 24 |   { label: "Overview", href: "/", icon: LayoutDashboard },
 25 |   { label: "Products", href: "/products", icon: ShoppingBag },
 26 |   { label: "Orders", href: "/orders", icon: ShoppingCart },
 27 |   { label: "Users", href: "/users", icon: Users },
 28 |   { label: "Analytics", href: "/analytics", icon: BarChart3 },
 29 |   { label: "Settings", href: "/settings", icon: Settings },
 30 | ];
 31 | 
 32 | export function AdminSidebar() {
 33 |   const pathname = usePathname();
 34 |   const [collapsed, setCollapsed] = useState(false);
 35 |   const [mobileOpen, setMobileOpen] = useState(false);
 36 | 
 37 |   const SidebarContent = () => (
 38 |     <div className="flex flex-col h-full">
 39 |       {/* Logo */}
 40 |       <div className={cn(
 41 |         "flex items-center gap-3 px-6 py-6 border-b border-sidebar-border",
 42 |         collapsed && "px-4 justify-center"
 43 |       )}>
 44 |         <div className="size-8 rounded-xl bg-primary flex items-center justify-center shrink-0">
 45 |           <Zap className="size-4 text-primary-foreground" />
 46 |         </div>
 47 |         {!collapsed && (
 48 |           <div>
 49 |             <div className="text-sm font-black tracking-tighter uppercase text-sidebar-foreground">Solo Risk</div>
 50 |             <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Admin</div>
 51 |           </div>
 52 |         )}
 53 |       </div>
 54 | 
 55 |       {/* Nav */}
 56 |       <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
 57 |         {NAV_ITEMS.map((item) => {
 58 |           const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
 59 |           return (
 60 |             <Link
 61 |               key={item.href}
 62 |               href={item.href}
 63 |               onClick={() => setMobileOpen(false)}
 64 |               className={cn(
 65 |                 "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 group relative",
 66 |                 isActive
 67 |                   ? "bg-primary text-primary-foreground shadow-lg shadow-primary/10"
 68 |                   : "text-sidebar-foreground hover:bg-secondary/50 hover:text-foreground"
 69 |               )}
 70 |             >
 71 |               <item.icon className={cn("size-4 shrink-0", collapsed && "size-5")} />
 72 |               {!collapsed && <span className="flex-1">{item.label}</span>}
 73 |               {!collapsed && isActive && <ChevronRight className="size-3 opacity-70" />}
 74 |               {collapsed && (
 75 |                 <div className="absolute left-full ml-2 px-2 py-1 bg-popover border border-border rounded-lg text-[11px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-lg">
 76 |                   {item.label}
 77 |                 </div>
 78 |               )}
 79 |             </Link>
 80 |           );
 81 |         })}
 82 |       </nav>
 83 | 
 84 |       {/* Bottom */}
 85 |       <div className={cn("px-3 pb-6 space-y-1 border-t border-sidebar-border pt-4")}>
 86 |         {/* Theme Toggle */}
 87 |         <ThemeToggle collapsed={collapsed} />
 88 | 
 89 |         {/* Collapse toggle (desktop only) */}
 90 |         <button
 91 |           onClick={() => setCollapsed(!collapsed)}
 92 |           className="hidden md:flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-all w-full relative group"
 93 |         >
 94 |           <Menu className="size-4 shrink-0" />
 95 |           {!collapsed && <span>Collapse</span>}
 96 |           {collapsed && (
 97 |             <div className="absolute left-full ml-2 px-2 py-1 bg-popover border border-border rounded-lg text-[11px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-lg">
 98 |               Expand
 99 |             </div>
100 |           )}
101 |         </button>
102 | 
103 |         <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all w-full">
104 |           <LogOut className="size-4 shrink-0" />
105 |           {!collapsed && <span>Sign Out</span>}
106 |         </button>
107 |       </div>
108 |     </div>
109 |   );
110 | 
111 |   return (
112 |     <>
113 |       {/* Desktop Sidebar */}
114 |       <aside className={cn(
115 |         "hidden md:flex flex-col h-screen sticky top-0 bg-sidebar border-r border-sidebar-border transition-all duration-300 shrink-0",
116 |         collapsed ? "w-16" : "w-60"
117 |       )}>
118 |         <SidebarContent />
119 |       </aside>
120 | 
121 |       {/* Mobile Toggle */}
122 |       <button
123 |         onClick={() => setMobileOpen(true)}
124 |         className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-xl bg-background border border-border shadow-md"
125 |       >
126 |         <Menu className="size-5" />
127 |       </button>
128 | 
129 |       {/* Mobile Sidebar */}
130 |       <AnimatePresence>
131 |         {mobileOpen && (
132 |           <>
133 |             <motion.div
134 |               initial={{ opacity: 0 }}
135 |               animate={{ opacity: 1 }}
136 |               exit={{ opacity: 0 }}
137 |               onClick={() => setMobileOpen(false)}
138 |               className="md:hidden fixed inset-0 bg-black/50 z-40"
139 |             />
140 |             <motion.aside
141 |               initial={{ x: -280 }}
142 |               animate={{ x: 0 }}
143 |               exit={{ x: -280 }}
144 |               transition={{ type: "spring", damping: 30, stiffness: 300 }}
145 |               className="md:hidden fixed left-0 top-0 h-full w-72 bg-sidebar border-r border-sidebar-border z-50"
146 |             >
147 |               <button
148 |                 onClick={() => setMobileOpen(false)}
149 |                 className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-secondary/50 transition-colors"
150 |               >
151 |                 <X className="size-4" />
152 |               </button>
153 |               <SidebarContent />
154 |             </motion.aside>
155 |           </>
156 |         )}
157 |       </AnimatePresence>
158 |     </>
159 |   );
160 | }
161 |
```

### File: `apps/admin/components/theme-provider.tsx`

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

### File: `apps/admin/components/theme-toggle.tsx`

> 46 lines | 1.7 KB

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

### File: `apps/admin/lib/utils.ts`

> 17 lines | 0.5 KB

```typescript
 1 | import { clsx, type ClassValue } from "clsx";
 2 | import { twMerge } from "tailwind-merge";
 3 | 
 4 | export function cn(...inputs: ClassValue[]) {
 5 |   return twMerge(clsx(inputs));
 6 | }
 7 | 
 8 | export function formatCurrency(amount: number, currency = "USD"): string {
 9 |   return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);
10 | }
11 | 
12 | export function formatDate(date: string | Date): string {
13 |   return new Intl.DateTimeFormat("en-US", {
14 |     year: "numeric", month: "short", day: "numeric",
15 |   }).format(new Date(date));
16 | }
17 |
```

### File: `apps/admin/next-env.d.ts`

> 7 lines | 0.2 KB

```typescript
1 | /// <reference types="next" />
2 | /// <reference types="next/image-types/global" />
3 | 
4 | 
5 | // NOTE: This file should not be edited
6 | // see https://nextjs.org/docs/app/api-reference/config/typescript for more information.
7 |
```

### File: `apps/admin/next.config.ts`

> 16 lines | 0.4 KB

```typescript
 1 | import type { NextConfig } from "next";
 2 | 
 3 | const nextConfig: NextConfig = {
 4 |   transpilePackages: ["@solorisk/ui", "@solorisk/utils"],
 5 |   images: {
 6 |     remotePatterns: [
 7 |       { hostname: "images.unsplash.com" },
 8 |       { hostname: "via.placeholder.com" },
 9 |       { hostname: "lh3.googleusercontent.com" },
10 |       { hostname: "cvvwgxioeubakkilbkhp.supabase.co" },
11 |     ],
12 |   },
13 | };
14 | 
15 | export default nextConfig;
16 |
```

### File: `apps/admin/package.json`

> 45 lines | 1.2 KB

```json
 1 | {
 2 |   "name": "admin",
 3 |   "version": "0.1.0",
 4 |   "private": true,
 5 |   "scripts": {
 6 |     "dev": "next dev --port 3001 --turbopack",
 7 |     "build": "next build",
 8 |     "start": "next start --port 3001",
 9 |     "lint": "eslint .",
10 |     "clean": "next clean",
11 |     "typecheck": "tsc --noEmit"
12 |   },
13 |   "dependencies": {
14 |     "@base-ui/react": "^1.4.1",
15 |     "@solorisk/utils": "workspace:*",
16 |     "@supabase/ssr": "^0.10.3",
17 |     "@supabase/supabase-js": "^2.105.4",
18 |     "class-variance-authority": "^0.7.1",
19 |     "clsx": "^2.1.1",
20 |     "framer-motion": "^12.38.0",
21 |     "lucide-react": "^1.14.0",
22 |     "motion": "^12.23.24",
23 |     "next": "^16.2.6",
24 |     "next-themes": "^0.4.6",
25 |     "react": "^19.2.1",
26 |     "react-dom": "^19.2.1",
27 |     "react-icons": "^5.6.0",
28 |     "recharts": "^2.15.4",
29 |     "tailwind-merge": "^3.3.1"
30 |   },
31 |   "devDependencies": {
32 |     "@tailwindcss/postcss": "4.2.4",
33 |     "@types/node": "^25.6.0",
34 |     "@types/react": "^19",
35 |     "@types/react-dom": "^19",
36 |     "autoprefixer": "^10.4.21",
37 |     "eslint": "^9.39.4",
38 |     "eslint-config-next": "16.2.5",
39 |     "postcss": "^8.5.14",
40 |     "tailwindcss": "4.2.4",
41 |     "tw-animate-css": "^1.4.0",
42 |     "typescript": "6.0.3"
43 |   }
44 | }
45 |
```

### File: `apps/admin/tsconfig.json`

> 26 lines | 0.6 KB

```json
 1 | {
 2 |   "extends": "../../packages/config-typescript/nextjs.json",
 3 |   "compilerOptions": {
 4 |     "baseUrl": ".",
 5 |     "paths": {
 6 |       "@/*": ["./*"]
 7 |     },
 8 |     "plugins": [{ "name": "next" }],
 9 |     "jsx": "preserve",
10 |     "target": "ES2017",
11 |     "lib": ["dom", "dom.iterable", "esnext"],
12 |     "module": "esnext",
13 |     "moduleResolution": "bundler",
14 |     "strict": true,
15 |     "skipLibCheck": true,
16 |     "noEmit": true,
17 |     "incremental": true
18 |   },
19 |   "include": [
20 |     "**/*.ts",
21 |     "**/*.tsx",
22 |     ".next/types/**/*.ts"
23 |   ],
24 |   "exclude": ["node_modules"]
25 | }
26 |
```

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

### File: `apps/web/app/auth/callback/route.ts`

> 31 lines | 1.2 KB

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

### File: `apps/web/app/auth/reset-password/page.tsx`

> 145 lines | 6.0 KB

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

### File: `apps/web/app/cart/page.tsx`

> 220 lines | 11.1 KB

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
 23 |     setIsCheckingOut(true);
 24 |     // Simulate a brief processing time
 25 |     await new Promise(resolve => setTimeout(resolve, 1500));
 26 |     router.push("/order/confirmation");
 27 |   };
 28 | 
 29 |   return (
 30 |     <main className="min-h-screen bg-background pt-32 pb-20 px-6">
 31 |       <div className="container mx-auto max-w-7xl">
 32 |         <motion.div
 33 |            initial={{ opacity: 0, y: 10 }}
 34 |            animate={{ opacity: 1, y: 0 }}
 35 |            className="flex items-center gap-4 mb-12"
 36 |         >
 37 |           <Link href="/product" className="text-muted-foreground hover:text-foreground flex items-center gap-2 font-bold text-xs uppercase tracking-widest transition-colors">
 38 |             <FiArrowLeft /> Continue Shopping
 39 |           </Link>
 40 |         </motion.div>
 41 | 
 42 |         <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-16 uppercase leading-none">
 43 |           Your <span className="text-muted-foreground">Cart.</span>
 44 |         </h1>
 45 | 
 46 |         <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
 47 |           {/* Cart Content */}
 48 |           <div className="lg:col-span-8">
 49 |             {items.length === 0 ? (
 50 |               <motion.div 
 51 |                 initial={{ opacity: 0, y: 20 }}
 52 |                 animate={{ opacity: 1, y: 0 }}
 53 |                 className="py-24 md:py-32 text-center bg-secondary/5 border border-border/40 border-dashed rounded-[3rem] px-6"
 54 |               >
 55 |                 <div className="relative inline-block mb-10">
 56 |                   <div className="size-24 rounded-full bg-secondary/20 flex items-center justify-center mx-auto relative z-10 transition-transform group-hover:scale-110">
 57 |                     <FiShoppingCart className="size-10 text-muted-foreground" />
 58 |                   </div>
 59 |                   <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
 60 |                 </div>
 61 |                 <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-4 uppercase">Your space is <span className="text-muted-foreground">Empty.</span></h3>
 62 |                 <p className="text-muted-foreground font-medium mb-12 max-w-md mx-auto leading-relaxed">
 63 |                   Discover premium digital assets to accelerate your next project. Our marketplace is filled with high-quality kits waiting for you.
 64 |                 </p>
 65 |                 <Link 
 66 |                   href="/product" 
 67 |                   className={cn(
 68 |                     buttonVariants({ size: "lg" }), 
 69 |                     "h-16 px-12 rounded-2xl font-black uppercase tracking-tight shadow-xl shadow-primary/20 hover:scale-105 transition-all"
 70 |                   )}
 71 |                 >
 72 |                   Explore Showcase
 73 |                 </Link>
 74 |                 
 75 |                 <div className="mt-16 pt-16 border-t border-border/20 grid grid-cols-1 sm:grid-cols-3 gap-8">
 76 |                    <div className="flex flex-col items-center">
 77 |                       <div className="h-1 bg-primary/20 w-12 rounded-full mb-4" />
 78 |                       <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Instant Delivery</p>
 79 |                    </div>
 80 |                    <div className="flex flex-col items-center">
 81 |                       <div className="h-1 bg-primary/20 w-12 rounded-full mb-4" />
 82 |                       <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Premium Code</p>
 83 |                    </div>
 84 |                    <div className="flex flex-col items-center">
 85 |                       <div className="h-1 bg-primary/20 w-12 rounded-full mb-4" />
 86 |                       <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Lifetime Access</p>
 87 |                    </div>
 88 |                 </div>
 89 |               </motion.div>
 90 |             ) : (
 91 |               <div className="space-y-8">
 92 |                 <AnimatePresence mode="popLayout">
 93 |                   {items.map((item) => (
 94 |                     <motion.div
 95 |                       key={`cart-item-${item.id}`}
 96 |                       layout
 97 |                       initial={{ opacity: 0, x: -20 }}
 98 |                       animate={{ opacity: 1, x: 0 }}
 99 |                       exit={{ opacity: 0, x: 20 }}
100 |                       className="group p-8 md:p-10 border border-border/40 rounded-[2.5rem] bg-secondary/5 hover:bg-background transition-all hover:shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-8"
101 |                     >
102 |                       <div className="flex items-center gap-8">
103 |                         <div className="size-24 bg-card rounded-3xl flex items-center justify-center text-foreground/5 font-black text-4xl select-none group-hover:text-primary/10 transition-colors">
104 |                           SR
105 |                         </div>
106 |                         <div>
107 |                           <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">{item.category}</p>
108 |                           <h3 className="text-xl md:text-2xl font-black tracking-tighter mb-2">{item.title}</h3>
109 |                           <p className="text-lg font-bold">${item.price}</p>
110 |                         </div>
111 |                       </div>
112 | 
113 |                       <div className="flex items-center justify-between md:justify-end gap-10">
114 |                         <div className="flex items-center gap-2 bg-background border border-border/40 rounded-2xl p-1 shrink-0">
115 |                           <Button 
116 |                             variant="ghost" 
117 |                             size="icon" 
118 |                             className="size-10 rounded-xl"
119 |                             onClick={() => updateQuantity(item.id, -1)}
120 |                           >
121 |                             <FiMinus />
122 |                           </Button>
123 |                           <span className="w-10 text-center font-black text-lg">{item.quantity}</span>
124 |                           <Button 
125 |                             variant="ghost" 
126 |                             size="icon" 
127 |                             className="size-10 rounded-xl"
128 |                             onClick={() => updateQuantity(item.id, 1)}
129 |                           >
130 |                             <FiPlus />
131 |                           </Button>
132 |                         </div>
133 | 
134 |                         <div className="flex items-center gap-6">
135 |                            <div className="text-right hidden sm:block">
136 |                               <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Subtotal</p>
137 |                               <p className="text-xl font-black">${item.price * item.quantity}</p>
138 |                            </div>
139 |                            <Button 
140 |                             variant="ghost" 
141 |                             size="icon" 
142 |                             className="size-12 rounded-2xl text-muted-foreground hover:text-destructive hover:bg-destructive/10"
143 |                             onClick={() => removeItem(item.id)}
144 |                           >
145 |                             <FiTrash2 className="size-5" />
146 |                           </Button>
147 |                         </div>
148 |                       </div>
149 |                     </motion.div>
150 |                   ))}
151 |                 </AnimatePresence>
152 |               </div>
153 |             )}
154 |           </div>
155 | 
156 |           {/* Summary Sidebar */}
157 |           <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
158 |             <div className="bg-foreground text-background rounded-[3rem] p-10 md:p-12 border border-foreground">
159 |               <h2 className="text-3xl font-black mb-10 tracking-tighter uppercase">Summary</h2>
160 |               
161 |               <div className="space-y-6">
162 |                 <div className="flex justify-between font-bold text-lg">
163 |                   <span className="text-background/50">Subtotal</span>
164 |                   <span>${subtotal}</span>
165 |                 </div>
166 |                 <div className="flex justify-between font-bold text-lg">
167 |                   <span className="text-background/50">Platform Fee</span>
168 |                   <span>${platformFee}</span>
169 |                 </div>
170 |                 <Separator className="bg-background/20 my-8" />
171 |                 <div className="flex justify-between items-end">
172 |                   <div>
173 |                     <p className="text-xs font-bold uppercase tracking-widest text-background/50 mb-1">Total</p>
174 |                     <p className="text-5xl font-black tracking-tighter">${total}</p>
175 |                   </div>
176 |                   <span className="text-xs font-bold uppercase tracking-widest text-background/50 mb-2">USD</span>
177 |                 </div>
178 | 
179 |                 <div className="pt-10 space-y-4">
180 |                   <Button 
181 |                     onClick={handleCheckout}
182 |                     disabled={isCheckingOut || items.length === 0}
183 |                     className="w-full h-16 rounded-2xl bg-primary-foreground text-primary text-lg font-black uppercase tracking-tight hover:scale-[1.02] transition-all disabled:opacity-50 disabled:scale-100"
184 |                   >
185 |                     {isCheckingOut ? (
186 |                       <motion.div
187 |                         animate={{ rotate: 360 }}
188 |                         transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
189 |                         className="size-6 border-b-2 border-primary rounded-full"
190 |                       />
191 |                     ) : (
192 |                       "Checkout Now"
193 |                     )}
194 |                   </Button>
195 |                   <div className="flex items-center justify-center gap-2 text-background/40">
196 |                     <FiShield className="size-4" />
197 |                     <span className="text-[10px] font-bold uppercase tracking-widest">Secured by Stripe Architecture</span>
198 |                   </div>
199 |                 </div>
200 |               </div>
201 |             </div>
202 | 
203 |             <div className="mt-8 p-10 border border-border/40 rounded-[2.5rem] bg-secondary/5">
204 |               <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Promo Code</p>
205 |               <div className="flex gap-2">
206 |                 <input 
207 |                   type="text" 
208 |                   placeholder="CODE"
209 |                   className="bg-background border border-border/40 rounded-xl px-4 py-3 text-sm font-bold uppercase w-full outline-none focus:border-primary transition-colors"
210 |                 />
211 |                 <Button variant="outline" className="rounded-xl px-6 h-auto font-bold h-12">Apply</Button>
212 |               </div>
213 |             </div>
214 |           </div>
215 |         </div>
216 |       </div>
217 |     </main>
218 |   );
219 | }
220 |
```

### File: `apps/web/app/login/page.tsx`

> 463 lines | 21.1 KB

```tsx
  1 | "use client";
  2 | 
  3 | import React, { useState, useEffect } from "react";
  4 | import { motion, AnimatePresence } from "motion/react";
  5 | import { X } from "lucide-react";
  6 | import { FiMail, FiLock, FiUser, FiArrowRight, FiSearch } from "react-icons/fi";
  7 | import { FcGoogle } from "react-icons/fc";
  8 | import { Button } from "@/components/ui/button";
  9 | import { Input } from "@/components/ui/input";
 10 | import { Label } from "@/components/ui/label";
 11 | import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
 12 | import Link from "next/link";
 13 | import { useForm } from "react-hook-form";
 14 | import { zodResolver } from "@hookform/resolvers/zod";
 15 | import * as z from "zod";
 16 | import { cn } from "@/lib/utils";
 17 | import { useUser } from "@/lib/user-context";
 18 | import { useRouter } from "next/navigation";
 19 | 
 20 | import { createClient } from "@/lib/supabase/client";
 21 | import { useSearchParams } from "next/navigation";
 22 | 
 23 | const loginSchema = z.object({
 24 |   email: z.string().email("Invalid email address"),
 25 |   password: z.string().min(8, "Password must be at least 8 characters"),
 26 | });
 27 | 
 28 | const signupSchema = z.object({
 29 |   firstName: z.string().min(2, "Required"),
 30 |   lastName: z.string().min(1, "Required"),
 31 |   email: z.string().email("Invalid email address"),
 32 |   password: z.string().min(8, "Password must be at least 8 characters"),
 33 | });
 34 | 
 35 | type LoginFormValues = z.infer<typeof loginSchema>;
 36 | type SignupFormValues = z.infer<typeof signupSchema>;
 37 | 
 38 | export default function LoginPage() {
 39 |   const [activeTab, setActiveTab] = useState("login");
 40 |   const [isLoading, setIsLoading] = useState(false);
 41 |   const [error, setError] = useState<string | null>(null);
 42 |   const [message, setMessage] = useState<string | null>(null);
 43 |   const router = useRouter();
 44 |   const searchParams = useSearchParams();
 45 |   const supabase = createClient();
 46 | 
 47 |   // Check for errors in URL (e.g. from callback)
 48 |   useEffect(() => {
 49 |     const urlError = searchParams.get('error');
 50 |     if (urlError) setError(urlError);
 51 |     
 52 |     const urlMsg = searchParams.get('message');
 53 |     if (urlMsg) setMessage(urlMsg);
 54 |   }, [searchParams]);
 55 | 
 56 |   const loginForm = useForm<LoginFormValues>({
 57 |     resolver: zodResolver(loginSchema),
 58 |   });
 59 | 
 60 |   const signupForm = useForm<SignupFormValues>({
 61 |     resolver: zodResolver(signupSchema),
 62 |   });
 63 | 
 64 |   const onLoginSubmit = async (data: LoginFormValues) => {
 65 |     setIsLoading(true);
 66 |     setError(null);
 67 |     try {
 68 |       const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
 69 |         email: data.email,
 70 |         password: data.password,
 71 |       });
 72 | 
 73 |       if (authError) throw authError;
 74 | 
 75 |       // Fetch profile to check role
 76 |       const { data: profileData } = await supabase
 77 |         .from('profiles')
 78 |         .select('role')
 79 |         .eq('id', authData.user.id)
 80 |         .single();
 81 | 
 82 |       if (profileData?.role === 'admin') {
 83 |         router.push('/admin');
 84 |       } else {
 85 |         router.push('/profile');
 86 |       }
 87 |     } catch (err: any) {
 88 |       setError(err.message || "An error occurred during login");
 89 |     } finally {
 90 |       setIsLoading(false);
 91 |     }
 92 |   };
 93 | 
 94 |   const onSignupSubmit = async (data: SignupFormValues) => {
 95 |     setIsLoading(true);
 96 |     setError(null);
 97 |     try {
 98 |       const { data: authData, error: authError } = await supabase.auth.signUp({
 99 |         email: data.email,
100 |         password: data.password,
101 |         options: {
102 |           data: {
103 |             full_name: `${data.firstName} ${data.lastName}`,
104 |           }
105 |         }
106 |       });
107 | 
108 |       if (authError) throw authError;
109 |       
110 |       if (authData.session) {
111 |         router.push('/profile');
112 |       } else {
113 |         setError("Please check your email to confirm your account.");
114 |       }
115 |     } catch (err: any) {
116 |       setError(err.message || "An error occurred during signup");
117 |     } finally {
118 |       setIsLoading(false);
119 |     }
120 |   };
121 | 
122 |   const handleGoogleLogin = async () => {
123 |     setIsLoading(true);
124 |     setError(null);
125 |     try {
126 |       const { error } = await supabase.auth.signInWithOAuth({
127 |         provider: 'google',
128 |         options: {
129 |           redirectTo: `${window.location.origin}/auth/callback`,
130 |         }
131 |       });
132 |       if (error) throw error;
133 |     } catch (err: any) {
134 |       setError(err.message || "An error occurred during Google login");
135 |       setIsLoading(false);
136 |     }
137 |   };
138 | 
139 |   const handleForgotPassword = async () => {
140 |     const email = loginForm.getValues("email");
141 |     if (!email) {
142 |       setError("Please enter your email address first.");
143 |       return;
144 |     }
145 |     
146 |     setIsLoading(true);
147 |     setError(null);
148 |     setMessage(null);
149 |     try {
150 |       const { error } = await supabase.auth.resetPasswordForEmail(email, {
151 |         redirectTo: `${window.location.origin}/auth/callback?next=/auth/reset-password`,
152 |       });
153 |       if (error) throw error;
154 |       setMessage("Password reset link has been sent to your email.");
155 |     } catch (err: any) {
156 |       setError(err.message || "An error occurred");
157 |     } finally {
158 |       setIsLoading(false);
159 |     }
160 |   };
161 | 
162 |   return (
163 |     <main className="min-h-screen bg-background flex flex-col items-center justify-start md:justify-center p-6 relative overflow-y-auto pt-28 pb-12">
164 |       {/* Decorative background */}
165 |       <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent -z-10" />
166 |       
167 |       <motion.div
168 |         initial={{ opacity: 0, scale: 0.95 }}
169 |         animate={{ opacity: 1, scale: 1 }}
170 |         transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
171 |         className="w-full max-w-lg"
172 |       >
173 |         <div className="bg-background border border-border/40 rounded-[2.5rem] shadow-2xl p-8 md:p-12 relative overflow-hidden">
174 |           {/* Close Button */}
175 |           <Link 
176 |             href="/" 
177 |             className="absolute top-6 right-6 p-2 rounded-full hover:bg-secondary/20 transition-colors text-muted-foreground hover:text-foreground z-10"
178 |           >
179 |             <X className="size-6" />
180 |           </Link>
181 |           <div className="text-center mb-10">
182 |             <Link href="/" className="inline-block text-2xl font-black tracking-tighter mb-4">SOLO RISK</Link>
183 |             <h1 className="text-3xl font-black tracking-tighter uppercase mb-2">Welcome Back</h1>
184 |             <p className="text-muted-foreground font-medium">Elevate your digital presence.</p>
185 |           </div>
186 | 
187 |           {error && (
188 |             <motion.div 
189 |               initial={{ opacity: 0, height: 0 }}
190 |               animate={{ opacity: 1, height: 'auto' }}
191 |               className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-[10px] font-black uppercase tracking-widest text-center"
192 |             >
193 |               {error}
194 |             </motion.div>
195 |           )}
196 | 
197 |           {message && (
198 |             <motion.div 
199 |               initial={{ opacity: 0, height: 0 }}
200 |               animate={{ opacity: 1, height: 'auto' }}
201 |               className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest text-center"
202 |             >
203 |               {message}
204 |             </motion.div>
205 |           )}
206 | 
207 |           <div className="mb-8">
208 |             <Button 
209 |               onClick={handleGoogleLogin}
210 |               variant="outline" 
211 |               className="w-full h-14 rounded-xl border-border/40 font-bold gap-3 flex items-center justify-center hover:bg-secondary/10 transition-all active:scale-[0.98] focus:ring-2 focus:ring-primary/20"
212 |               disabled={isLoading}
213 |             >
214 |               {isLoading ? (
215 |                 <motion.div
216 |                   animate={{ rotate: 360 }}
217 |                   transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
218 |                   className="size-4 border-b-2 border-foreground rounded-full"
219 |                 />
220 |               ) : (
221 |                 <>
222 |                   <FcGoogle className="size-5" />
223 |                   <span className="text-sm">Continue with Google</span>
224 |                 </>
225 |               )}
226 |             </Button>
227 | 
228 |             <div className="relative mt-8">
229 |               <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-border/20" />
230 |               <span className="relative z-10 bg-background px-4 mx-auto block w-max text-[10px] font-black text-muted-foreground uppercase tracking-widest">Or continue with email</span>
231 |             </div>
232 |           </div>
233 | 
234 |           <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full flex flex-col items-stretch">
235 |             <TabsList 
236 |               className="grid w-full grid-cols-2 h-12 rounded-xl bg-secondary/20 p-1 mb-8"
237 |             >
238 |               <TabsTrigger 
239 |                 value="login" 
240 |                 className="rounded-lg font-bold uppercase tracking-tight text-[10px] data-[state=active]:bg-background data-[state=active]:shadow-md transition-all"
241 |               >
242 |                 Login
243 |               </TabsTrigger>
244 |               <TabsTrigger 
245 |                 value="signup" 
246 |                 className="rounded-lg font-bold uppercase tracking-tight text-[10px] data-[state=active]:bg-background data-[state=active]:shadow-md transition-all"
247 |               >
248 |                 Signup
249 |               </TabsTrigger>
250 |             </TabsList>
251 | 
252 |             <AnimatePresence mode="wait" initial={false}>
253 |               <motion.div
254 |                 key={activeTab}
255 |                 initial={{ opacity: 0, y: 10 }}
256 |                 animate={{ opacity: 1, y: 0 }}
257 |                 exit={{ opacity: 0, y: -10 }}
258 |                 transition={{ duration: 0.2, ease: "easeOut" }}
259 |                 className="w-full"
260 |               >
261 |                 {activeTab === "login" ? (
262 |                   <div className="w-full">
263 |                     <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-5">
264 |                       <div className="space-y-1.5">
265 |                         <Label htmlFor="login-email" className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 ml-1">Email</Label>
266 |                         <div className="relative">
267 |                           <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
268 |                           <Input 
269 |                             id="login-email"
270 |                             type="email"
271 |                             placeholder="name@example.com" 
272 |                             className={cn(
273 |                               "h-12 pl-12 rounded-xl border-border/40 bg-secondary/5 font-medium text-sm transition-all focus:ring-2 focus:ring-primary/20",
274 |                               loginForm.formState.errors.email && "border-destructive/50 bg-destructive/5"
275 |                             )}
276 |                             {...loginForm.register("email")}
277 |                           />
278 |                         </div>
279 |                         {loginForm.formState.errors.email && (
280 |                           <p className="text-[10px] font-bold text-destructive uppercase tracking-widest pl-4 mt-1">
281 |                             {loginForm.formState.errors.email.message}
282 |                           </p>
283 |                         )}
284 |                       </div>
285 |                       <div className="space-y-1.5">
286 |                         <div className="flex justify-between items-center px-1">
287 |                           <Label htmlFor="login-password" className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Password</Label>
288 |                           <button 
289 |                             type="button" 
290 |                             onClick={handleForgotPassword}
291 |                             className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline"
292 |                             disabled={isLoading}
293 |                           >
294 |                             Forgot?
295 |                           </button>
296 |                         </div>
297 |                         <div className="relative">
298 |                           <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
299 |                           <Input 
300 |                             id="login-password"
301 |                             type="password" 
302 |                             placeholder="••••••••" 
303 |                             className={cn(
304 |                               "h-12 pl-12 rounded-xl border-border/40 bg-secondary/5 font-medium text-sm transition-all focus:ring-2 focus:ring-primary/20",
305 |                               loginForm.formState.errors.password && "border-destructive/50 bg-destructive/5"
306 |                             )}
307 |                             {...loginForm.register("password")}
308 |                           />
309 |                         </div>
310 |                         {loginForm.formState.errors.password && (
311 |                           <p className="text-[10px] font-bold text-destructive uppercase tracking-widest pl-4 mt-1">
312 |                             {loginForm.formState.errors.password.message}
313 |                           </p>
314 |                         )}
315 |                       </div>
316 |                       <Button 
317 |                         type="submit" 
318 |                         className="w-full h-12 rounded-xl text-sm font-bold group mt-2"
319 |                         disabled={isLoading}
320 |                       >
321 |                         {isLoading ? (
322 |                           <motion.div
323 |                             animate={{ rotate: 360 }}
324 |                             transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
325 |                             className="size-4 border-b-2 border-primary-foreground rounded-full"
326 |                           />
327 |                         ) : (
328 |                           <>
329 |                             Sign In
330 |                             <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
331 |                           </>
332 |                         )}
333 |                       </Button>
334 |                       <p className="text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground mt-4">
335 |                         Don&apos;t have an account?{" "}
336 |                         <button 
337 |                           type="button" 
338 |                           onClick={() => setActiveTab("signup")}
339 |                           className="text-primary hover:underline"
340 |                         >
341 |                           Sign Up
342 |                         </button>
343 |                       </p>
344 |                     </form>
345 |                   </div>
346 |                 ) : (
347 |                   <div className="w-full">
348 |                     <form onSubmit={signupForm.handleSubmit(onSignupSubmit)} className="space-y-4">
349 |                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
350 |                         <div className="space-y-1.5">
351 |                           <Label htmlFor="signup-first-name" className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 ml-1">First Name</Label>
352 |                           <div className="relative">
353 |                             <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
354 |                             <Input 
355 |                               id="signup-first-name"
356 |                               placeholder="John" 
357 |                               className={cn(
358 |                                 "h-12 pl-11 rounded-xl border-border/40 bg-secondary/5 font-medium text-sm transition-all focus:ring-2 focus:ring-primary/20",
359 |                                 signupForm.formState.errors.firstName && "border-destructive/50 bg-destructive/5"
360 |                               )}
361 |                               {...signupForm.register("firstName")}
362 |                             />
363 |                           </div>
364 |                         </div>
365 |                         <div className="space-y-1.5">
366 |                           <Label htmlFor="signup-last-name" className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 ml-1">Last Name</Label>
367 |                           <Input 
368 |                             id="signup-last-name"
369 |                             placeholder="Doe" 
370 |                             className={cn(
371 |                               "h-12 rounded-xl border-border/40 bg-secondary/5 font-medium text-sm transition-all focus:ring-2 focus:ring-primary/20",
372 |                               signupForm.formState.errors.lastName && "border-destructive/50 bg-destructive/5"
373 |                             )}
374 |                             {...signupForm.register("lastName")}
375 |                           />
376 |                         </div>
377 |                       </div>
378 |                       <div className="space-y-1.5">
379 |                         <Label htmlFor="signup-email" className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 ml-1">Email</Label>
380 |                         <div className="relative">
381 |                           <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
382 |                           <Input 
383 |                             id="signup-email"
384 |                             type="email"
385 |                             placeholder="name@example.com" 
386 |                             className={cn(
387 |                               "h-12 pl-12 rounded-xl border-border/40 bg-secondary/5 font-medium text-sm transition-all focus:ring-2 focus:ring-primary/20",
388 |                               signupForm.formState.errors.email && "border-destructive/50 bg-destructive/5"
389 |                             )}
390 |                             {...signupForm.register("email")}
391 |                           />
392 |                         </div>
393 |                         {signupForm.formState.errors.email && (
394 |                           <p className="text-[10px] font-bold text-destructive uppercase tracking-widest pl-4 mt-1">
395 |                             {signupForm.formState.errors.email.message}
396 |                           </p>
397 |                         )}
398 |                       </div>
399 |                       <div className="space-y-1.5">
400 |                         <Label htmlFor="signup-password" className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 ml-1">Password</Label>
401 |                         <div className="relative">
402 |                           <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
403 |                           <Input 
404 |                             id="signup-password"
405 |                             type="password" 
406 |                             placeholder="••••••••" 
407 |                             className={cn(
408 |                               "h-12 pl-12 rounded-xl border-border/40 bg-secondary/5 font-medium text-sm transition-all focus:ring-2 focus:ring-primary/20",
409 |                               signupForm.formState.errors.password && "border-destructive/50 bg-destructive/5"
410 |                             )}
411 |                             {...signupForm.register("password")}
412 |                           />
413 |                         </div>
414 |                         {signupForm.formState.errors.password && (
415 |                           <p className="text-[10px] font-bold text-destructive uppercase tracking-widest pl-4 mt-1">
416 |                             {signupForm.formState.errors.password.message}
417 |                           </p>
418 |                         )}
419 |                       </div>
420 |                       <Button 
421 |                         type="submit" 
422 |                         className="w-full h-12 rounded-xl text-sm font-bold group mt-2"
423 |                         disabled={isLoading}
424 |                       >
425 |                         {isLoading ? (
426 |                           <motion.div
427 |                             animate={{ rotate: 360 }}
428 |                             transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
429 |                             className="size-4 border-b-2 border-primary-foreground rounded-full"
430 |                           />
431 |                         ) : (
432 |                           <>
433 |                             Create Account
434 |                             <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
435 |                           </>
436 |                         )}
437 |                       </Button>
438 |                       <p className="text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground mt-4">
439 |                         Already have an account?{" "}
440 |                         <button 
441 |                           type="button" 
442 |                           onClick={() => setActiveTab("login")}
443 |                           className="text-primary hover:underline"
444 |                         >
445 |                           Log In
446 |                         </button>
447 |                       </p>
448 |                     </form>
449 |                   </div>
450 |                 )}
451 |               </motion.div>
452 |             </AnimatePresence>
453 |           </Tabs>
454 | 
455 |           <p className="mt-10 text-center text-xs font-medium text-muted-foreground">
456 |             By continuing, you agree to Solo Risk&apos;s <Link href="#" className="text-foreground hover:underline">Terms of Service</Link> and <Link href="#" className="text-foreground hover:underline">Privacy Policy</Link>.
457 |           </p>
458 |         </div>
459 |       </motion.div>
460 |     </main>
461 |   );
462 | }
463 |
```

### File: `apps/web/app/order/confirmation/page.tsx`

> 203 lines | 9.0 KB

```tsx
  1 | "use client";
  2 | 
  3 | import React, { useEffect, useState, useRef } from "react";
  4 | import { motion } from "motion/react";
  5 | import { FiCheckCircle, FiPackage, FiTruck, FiCalendar, FiArrowRight, FiDownload } from "react-icons/fi";
  6 | import Link from "next/link";
  7 | import { Button } from "@/components/ui/button";
  8 | import { Separator } from "@/components/ui/separator";
  9 | import { useCart } from "@/lib/cart-context";
 10 | 
 11 | export default function OrderConfirmationPage() {
 12 |   const { items, clearCart } = useCart();
 13 |   const [orderId] = useState(() => `SR-${Math.random().toString(36).substring(2, 9).toUpperCase()}`);
 14 |   const [orderDate] = useState(() => new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }));
 15 |   const [deliveryDate] = useState("Instant via email");
 16 |   const [orderItems, setOrderItems] = useState<any[]>([]);
 17 |   const [subtotal, setSubtotal] = useState(0);
 18 |   const hasProcessed = useRef(false);
 19 | 
 20 |   useEffect(() => {
 21 |     // Capture items before clearing
 22 |     if (items.length > 0 && !hasProcessed.current) {
 23 |       const capturedItems = [...items];
 24 |       hasProcessed.current = true;
 25 |       
 26 |       requestAnimationFrame(() => {
 27 |         setOrderItems(capturedItems);
 28 |         setSubtotal(capturedItems.reduce((acc, item) => acc + (item.price * item.quantity), 0));
 29 |       });
 30 |       
 31 |       // Clear cart after capturing items for summary
 32 |       const timer = setTimeout(() => {
 33 |         clearCart();
 34 |       }, 500);
 35 |       return () => clearTimeout(timer);
 36 |     }
 37 |   }, [items, clearCart]);
 38 | 
 39 |   const platformFee = orderItems.length > 0 ? 5 : 0;
 40 |   const total = subtotal + platformFee;
 41 | 
 42 |   return (
 43 |     <main className="min-h-screen bg-background pt-32 pb-20 px-6">
 44 |       <div className="container mx-auto max-w-4xl">
 45 |         <motion.div
 46 |           initial={{ opacity: 0, scale: 0.95 }}
 47 |           animate={{ opacity: 1, scale: 1 }}
 48 |           transition={{ duration: 0.5 }}
 49 |           className="text-center mb-16"
 50 |         >
 51 |           <div className="relative inline-block mb-8">
 52 |             <motion.div
 53 |               initial={{ scale: 0 }}
 54 |               animate={{ scale: 1 }}
 55 |               transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
 56 |               className="size-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto"
 57 |             >
 58 |               <FiCheckCircle className="size-12 text-primary" />
 59 |             </motion.div>
 60 |             <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full -z-10" />
 61 |           </div>
 62 |           
 63 |           <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4">
 64 |             Payment <span className="text-primary">Successful.</span>
 65 |           </h1>
 66 |           <p className="text-muted-foreground font-medium text-lg max-w-xl mx-auto leading-relaxed">
 67 |             Thank you for your purchase. Your order has been processed and your digital assets are being prepared for delivery.
 68 |           </p>
 69 |         </motion.div>
 70 | 
 71 |         <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
 72 |           {/* Order Info Cards */}
 73 |           <div className="md:col-span-8 space-y-6">
 74 |             <motion.div
 75 |               initial={{ opacity: 0, x: -20 }}
 76 |               animate={{ opacity: 1, x: 0 }}
 77 |               transition={{ delay: 0.3 }}
 78 |               className="bg-secondary/5 border border-border/40 rounded-[2.5rem] p-8 md:p-10"
 79 |             >
 80 |               <h2 className="text-xl font-black uppercase tracking-tight mb-8 flex items-center gap-3">
 81 |                 <FiPackage className="text-primary" /> Order Summary
 82 |               </h2>
 83 |               <div className="space-y-6">
 84 |                 {orderItems.map((item) => (
 85 |                   <div key={`order-item-${item.id}`} className="flex justify-between items-center">
 86 |                     <div className="flex gap-4">
 87 |                       <div className="size-12 bg-background border border-border/40 rounded-xl flex items-center justify-center font-black text-xs text-muted-foreground">
 88 |                         SR
 89 |                       </div>
 90 |                       <div>
 91 |                         <p className="font-bold">{item.title}</p>
 92 |                         <p className="text-xs text-muted-foreground uppercase tracking-widest">Qty: {item.quantity}</p>
 93 |                       </div>
 94 |                     </div>
 95 |                     <p className="font-black">${item.price * item.quantity}</p>
 96 |                   </div>
 97 |                 ))}
 98 |                 
 99 |                 <Separator className="bg-border/40 my-6" />
100 |                 
101 |                 <div className="space-y-4">
102 |                   <div className="flex justify-between text-sm font-medium">
103 |                     <span className="text-muted-foreground">Subtotal</span>
104 |                     <span>${subtotal}</span>
105 |                   </div>
106 |                   <div className="flex justify-between text-sm font-medium">
107 |                     <span className="text-muted-foreground">Platform Fee</span>
108 |                     <span>${platformFee}</span>
109 |                   </div>
110 |                   <div className="flex justify-between text-xl font-black pt-4">
111 |                     <span>Total Amount</span>
112 |                     <span className="text-primary">${total}</span>
113 |                   </div>
114 |                 </div>
115 |               </div>
116 |             </motion.div>
117 | 
118 |             <motion.div
119 |               initial={{ opacity: 0, x: -20 }}
120 |               animate={{ opacity: 1, x: 0 }}
121 |               transition={{ delay: 0.4 }}
122 |               className="bg-secondary/20 rounded-[2rem] p-8 flex flex-col sm:flex-row justify-between items-center gap-6"
123 |             >
124 |               <div className="flex items-center gap-4">
125 |                 <div className="size-12 rounded-2xl bg-foreground text-background flex items-center justify-center">
126 |                   <FiDownload className="size-6" />
127 |                 </div>
128 |                 <div>
129 |                   <h3 className="font-black uppercase text-xs tracking-widest mb-1">Download Assets</h3>
130 |                   <p className="text-sm text-muted-foreground font-medium">Access your files immediately in your dashboard.</p>
131 |                 </div>
132 |               </div>
133 |               <Button variant="outline" className="rounded-xl font-bold uppercase tracking-tight py-6 px-8 border-foreground hover:bg-foreground hover:text-background transition-all">
134 |                 Download Now
135 |               </Button>
136 |             </motion.div>
137 |           </div>
138 | 
139 |           {/* Details Sidebar */}
140 |           <div className="md:col-span-4 space-y-6">
141 |             <motion.div
142 |               initial={{ opacity: 0, x: 20 }}
143 |               animate={{ opacity: 1, x: 0 }}
144 |               transition={{ delay: 0.5 }}
145 |               className="bg-foreground text-background rounded-[2.5rem] p-8"
146 |             >
147 |               <div className="space-y-8">
148 |                 <div>
149 |                   <p className="text-[10px] font-black uppercase tracking-widest text-background/50 mb-2">Order ID</p>
150 |                   <p className="font-black tracking-tight">{orderId}</p>
151 |                 </div>
152 |                 <div>
153 |                   <p className="text-[10px] font-black uppercase tracking-widest text-background/50 mb-2">Order Date</p>
154 |                   <p className="font-black tracking-tight">{orderDate}</p>
155 |                 </div>
156 |                 <div>
157 |                   <p className="text-[10px] font-black uppercase tracking-widest text-background/50 mb-2 flex items-center gap-1">
158 |                     <FiCalendar className="size-3" /> Delivery
159 |                   </p>
160 |                   <p className="font-black tracking-tight text-primary">{deliveryDate}</p>
161 |                 </div>
162 |                 <div>
163 |                   <p className="text-[10px] font-black uppercase tracking-widest text-background/50 mb-2 flex items-center gap-1">
164 |                     <FiTruck className="size-3" /> Method
165 |                   </p>
166 |                   <p className="font-black tracking-tight uppercase">Digital Transfer</p>
167 |                 </div>
168 |               </div>
169 |             </motion.div>
170 | 
171 |             <motion.div
172 |               initial={{ opacity: 0, x: 20 }}
173 |               animate={{ opacity: 1, x: 0 }}
174 |               transition={{ delay: 0.6 }}
175 |               className="p-8 border border-border/40 rounded-[2.5rem] bg-secondary/5"
176 |             >
177 |               <h4 className="font-black uppercase text-xs tracking-widest mb-4">Need Help?</h4>
178 |               <p className="text-xs text-muted-foreground leading-relaxed">
179 |                 Check our FAQ or join our community for quick assistance with your digital assets.
180 |               </p>
181 |             </motion.div>
182 |           </div>
183 |         </div>
184 | 
185 |         <motion.div
186 |           initial={{ opacity: 0, y: 20 }}
187 |           animate={{ opacity: 1, y: 0 }}
188 |           transition={{ delay: 0.7 }}
189 |           className="mt-16 text-center"
190 |         >
191 |           <Link 
192 |             href="/product" 
193 |             className="inline-flex items-center gap-3 text-sm font-black uppercase tracking-widest hover:text-primary transition-colors group"
194 |           >
195 |             <FiArrowRight className="rotate-180 group-hover:-translate-x-2 transition-transform" />
196 |             Back to Marketplace
197 |           </Link>
198 |         </motion.div>
199 |       </div>
200 |     </main>
201 |   );
202 | }
203 |
```

### File: `apps/web/app/product/[id]/page.tsx`

> 203 lines | 9.8 KB

```tsx
  1 | import React from "react";
  2 | import { FiArrowLeft, FiShield, FiTag, FiCpu, FiLayers } from "react-icons/fi";
  3 | import Link from "next/link";
  4 | import {
  5 |   Tooltip,
  6 |   TooltipContent,
  7 |   TooltipProvider,
  8 |   TooltipTrigger,
  9 | } from "@/components/ui/tooltip";
 10 | import { CATEGORIES, MOCK_PRODUCTS } from "@/lib/data";
 11 | import { ProductActions } from "@/components/product-actions";
 12 | import { ReviewSection } from "@/components/review-section";
 13 | import { RecentlyViewedTracker } from "@/components/recently-viewed-tracker";
 14 | 
 15 | export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
 16 |   const { id } = await params;
 17 |   const product = MOCK_PRODUCTS.find((p) => p.id === parseInt(id));
 18 | 
 19 |   if (!product) {
 20 |     return (
 21 |       <div className="min-h-screen flex flex-col items-center justify-center p-6">
 22 |         <h1 className="text-4xl font-black mb-4">Product Not Found</h1>
 23 |         <Link href="/product" className="px-6 py-3 bg-foreground text-background rounded-2xl font-bold">
 24 |           Back to Shop
 25 |         </Link>
 26 |       </div>
 27 |     );
 28 |   }
 29 | 
 30 |   // Related products logic
 31 |   const finalRelated = MOCK_PRODUCTS
 32 |     .filter((p) => p.id !== product.id)
 33 |     .filter((p) => p.category === product.category)
 34 |     .slice(0, 3);
 35 | 
 36 |   return (
 37 |     <main className="min-h-screen bg-background pt-32 pb-20 px-6">
 38 |       <RecentlyViewedTracker productId={product.id} />
 39 |       <div className="container mx-auto max-w-7xl">
 40 |         {/* Navigation */}
 41 |         <div className="mb-12">
 42 |           <Link href="/product" className="group flex items-center gap-2 text-muted-foreground hover:text-foreground font-bold text-xs uppercase tracking-widest transition-colors">
 43 |             <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Collection
 44 |           </Link>
 45 |         </div>
 46 | 
 47 |         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-32">
 48 |           {/* Visual Showcase */}
 49 |           <div className="relative">
 50 |             <div className="aspect-square bg-secondary/20 rounded-[3rem] border border-border/40 flex items-center justify-center relative overflow-hidden group">
 51 |                <span className="text-[12rem] font-black text-foreground/5 select-none transition-transform duration-700 group-hover:scale-110">SR</span>
 52 |                
 53 |                {/* Decorative floating elements */}
 54 |                <div className="absolute top-10 right-10 size-20 rounded-full border border-primary/20 animate-pulse" />
 55 |                <div className="absolute bottom-20 left-10 size-12 rounded-2xl border border-foreground/10 rotate-12" />
 56 |                
 57 |                {product.isSale && (
 58 |                  <div className="absolute top-10 left-10 -rotate-12 group-hover:rotate-0 transition-transform">
 59 |                     <span className="px-6 py-2 bg-red-500 text-white font-black text-sm uppercase tracking-widest rounded-xl shadow-2xl">
 60 |                        Special Offer
 61 |                     </span>
 62 |                  </div>
 63 |                )}
 64 | 
 65 |                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
 66 |             </div>
 67 |             
 68 |             {/* Tech Stack Tags */}
 69 |             <div className="mt-8 flex flex-wrap gap-3">
 70 |                {product.tags?.map((tag, tIdx) => (
 71 |                  <span key={`product-tag-${tag}-${tIdx}`} className="px-4 py-2 rounded-xl bg-secondary text-foreground text-[10px] font-black uppercase tracking-widest border border-border/40 flex items-center gap-2">
 72 |                    <FiCpu className="size-3 text-primary" /> {tag}
 73 |                  </span>
 74 |                ))}
 75 |             </div>
 76 |           </div>
 77 | 
 78 |           {/* Product Info */}
 79 |           <div className="flex flex-col">
 80 |             <div>
 81 |               <div className="flex items-center gap-4 mb-6 flex-wrap">
 82 |                 <TooltipProvider>
 83 |                   <Tooltip>
 84 |                     <TooltipTrigger>
 85 |                       <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest border border-primary/20 cursor-help">
 86 |                         {product.category}
 87 |                       </span>
 88 |                     </TooltipTrigger>
 89 |                     <TooltipContent className="bg-foreground text-background font-bold text-[10px] uppercase tracking-widest p-3">
 90 |                       <p>{CATEGORIES.find(c => c.name === product.category)?.description}</p>
 91 |                     </TooltipContent>
 92 |                   </Tooltip>
 93 |                 </TooltipProvider>
 94 | 
 95 |                 {product.isNew && (
 96 |                   <span className="px-4 py-1.5 rounded-full bg-blue-500 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20">
 97 |                     New Arrival
 98 |                   </span>
 99 |                 )}
100 |                 
101 |                 {product.isSale && (
102 |                   <span className="px-4 py-1.5 rounded-full bg-red-500 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-500/20">
103 |                     Sale -{product.discount}%
104 |                   </span>
105 |                 )}
106 |                 
107 |                 {product.popularity && product.popularity > 110 && (
108 |                   <span className="px-4 py-1.5 rounded-full bg-amber-500 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-amber-500/20">
109 |                     Popular Choice
110 |                   </span>
111 |                 )}
112 | 
113 |                 <span className="text-muted-foreground font-medium text-sm flex items-center gap-1">
114 |                    <FiTag className="size-3" /> Digital License
115 |                 </span>
116 |               </div>
117 |               
118 |               <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-none uppercase">
119 |                 {product.title}
120 |               </h1>
121 | 
122 |               <div className="flex items-baseline gap-4 mb-10 border-b border-border/40 pb-10">
123 |                 <TooltipProvider>
124 |                   <Tooltip>
125 |                     <TooltipTrigger>
126 |                       <span className="text-6xl font-black tracking-tighter text-foreground cursor-help">
127 |                         ${product.price}
128 |                       </span>
129 |                     </TooltipTrigger>
130 |                     <TooltipContent className="bg-foreground text-background font-bold text-[10px] uppercase tracking-widest p-4">
131 |                       <p>Standard Digital License. Includes source code and lifetime updates.</p>
132 |                     </TooltipContent>
133 |                   </Tooltip>
134 |                 </TooltipProvider>
135 |                 <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">USD One-Time Payment</span>
136 |               </div>
137 |             </div>
138 | 
139 |             <div className="space-y-12">
140 |               <div className="space-y-6">
141 |                 <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Overview</h3>
142 |                 <p className="text-xl text-muted-foreground leading-relaxed font-medium">
143 |                   {product.description}
144 |                 </p>
145 |               </div>
146 | 
147 |               <div className="space-y-6">
148 |                 <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Premium Features</h3>
149 |                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
150 |                   {product.features?.map((feature, fIdx) => (
151 |                     <div key={`feat-${feature}-${fIdx}`} className="flex items-center gap-3 p-4 rounded-2xl bg-secondary/40 border border-border/20 group hover:border-primary/40 transition-colors">
152 |                       <div className="size-8 rounded-xl bg-background flex items-center justify-center text-primary border border-border/40 group-hover:bg-primary group-hover:text-background transition-colors">
153 |                         <FiLayers className="size-4" />
154 |                       </div>
155 |                       <span className="font-bold text-sm">{feature}</span>
156 |                     </div>
157 |                   ))}
158 |                 </div>
159 |               </div>
160 | 
161 |               <ProductActions productId={product.id} />
162 |             </div>
163 |           </div>
164 |         </div>
165 | 
166 |         <ReviewSection productId={product.id} />
167 | 
168 |         {/* Related Products */}
169 |         <section className="border-t border-border/40 pt-20">
170 |           <div className="flex justify-between items-end mb-12">
171 |              <div>
172 |                 <h2 className="text-3xl font-black tracking-tighter uppercase mb-2">Related Assets</h2>
173 |                 <p className="text-muted-foreground font-medium">Complement your project with these hand-picked assets.</p>
174 |              </div>
175 |              <Link href="/product" className="hidden sm:flex items-center gap-2 font-bold text-xs uppercase tracking-widest hover:text-primary transition-colors">
176 |                Explore All <FiLayers className="size-4" />
177 |              </Link>
178 |           </div>
179 | 
180 |           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
181 |             {finalRelated.map((p) => (
182 |               <Link
183 |                 key={`related-product-${p.id}`}
184 |                 href={`/product/${p.id}`}
185 |                 className="group p-8 border border-border/40 rounded-[2.5rem] bg-secondary/5 hover:bg-background transition-all hover:shadow-xl hover:border-primary/20"
186 |               >
187 |                 <div className="aspect-[4/3] bg-card rounded-2xl flex items-center justify-center text-foreground/5 font-black text-4xl mb-6 group-hover:text-primary/5 transition-colors">
188 |                   SR
189 |                 </div>
190 |                 <div className="flex justify-between items-start gap-4 mb-4">
191 |                   <h4 className="font-bold text-lg tracking-tight group-hover:text-primary transition-colors">{p.title}</h4>
192 |                   <span className="font-black text-xl">${p.price}</span>
193 |                 </div>
194 |                 <p className="text-muted-foreground text-xs font-medium line-clamp-2">{p.description}</p>
195 |               </Link>
196 |             ))}
197 |           </div>
198 |         </section>
199 |       </div>
200 |     </main>
201 |   );
202 | }
203 |
```

### File: `apps/web/app/product/page.tsx`

> 81 lines | 3.3 KB

```tsx
 1 | import React, { Suspense } from "react";
 2 | import { MOCK_PRODUCTS } from "@/lib/data";
 3 | import { ProductFilterSidebar } from "@/components/product-filter-sidebar";
 4 | import { ProductSearchSort } from "@/components/product-search-sort";
 5 | import { ProductList } from "@/components/product-list";
 6 | import { RecentlyViewedList } from "@/components/recently-viewed-list";
 7 | import { SkeletonCard } from "@/components/skeleton-card";
 8 | 
 9 | const ITEMS_PER_PAGE = 6;
10 | 
11 | export default async function ProductPage({
12 |   searchParams,
13 | }: {
14 |   searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
15 | }) {
16 |   const params = await searchParams;
17 |   const selectedCategory = (params.category as string) || "All";
18 |   const selectedSubcategory = (params.subcategory as string) || "All";
19 |   const sortBy = (params.sort as string) || "newest";
20 |   const searchQuery = (params.q as string) || "";
21 |   const currentPage = parseInt((params.page as string) || "1");
22 | 
23 |   // Filtering Logic
24 |   const filteredProducts = MOCK_PRODUCTS.filter((product) => {
25 |     if (selectedCategory !== "All" && product.category !== selectedCategory) return false;
26 |     if (selectedCategory === "Website" && selectedSubcategory !== "All" && product.subcategory !== selectedSubcategory) return false;
27 |     if (searchQuery) {
28 |       const query = searchQuery.toLowerCase();
29 |       if (!product.title.toLowerCase().includes(query) && 
30 |           !product.description.toLowerCase().includes(query) &&
31 |           !product.tags?.some(tag => tag.toLowerCase().includes(query))) {
32 |         return false;
33 |       }
34 |     }
35 |     return true;
36 |   });
37 | 
38 |   // Sorting Logic
39 |   const sortedProducts = [...filteredProducts].sort((a, b) => {
40 |     if (sortBy === "price_asc") return a.price - b.price;
41 |     if (sortBy === "price_desc") return b.price - a.price;
42 |     if (sortBy === "popularity") return (b as any).popularity - (a as any).popularity;
43 |     if (sortBy === "newest") return new Date(b.date).getTime() - new Date(a.date).getTime();
44 |     return 0;
45 |   });
46 | 
47 |   const totalPages = Math.ceil(sortedProducts.length / ITEMS_PER_PAGE);
48 |   const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
49 |   const paginatedProducts = sortedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
50 | 
51 |   return (
52 |     <main className="relative w-full min-h-screen bg-background flex flex-col pt-24 px-4 sm:px-6 lg:px-8 pb-20 selection:bg-foreground selection:text-background overflow-hidden">
53 |       <div className="container mx-auto max-w-7xl">
54 |         <Suspense fallback={<div className="h-20 w-full bg-secondary/10 animate-pulse rounded-full mb-12" />}>
55 |           <ProductSearchSort />
56 |         </Suspense>
57 | 
58 |         <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
59 |           <Suspense fallback={<div className="w-64 h-[500px] bg-secondary/5 animate-pulse rounded-[2rem]" />}>
60 |             <ProductFilterSidebar />
61 |           </Suspense>
62 | 
63 |           <Suspense fallback={
64 |             <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
65 |               {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
66 |             </div>
67 |           }>
68 |             <ProductList 
69 |               products={paginatedProducts} 
70 |               currentPage={currentPage} 
71 |               totalPages={totalPages} 
72 |             />
73 |           </Suspense>
74 |         </div>
75 | 
76 |         <RecentlyViewedList />
77 |       </div>
78 |     </main>
79 |   );
80 | }
81 |
```

### File: `apps/web/app/profile/page.tsx`

> 334 lines | 15.6 KB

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
 16 |   ArrowLeft
 17 | } from "lucide-react";
 18 | import { useAuth } from "@/lib/auth-provider";
 19 | import { Button } from "@/components/ui/button";
 20 | import { cn, formatDate, formatCurrency } from "@/lib/utils";
 21 | import Image from "next/image";
 22 | import Link from "next/link";
 23 | 
 24 | // Mock data for initial UI - will be replaced with real Supabase calls later
 25 | const MOCK_ORDERS = [
 26 |   {
 27 |     id: "ORD-7291",
 28 |     date: "2026-04-12",
 29 |     amount: 149.00,
 30 |     status: "Completed",
 31 |     items: ["AI Content Pack Pro", "React Dashboard Template"]
 32 |   },
 33 |   {
 34 |     id: "ORD-6820",
 35 |     date: "2026-03-28",
 36 |     amount: 59.00,
 37 |     status: "Completed",
 38 |     items: ["Custom Icon Set"]
 39 |   }
 40 | ];
 41 | 
 42 | export default function ProfilePage() {
 43 |   const { user, profile, role, signOut, isLoading } = useAuth();
 44 |   const [activeTab, setActiveTab] = useState("overview");
 45 | 
 46 |   if (isLoading) {
 47 |     return (
 48 |       <div className="min-h-screen flex items-center justify-center">
 49 |         <motion.div 
 50 |           animate={{ rotate: 360 }}
 51 |           transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
 52 |           className="size-8 border-b-2 border-primary rounded-full"
 53 |         />
 54 |       </div>
 55 |     );
 56 |   }
 57 | 
 58 |   if (!user) {
 59 |     return (
 60 |       <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
 61 |         <div className="size-20 rounded-3xl bg-secondary/20 flex items-center justify-center mb-6">
 62 |           <Shield className="size-10 text-muted-foreground" />
 63 |         </div>
 64 |         <h1 className="text-3xl font-black tracking-tighter uppercase mb-2">Access Denied</h1>
 65 |         <p className="text-muted-foreground mb-8 max-w-sm">Please sign in to view your profile and purchase history.</p>
 66 |         <Link href="/login">
 67 |           <Button className="rounded-xl px-8 h-12 font-bold uppercase tracking-widest gap-2">
 68 |             Sign In <ArrowRight className="size-4" />
 69 |           </Button>
 70 |         </Link>
 71 |       </div>
 72 |     );
 73 |   }
 74 | 
 75 |   return (
 76 |     <main className="min-h-screen bg-background pt-32 pb-20">
 77 |       <div className="container mx-auto px-4 md:px-6">
 78 |         <motion.div
 79 |           initial={{ opacity: 0, x: -10 }}
 80 |           animate={{ opacity: 1, x: 0 }}
 81 |           className="mb-8"
 82 |         >
 83 |           <Link 
 84 |             href="/" 
 85 |             className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors group"
 86 |           >
 87 |             <ArrowLeft className="size-4 group-hover:-translate-x-1 transition-transform" />
 88 |             Back to Marketplace
 89 |           </Link>
 90 |         </motion.div>
 91 |         
 92 |         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
 93 |           
 94 |           {/* Sidebar / User Info */}
 95 |           <motion.div 
 96 |             initial={{ opacity: 0, x: -20 }}
 97 |             animate={{ opacity: 1, x: 0 }}
 98 |             className="lg:col-span-4 space-y-6"
 99 |           >
100 |             <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 shadow-xl">
101 |               <div className="flex flex-col items-center text-center mb-8">
102 |                 <div className="relative mb-4">
103 |                   <div className="size-24 rounded-3xl bg-primary/10 flex items-center justify-center overflow-hidden border-2 border-primary/20">
104 |                     {profile?.avatar_url ? (
105 |                       <Image 
106 |                         src={profile.avatar_url} 
107 |                         alt={profile.full_name || 'User'} 
108 |                         width={96} 
109 |                         height={96}
110 |                         className="object-cover"
111 |                       />
112 |                     ) : (
113 |                       <User className="size-10 text-primary" />
114 |                     )}
115 |                   </div>
116 |                   {role === 'admin' && (
117 |                     <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
118 |                       Admin
119 |                     </div>
120 |                   )}
121 |                 </div>
122 |                 <h2 className="text-2xl font-black tracking-tighter uppercase mb-1">
123 |                   {profile?.full_name || "New Explorer"}
124 |                 </h2>
125 |                 <p className="text-sm text-muted-foreground font-medium flex items-center gap-1.5">
126 |                   <Mail className="size-3" /> {user.email}
127 |                 </p>
128 |                 <p className="text-[10px] text-muted-foreground/60 font-bold uppercase tracking-widest mt-4">
129 |                   Joined {formatDate(profile?.created_at || new Date().toISOString())}
130 |                 </p>
131 |               </div>
132 | 
133 |               <nav className="space-y-1">
134 |                 {[
135 |                   { id: "overview", label: "Overview", icon: User },
136 |                   { id: "orders", label: "Purchase History", icon: ShoppingBag },
137 |                   { id: "settings", label: "Account Settings", icon: Settings },
138 |                 ].map((tab) => (
139 |                   <button
140 |                     key={tab.id}
141 |                     onClick={() => setActiveTab(tab.id)}
142 |                     className={cn(
143 |                       "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
144 |                       activeTab === tab.id 
145 |                         ? "bg-primary text-primary-foreground shadow-md"
146 |                         : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
147 |                     )}
148 |                   >
149 |                     <tab.icon className="size-4" />
150 |                     {tab.label}
151 |                   </button>
152 |                 ))}
153 |                 <button 
154 |                   onClick={() => signOut()}
155 |                   className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-destructive hover:bg-destructive/10 transition-all mt-4"
156 |                 >
157 |                   <LogOut className="size-4" />
158 |                   Logout
159 |                 </button>
160 |               </nav>
161 |             </div>
162 | 
163 |             {role === 'admin' && (
164 |               <Link href="/admin" className="block">
165 |                 <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 hover:bg-primary/10 transition-colors group">
166 |                   <div className="flex items-center justify-between mb-2">
167 |                     <Shield className="size-5 text-primary" />
168 |                     <ExternalLink className="size-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
169 |                   </div>
170 |                   <h3 className="font-black text-sm uppercase tracking-widest text-primary">Admin Dashboard</h3>
171 |                   <p className="text-xs text-primary/70 mt-1">Manage products, orders, and users.</p>
172 |                 </div>
173 |               </Link>
174 |             )}
175 |           </motion.div>
176 | 
177 |           {/* Main Content Area */}
178 |           <motion.div 
179 |             key={activeTab}
180 |             initial={{ opacity: 0, y: 20 }}
181 |             animate={{ opacity: 1, y: 0 }}
182 |             className="lg:col-span-8"
183 |           >
184 |             {activeTab === "overview" && (
185 |               <div className="space-y-8">
186 |                 <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
187 |                   <h3 className="text-xl font-black uppercase tracking-tighter mb-6">Profile Overview</h3>
188 |                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
189 |                     <div className="p-6 rounded-2xl bg-secondary/20 border border-border/20">
190 |                       <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Full Name</p>
191 |                       <p className="font-bold">{profile?.full_name || "Not set"}</p>
192 |                     </div>
193 |                     <div className="p-6 rounded-2xl bg-secondary/20 border border-border/20">
194 |                       <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Email Address</p>
195 |                       <p className="font-bold">{user.email}</p>
196 |                     </div>
197 |                   </div>
198 |                 </div>
199 | 
200 |                 <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
201 |                   <div className="flex items-center justify-between mb-6">
202 |                     <h3 className="text-xl font-black uppercase tracking-tighter">Recent Orders</h3>
203 |                     <button 
204 |                       onClick={() => setActiveTab("orders")}
205 |                       className="text-xs font-black uppercase tracking-widest text-primary hover:underline"
206 |                     >
207 |                       View All
208 |                     </button>
209 |                   </div>
210 |                   <div className="space-y-4">
211 |                     {MOCK_ORDERS.length > 0 ? (
212 |                       MOCK_ORDERS.map((order) => (
213 |                         <div key={order.id} className="flex items-center justify-between p-4 rounded-2xl border border-border/40 hover:bg-secondary/10 transition-colors">
214 |                           <div className="flex items-center gap-4">
215 |                             <div className="size-10 rounded-xl bg-secondary/40 flex items-center justify-center">
216 |                               <Package className="size-5 text-muted-foreground" />
217 |                             </div>
218 |                             <div>
219 |                               <p className="text-sm font-bold">{order.id}</p>
220 |                               <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{formatDate(order.date)}</p>
221 |                             </div>
222 |                           </div>
223 |                           <div className="text-right">
224 |                             <p className="text-sm font-black">{formatCurrency(order.amount)}</p>
225 |                             <span className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600">
226 |                               {order.status}
227 |                             </span>
228 |                           </div>
229 |                         </div>
230 |                       ))
231 |                     ) : (
232 |                       <div className="text-center py-10 opacity-50">
233 |                         <ShoppingBag className="size-10 mx-auto mb-2 opacity-20" />
234 |                         <p className="text-sm font-bold">No orders yet</p>
235 |                       </div>
236 |                     )}
237 |                   </div>
238 |                 </div>
239 |               </div>
240 |             )}
241 | 
242 |             {activeTab === "orders" && (
243 |               <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
244 |                 <h3 className="text-xl font-black uppercase tracking-tighter mb-8">Full Purchase History</h3>
245 |                 <div className="space-y-6">
246 |                   {MOCK_ORDERS.map((order) => (
247 |                     <div key={order.id} className="p-6 rounded-[1.5rem] border border-border/40 space-y-4">
248 |                       <div className="flex items-center justify-between">
249 |                         <div>
250 |                           <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">Order ID</p>
251 |                           <p className="font-black text-lg">{order.id}</p>
252 |                         </div>
253 |                         <div className="text-right">
254 |                           <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">Date</p>
255 |                           <p className="font-bold">{formatDate(order.date)}</p>
256 |                         </div>
257 |                       </div>
258 |                       <div className="py-4 border-y border-border/40">
259 |                         <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">Items Purchased</p>
260 |                         <div className="space-y-2">
261 |                           {order.items.map((item, i) => (
262 |                             <div key={i} className="flex items-center gap-2 text-sm font-medium">
263 |                               <div className="size-1.5 rounded-full bg-primary" />
264 |                               {item}
265 |                             </div>
266 |                           ))}
267 |                         </div>
268 |                       </div>
269 |                       <div className="flex items-center justify-between pt-2">
270 |                         <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-[10px] font-black uppercase tracking-widest">
271 |                           {order.status}
272 |                         </span>
273 |                         <div className="flex items-center gap-4">
274 |                           <p className="text-lg font-black">{formatCurrency(order.amount)}</p>
275 |                           <Button variant="outline" size="sm" className="rounded-xl font-bold uppercase tracking-tighter text-[10px] h-9">
276 |                             Invoice
277 |                           </Button>
278 |                         </div>
279 |                       </div>
280 |                     </div>
281 |                   ))}
282 |                 </div>
283 |               </div>
284 |             )}
285 | 
286 |             {activeTab === "settings" && (
287 |               <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl space-y-10">
288 |                 <div>
289 |                   <h3 className="text-xl font-black uppercase tracking-tighter mb-6">Security Settings</h3>
290 |                   <div className="p-6 rounded-2xl bg-secondary/10 border border-border/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
291 |                     <div className="flex items-center gap-4">
292 |                       <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center">
293 |                         <Lock className="size-6 text-primary" />
294 |                       </div>
295 |                       <div>
296 |                         <p className="font-bold">Password Management</p>
297 |                         <p className="text-xs text-muted-foreground">Request a password reset link to your email.</p>
298 |                       </div>
299 |                     </div>
300 |                     <Link href="/login?message=Check your email to reset your password">
301 |                       <Button 
302 |                         variant="outline" 
303 |                         className="rounded-xl font-black uppercase tracking-widest text-[10px] px-6"
304 |                       >
305 |                         Change Password
306 |                       </Button>
307 |                     </Link>
308 |                   </div>
309 |                 </div>
310 | 
311 |                 <div>
312 |                   <h3 className="text-xl font-black uppercase tracking-tighter mb-6">Danger Zone</h3>
313 |                   <div className="p-6 rounded-2xl bg-destructive/5 border border-destructive/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
314 |                     <div>
315 |                       <p className="font-bold text-destructive">Delete Account</p>
316 |                       <p className="text-xs text-muted-foreground">Permanently remove your account and all purchase history.</p>
317 |                     </div>
318 |                     <Button 
319 |                       variant="destructive" 
320 |                       className="rounded-xl font-black uppercase tracking-widest text-[10px] px-6"
321 |                     >
322 |                       Delete Forever
323 |                     </Button>
324 |                   </div>
325 |                 </div>
326 |               </div>
327 |             )}
328 |           </motion.div>
329 |         </div>
330 |       </div>
331 |     </main>
332 |   );
333 | }
334 |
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

> 118 lines | 6.1 KB

```tsx
  1 | "use client";
  2 | 
  3 | import React from "react";
  4 | import { motion, AnimatePresence } from "motion/react";
  5 | import { FiHeart, FiArrowLeft, FiShoppingCart, FiTrash2, FiExternalLink } from "react-icons/fi";
  6 | import Link from "next/link";
  7 | import { MOCK_PRODUCTS } from "@/lib/data";
  8 | import { useWishlist } from "@/lib/wishlist-context";
  9 | import { Button, buttonVariants } from "@/components/ui/button";
 10 | import { cn } from "@/lib/utils";
 11 | 
 12 | export default function WishlistPage() {
 13 |   const { wishlist, toggleWishlist } = useWishlist();
 14 |   
 15 |   const wishlistItems = MOCK_PRODUCTS.filter((p) => wishlist.includes(p.id));
 16 | 
 17 |   return (
 18 |     <main className="min-h-screen bg-background pt-32 pb-20 px-6">
 19 |       <div className="container mx-auto max-w-7xl">
 20 |         <motion.div
 21 |            initial={{ opacity: 0, x: -10 }}
 22 |            animate={{ opacity: 1, x: 0 }}
 23 |            className="mb-12"
 24 |         >
 25 |           <Link href="/product" className="group flex items-center gap-2 text-muted-foreground hover:text-foreground font-bold text-xs uppercase tracking-widest transition-colors">
 26 |             <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Continue Shopping
 27 |           </Link>
 28 |         </motion.div>
 29 | 
 30 |         <header className="mb-20">
 31 |           <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none mb-4">
 32 |             Saved <span className="text-muted-foreground">Assets.</span>
 33 |           </h1>
 34 |           <p className="text-xl text-muted-foreground font-medium max-w-2xl">
 35 |             Everything you need for your next breakthrough project, saved and ready for launch.
 36 |           </p>
 37 |         </header>
 38 | 
 39 |         {wishlistItems.length === 0 ? (
 40 |           <motion.div 
 41 |             initial={{ opacity: 0, y: 20 }}
 42 |             animate={{ opacity: 1, y: 0 }}
 43 |             className="py-32 text-center bg-secondary/10 border border-border/40 border-dashed rounded-[3rem]"
 44 |           >
 45 |             <div className="size-24 rounded-full bg-secondary/30 flex items-center justify-center mx-auto mb-8">
 46 |               <FiHeart className="size-10 text-muted-foreground" />
 47 |             </div>
 48 |             <h3 className="text-3xl font-black tracking-tighter mb-4 uppercase">Your wishlist is empty</h3>
 49 |             <p className="text-muted-foreground font-medium mb-12 max-w-sm mx-auto">
 50 |               Save the tools that catch your eye and come back to them when you&apos;re ready to build.
 51 |             </p>
 52 |             <Link href="/product" className={cn(buttonVariants(), "h-16 px-10 rounded-2xl font-black uppercase tracking-tight text-lg")}>
 53 |               Find Your Assets
 54 |             </Link>
 55 |           </motion.div>
 56 |         ) : (
 57 |           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
 58 |             <AnimatePresence mode="popLayout">
 59 |               {wishlistItems.map((product) => (
 60 |                 <motion.div
 61 |                   key={`wishlist-product-${product.id}`}
 62 |                   layout
 63 |                   initial={{ opacity: 0, scale: 0.9 }}
 64 |                   animate={{ opacity: 1, scale: 1 }}
 65 |                   exit={{ opacity: 0, scale: 0.9 }}
 66 |                   className="group relative border border-border/40 bg-card rounded-[2.5rem] overflow-hidden hover:border-primary/20 transition-all duration-500 flex flex-col hover:shadow-2xl"
 67 |                 >
 68 |                   <div className="aspect-video bg-secondary/20 relative flex items-center justify-center">
 69 |                     <span className="text-6xl font-black text-foreground/5 group-hover:text-primary/10 transition-colors select-none uppercase">SR</span>
 70 |                     <button 
 71 |                       onClick={() => toggleWishlist(product.id)}
 72 |                       className="absolute top-4 right-4 size-12 rounded-2xl bg-background/80 backdrop-blur-md border border-border/40 flex items-center justify-center text-red-500 shadow-lg hover:scale-110 active:scale-95 transition-all"
 73 |                     >
 74 |                       <FiHeart className="size-5 fill-current" />
 75 |                     </button>
 76 |                     <div className="absolute top-4 left-4">
 77 |                       <span className="px-3 py-1 rounded-full bg-background/80 backdrop-blur-md border border-border/40 text-[10px] font-bold uppercase tracking-widest">{product.category}</span>
 78 |                     </div>
 79 |                   </div>
 80 | 
 81 |                   <div className="p-10 flex flex-col flex-1">
 82 |                     <h3 className="font-black text-2xl tracking-tighter mb-2 leading-tight group-hover:text-primary transition-colors">{product.title}</h3>
 83 |                     <p className="text-muted-foreground text-sm font-medium leading-relaxed mb-8 line-clamp-2">{product.description}</p>
 84 |                     
 85 |                     <div className="mt-auto space-y-4">
 86 |                       <div className="flex items-center justify-between">
 87 |                         <span className="text-3xl font-black tracking-tighter">${product.price}</span>
 88 |                         <div className="flex gap-2">
 89 |                            <Link 
 90 |                             href={`/product/${product.id}`}
 91 |                             className={cn(buttonVariants({ variant: "outline", size: "icon" }), "size-12 rounded-2xl")}
 92 |                            >
 93 |                             <FiExternalLink className="size-5" />
 94 |                            </Link>
 95 |                            <Button className="h-12 px-6 rounded-2xl font-bold uppercase text-xs">
 96 |                              <FiShoppingCart className="mr-2" /> Add to Cart
 97 |                            </Button>
 98 |                         </div>
 99 |                       </div>
100 |                       <Button 
101 |                         variant="ghost" 
102 |                         onClick={() => toggleWishlist(product.id)}
103 |                         className="w-full text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl py-6 font-bold uppercase text-[10px] tracking-widest gap-2"
104 |                       >
105 |                         <FiTrash2 className="size-4" /> Remove from Wishlist
106 |                       </Button>
107 |                     </div>
108 |                   </div>
109 |                 </motion.div>
110 |               ))}
111 |             </AnimatePresence>
112 |           </div>
113 |         )}
114 |       </div>
115 |     </main>
116 |   );
117 | }
118 |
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

> 49 lines | 1.8 KB

```tsx
 1 | import type {Metadata} from 'next';
 2 | import './globals.css';
 3 | import { Navbar } from '@/components/navbar';
 4 | import { Geist } from "next/font/google";
 5 | import { cn } from "@/lib/utils";
 6 | 
 7 | import { ThemeProvider } from '@/components/theme-provider';
 8 | import { AuthProvider } from '@/lib/auth-provider';
 9 | import { WishlistProvider } from '@/lib/wishlist-context';
10 | import { UserProvider } from '@/lib/user-context';
11 | import { TooltipProvider } from '@/components/ui/tooltip';
12 | import { CartProvider } from '@/lib/cart-context';
13 | import { CookieConsent } from '@/components/cookie-consent';
14 | import { Footer } from '@/components/footer';
15 | 
16 | const geist = Geist({subsets:['latin'],variable:'--font-sans'});
17 | 
18 | export const metadata: Metadata = {
19 |   title: 'Solo Risk Digital Shop',
20 |   description: 'Premium digital assets and custom software solutions.',
21 | };
22 | 
23 | export default function RootLayout({children}: {children: React.ReactNode}) {
24 |   return (
25 |     <html lang="en" className={cn("font-sans", geist.variable)} suppressHydrationWarning>
26 |       <body suppressHydrationWarning className="antialiased">
27 |         <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
28 |           <AuthProvider>
29 |             <TooltipProvider>
30 |               <WishlistProvider>
31 |                 <UserProvider>
32 |                   <CartProvider>
33 |                     <Navbar />
34 |                     <div className="flex flex-col min-h-screen">
35 |                       {children}
36 |                     </div>
37 |                     <Footer />
38 |                     <CookieConsent />
39 |                   </CartProvider>
40 |                 </UserProvider>
41 |               </WishlistProvider>
42 |             </TooltipProvider>
43 |           </AuthProvider>
44 |         </ThemeProvider>
45 |       </body>
46 |     </html>
47 |   );
48 | }
49 |
```

### File: `apps/web/app/page.tsx`

> 83 lines | 3.6 KB

```tsx
 1 | import React from "react";
 2 | import { FiArrowRight, FiStar, FiClock } from "react-icons/fi";
 3 | import Link from "next/link";
 4 | import { MOCK_PRODUCTS } from "@/lib/data";
 5 | import { HomeHero } from "@/components/home-hero";
 6 | import { ProductCard } from "@/components/product-card";
 7 | import { FeatureGrid } from "@/components/feature-grid";
 8 | 
 9 | export default function Home() {
10 |   // Get products
11 |   const topSellers = [...MOCK_PRODUCTS]
12 |     .sort((a, b) => b.popularity - a.popularity)
13 |     .slice(0, 3);
14 | 
15 |   const recentlyAdded = [...MOCK_PRODUCTS]
16 |     .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
17 |     .slice(0, 3);
18 | 
19 |   return (
20 |     <main className="relative w-full flex flex-col pt-16 overflow-hidden">
21 |       {/* Background Decorative Elements */}
22 |       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent -z-10 pointer-events-none" />
23 | 
24 |       <HomeHero />
25 | 
26 |       {/* Featured Collections */}
27 |       <section className="py-32 px-6">
28 |         <div className="container mx-auto max-w-7xl">
29 |           {/* Top Sellers */}
30 |           <div className="mb-32">
31 |             <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
32 |               <div>
33 |                 <div className="flex items-center gap-3 text-primary mb-4">
34 |                   <FiStar className="size-6" />
35 |                   <span className="text-xs font-black uppercase tracking-[0.3em]">Market Favorites</span>
36 |                 </div>
37 |                 <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">
38 |                   Top <span className="text-muted-foreground">Sellers.</span>
39 |                 </h2>
40 |               </div>
41 |               <Link href="/product?sort=popularity" className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors">
42 |                 View All <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
43 |               </Link>
44 |             </div>
45 | 
46 |             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
47 |               {topSellers.map((product, idx) => (
48 |                 <ProductCard key={`top-${product.id}`} product={product} delay={idx * 0.1} />
49 |               ))}
50 |             </div>
51 |           </div>
52 | 
53 |           {/* Recently Added */}
54 |           <div>
55 |             <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
56 |               <div>
57 |                 <div className="flex items-center gap-3 text-primary mb-4">
58 |                   <FiClock className="size-6" />
59 |                   <span className="text-xs font-black uppercase tracking-[0.3em]">Just Landed</span>
60 |                 </div>
61 |                 <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">
62 |                   Newly <span className="text-muted-foreground">Added.</span>
63 |                 </h2>
64 |               </div>
65 |               <Link href="/product?sort=newest" className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors">
66 |                 View All <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
67 |               </Link>
68 |             </div>
69 | 
70 |             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
71 |               {recentlyAdded.map((product, idx) => (
72 |                 <ProductCard key={`recent-${product.id}`} product={product} delay={idx * 0.1} />
73 |               ))}
74 |             </div>
75 |           </div>
76 |         </div>
77 |       </section>
78 | 
79 |       <FeatureGrid />
80 |     </main>
81 |   );
82 | }
83 |
```

### File: `apps/web/components/ui/button.tsx`

> 59 lines | 3.1 KB

```tsx
 1 | import { Button as ButtonPrimitive } from "@base-ui/react/button"
 2 | import { cva, type VariantProps } from "class-variance-authority"
 3 | 
 4 | import { cn } from "@/lib/utils"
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

> 91 lines | 3.3 KB

```tsx
 1 | 'use client';
 2 | 
 3 | import React, { useState, useEffect } from 'react';
 4 | import { motion, AnimatePresence } from 'motion/react';
 5 | import { Info, X } from 'lucide-react';
 6 | import { Button } from '@/components/ui/button';
 7 | 
 8 | export function CookieConsent() {
 9 |   const [isVisible, setIsVisible] = useState(false);
10 | 
11 |   useEffect(() => {
12 |     // Check if user has already made a choice
13 |     const consent = localStorage.getItem('cookie-consent');
14 |     if (!consent) {
15 |       // Delay showing the banner for a better UX
16 |       const timer = setTimeout(() => {
17 |         setIsVisible(true);
18 |       }, 2000);
19 |       return () => clearTimeout(timer);
20 |     }
21 |   }, []);
22 | 
23 |   const handleAccept = () => {
24 |     localStorage.setItem('cookie-consent', 'accepted');
25 |     setIsVisible(false);
26 |   };
27 | 
28 |   const handleDecline = () => {
29 |     localStorage.setItem('cookie-consent', 'declined');
30 |     setIsVisible(false);
31 |   };
32 | 
33 |   if (!isVisible) return null;
34 | 
35 |   return (
36 |     <AnimatePresence>
37 |       {isVisible && (
38 |         <motion.div
39 |           initial={{ y: 100, opacity: 0 }}
40 |           animate={{ y: 0, opacity: 1 }}
41 |           exit={{ y: 100, opacity: 0 }}
42 |           transition={{ type: 'spring', damping: 20, stiffness: 100 }}
43 |           className="fixed bottom-6 left-6 right-6 z-[100] md:left-auto md:max-w-md"
44 |         >
45 |           <div className="bg-background/80 backdrop-blur-xl border border-border/40 p-6 rounded-[2rem] shadow-2xl overflow-hidden relative group">
46 |             {/* Background design elements */}
47 |             <div className="absolute -top-10 -right-10 size-32 bg-primary/5 rounded-full blur-3xl transition-transform group-hover:scale-150 duration-700" />
48 |             
49 |             <div className="relative flex flex-col gap-4">
50 |               <div className="flex items-start justify-between gap-4">
51 |                 <div className="p-3 rounded-2xl bg-primary/10 text-primary">
52 |                   <Info className="size-5" />
53 |                 </div>
54 |                 <button 
55 |                   onClick={handleDecline}
56 |                   className="p-2 hover:bg-secondary rounded-xl transition-colors text-muted-foreground"
57 |                 >
58 |                   <X className="size-4" />
59 |                 </button>
60 |               </div>
61 | 
62 |               <div className="space-y-2">
63 |                 <h3 className="font-black uppercase tracking-tight text-sm">Cookie Policy</h3>
64 |                 <p className="text-xs text-muted-foreground leading-relaxed">
65 |                   We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking &quot;Accept All&quot;, you consent to our use of cookies.
66 |                 </p>
67 |               </div>
68 | 
69 |               <div className="flex flex-col sm:flex-row gap-3 pt-2">
70 |                 <Button 
71 |                   onClick={handleAccept}
72 |                   className="flex-1 rounded-xl bg-foreground text-background font-black uppercase tracking-tighter text-[10px] h-11"
73 |                 >
74 |                   Accept All
75 |                 </Button>
76 |                 <Button 
77 |                   variant="outline"
78 |                   onClick={handleDecline}
79 |                   className="flex-1 rounded-xl border-border/40 text-[10px] font-black uppercase tracking-tighter h-11"
80 |                 >
81 |                   Reject Non-Essential
82 |                 </Button>
83 |               </div>
84 |             </div>
85 |           </div>
86 |         </motion.div>
87 |       )}
88 |     </AnimatePresence>
89 |   );
90 | }
91 |
```

### File: `apps/web/components/expertise-card.tsx`

> 52 lines | 2.0 KB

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

> 56 lines | 3.5 KB

```tsx
 1 | import React from "react";
 2 | import Link from "next/link";
 3 | import { FaInstagram, FaFacebook, FaYoutube, FaThreads } from "react-icons/fa6";
 4 | 
 5 | export function Footer() {
 6 |   return (
 7 |     <footer className="py-20 border-t border-border/40 bg-background">
 8 |       <div className="container mx-auto px-6">
 9 |         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
10 |           <div>
11 |             <div className="text-2xl font-black tracking-tighter mb-2">SOLO RISK</div>
12 |             <p className="text-muted-foreground text-sm font-medium">Engineering the future of digital commerce.</p>
13 |           </div>
14 |           <div className="grid grid-cols-2 sm:grid-cols-3 gap-10">
15 |             <div className="flex flex-col gap-3">
16 |               <span className="text-xs font-bold uppercase tracking-widest text-foreground/40 text-nowrap">Explore</span>
17 |               <Link href="/product" className="text-sm font-semibold hover:text-primary transition-colors">Products</Link>
18 |               <Link href="/solution" className="text-sm font-semibold hover:text-primary transition-colors">Solutions</Link>
19 |             </div>
20 |             <div className="flex flex-col gap-3">
21 |               <span className="text-xs font-bold uppercase tracking-widest text-foreground/40 text-nowrap">Company</span>
22 |               <Link href="/about" className="text-sm font-semibold hover:text-primary transition-colors">About Us</Link>
23 |               <Link href="/ai-content" className="text-sm font-semibold hover:text-primary transition-colors">Ai Content</Link>
24 |             </div>
25 |             <div className="flex flex-col gap-3">
26 |               <span className="text-xs font-bold uppercase tracking-widest text-foreground/40 text-nowrap">Connect</span>
27 |               <a href="mailto:solorisk.business@gmail.com" className="text-sm font-semibold hover:text-primary transition-colors break-all">solorisk.business@gmail.com</a>
28 |               <div className="flex gap-4 mt-2">
29 |                 <a href="https://www.instagram.com/solo.risk?igsh=dTdrbHd6NjBpbm5p" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
30 |                   <FaInstagram className="size-5" />
31 |                 </a>
32 |                 <a href="https://www.threads.com/@solo.risk" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
33 |                   <FaThreads className="size-5" />
34 |                 </a>
35 |                 <a href="https://youtube.com/@solo-risk?si=O_3oXIMwe6u4cyjN" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
36 |                   <FaYoutube className="size-5" />
37 |                 </a>
38 |                 <a href="https://www.facebook.com/share/19s5NiPmWf/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
39 |                   <FaFacebook className="size-5" />
40 |                 </a>
41 |               </div>
42 |             </div>
43 |           </div>
44 |         </div>
45 |         <div className="mt-20 pt-10 border-t border-border/20 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
46 |           <p>© 2026 Solo Risk. All rights reserved.</p>
47 |           <div className="flex gap-6">
48 |             <Link href="#" className="hover:text-foreground">Privacy</Link>
49 |             <Link href="#" className="hover:text-foreground">Terms</Link>
50 |           </div>
51 |         </div>
52 |       </div>
53 |     </footer>
54 |   );
55 | }
56 |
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

> 344 lines | 15.7 KB

```tsx
  1 | 'use client';
  2 | 
  3 | import React, { useState, useEffect } from 'react';
  4 | import Link from 'next/link';
  5 | import { usePathname } from 'next/navigation';
  6 | import { motion, AnimatePresence } from 'motion/react';
  7 | import { FiMenu, FiX, FiShoppingCart, FiUser, FiZap, FiSun, FiMoon, FiHeart, FiLogOut } from 'react-icons/fi';
  8 | import { useTheme } from 'next-themes';
  9 | import { cn } from '@/lib/utils';
 10 | import { Button, buttonVariants } from '@/components/ui/button';
 11 | import { useCart } from '@/lib/cart-context';
 12 | import { useUser } from '@/lib/user-context';
 13 | import { useAuth } from '@/lib/auth-provider';
 14 | import { CATEGORIES } from '@/lib/data';
 15 | import Image from 'next/image';
 16 | 
 17 | const NAV_LINKS = [
 18 |   { label: 'Home', href: '/' },
 19 |   { label: 'Products', href: '/product' },
 20 |   { label: 'Ai Content', href: '/ai-content' },
 21 |   { label: 'Hire Us', href: '/solution' },
 22 |   { label: 'About', href: '/about' },
 23 | ];
 24 | 
 25 | export function Navbar() {
 26 |   const [isOpen, setIsOpen] = useState(false);
 27 |   const [scrolled, setScrolled] = useState(false);
 28 |   const [mounted, setMounted] = useState(false);
 29 |   const { theme, setTheme } = useTheme();
 30 |   const pathname = usePathname();
 31 |   const { totalItems } = useCart();
 32 |   const { user, profile, signOut } = useAuth();
 33 |   const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
 34 | 
 35 |   useEffect(() => {
 36 |     requestAnimationFrame(() => setMounted(true));
 37 |     const handleScroll = () => setScrolled(window.scrollY > 20);
 38 |     window.addEventListener('scroll', handleScroll);
 39 |     return () => window.removeEventListener('scroll', handleScroll);
 40 |   }, []);
 41 | 
 42 |   return (
 43 |     <nav
 44 |       className={cn(
 45 |         'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b',
 46 |         scrolled
 47 |           ? 'bg-background/80 backdrop-blur-xl border-border/40 py-3'
 48 |           : 'bg-transparent border-transparent py-5'
 49 |       )}
 50 |     >
 51 |       <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
 52 |         {/* Logo */}
 53 |         <Link href="/" className="flex items-center gap-1.5 md:gap-2 group shrink-0">
 54 |           <div className="size-7 md:size-8 rounded-lg bg-foreground text-background flex items-center justify-center font-bold text-lg md:text-xl group-hover:scale-110 transition-transform">
 55 |             S
 56 |           </div>
 57 |           <span className="font-black tracking-tighter text-lg md:text-xl">SOLO RISK</span>
 58 |         </Link>
 59 | 
 60 |         {/* Desktop Nav */}
 61 |         <div className="hidden lg:flex items-center gap-1">
 62 |           {NAV_LINKS.map((link) => (
 63 |             <div key={`nav-container-${link.href}`} className="relative group/nav-item">
 64 |               <Link
 65 |                 href={link.href}
 66 |                 className={cn(
 67 |                   'px-4 py-2 text-sm font-medium rounded-full transition-all relative inline-flex items-center gap-1',
 68 |                   pathname === link.href || (link.label === 'Products' && pathname.startsWith('/product'))
 69 |                     ? 'text-foreground bg-secondary/20'
 70 |                     : 'text-muted-foreground hover:text-foreground hover:bg-secondary/10'
 71 |                 )}
 72 |               >
 73 |                 {link.label}
 74 |                 {(pathname === link.href || (link.label === 'Products' && pathname.startsWith('/product'))) && (
 75 |                   <motion.div
 76 |                     layoutId="active-nav"
 77 |                     className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-foreground"
 78 |                   />
 79 |                 )}
 80 |               </Link>
 81 | 
 82 |               {/* Products Dropdown */}
 83 |               {link.label === 'Products' && (
 84 |                 <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover/nav-item:opacity-100 group-hover/nav-item:visible transition-all duration-300 translate-y-2 group-hover/nav-item:translate-y-0 z-[60]">
 85 |                   <div className="w-[600px] bg-background/80 backdrop-blur-2xl border border-border/40 rounded-[2.5rem] shadow-2xl p-8 grid grid-cols-2 gap-8 ring-1 ring-black/5 dark:ring-white/5">
 86 |                     <div className="flex flex-col gap-6">
 87 |                       <div className="space-y-1">
 88 |                         <h3 className="text-[10px] font-black uppercase tracking-widest text-primary">Discover</h3>
 89 |                         <p className="text-xl font-black tracking-tight uppercase">Categories</p>
 90 |                       </div>
 91 |                       <div className="grid gap-2">
 92 |                         {CATEGORIES.map((cat) => (
 93 |                           <Link
 94 |                             key={`nav-cat-${cat.name}`}
 95 |                             href={`/product?category=${encodeURIComponent(cat.name)}`}
 96 |                             className="group/cat-item flex flex-col p-4 rounded-2xl hover:bg-secondary/50 transition-all border border-transparent hover:border-border/40"
 97 |                           >
 98 |                             <span className="font-bold text-sm group-hover/cat-item:text-primary transition-colors">{cat.name}</span>
 99 |                             <span className="text-[10px] text-muted-foreground line-clamp-1">{cat.description}</span>
100 |                           </Link>
101 |                         ))}
102 |                       </div>
103 |                     </div>
104 |                     
105 |                     <div className="flex flex-col gap-6 bg-secondary/20 rounded-[1.5rem] p-6 justify-between">
106 |                       <div className="space-y-4">
107 |                         <div className="size-12 rounded-2xl bg-foreground text-background flex items-center justify-center font-bold text-2xl">
108 |                           S
109 |                         </div>
110 |                         <div className="space-y-2">
111 |                           <h4 className="font-black uppercase tracking-tight">Need a Custom Solution?</h4>
112 |                           <p className="text-xs text-muted-foreground leading-relaxed">
113 |                             Beyond templates, we build high-performance software tailored to your specific workflow.
114 |                           </p>
115 |                         </div>
116 |                       </div>
117 |                       <Link 
118 |                         href="/solution"
119 |                         className="inline-flex items-center justify-center h-12 px-6 rounded-xl bg-foreground text-background text-xs font-black uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all"
120 |                       >
121 |                         View Services
122 |                       </Link>
123 |                     </div>
124 |                   </div>
125 |                 </div>
126 |               )}
127 |             </div>
128 |           ))}
129 |         </div>
130 | 
131 |         {/* Actions - Combined some on smaller desktop/tablet */}
132 |         <div className="hidden lg:flex items-center gap-2 lg:gap-3">
133 |           <div className="flex items-center gap-2">
134 |             <Button 
135 |               variant="ghost" 
136 |               size="icon" 
137 |               className="rounded-full"
138 |               onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
139 |             >
140 |               {mounted && (theme === 'dark' ? <FiMoon className="size-5" /> : <FiSun className="size-5" />)}
141 |               {!mounted && <div className="size-5" />}
142 |             </Button>
143 |             <Link 
144 |               href="/wishlist" 
145 |               className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full")}
146 |             >
147 |               <FiHeart className="size-5" />
148 |             </Link>
149 |           </div>
150 |           <Link 
151 |             href="/cart" 
152 |             className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full relative")}
153 |           >
154 |             <FiShoppingCart className="size-5" />
155 |             {mounted && totalItems > 0 && (
156 |               <span className="absolute -top-1 -right-1 size-5 bg-primary text-primary-foreground text-[10px] font-black rounded-full flex items-center justify-center shadow-lg">
157 |                 {totalItems}
158 |               </span>
159 |             )}
160 |           </Link>
161 |           
162 |           {user ? (
163 |             <div className="relative">
164 |               <button 
165 |                 onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
166 |                 className="size-10 rounded-full border border-border/40 overflow-hidden hover:ring-2 hover:ring-primary/20 transition-all flex items-center justify-center bg-secondary/50"
167 |               >
168 |                 {profile?.avatar_url ? (
169 |                   <Image src={profile.avatar_url} alt={profile.full_name || 'User'} width={40} height={40} referrerPolicy="no-referrer" />
170 |                 ) : (
171 |                   <FiUser className="size-5" />
172 |                 )}
173 |               </button>
174 |               
175 |               <AnimatePresence>
176 |                 {isUserMenuOpen && (
177 |                   <>
178 |                     <motion.div 
179 |                       initial={{ opacity: 0 }}
180 |                       animate={{ opacity: 1 }}
181 |                       exit={{ opacity: 0 }}
182 |                       className="fixed inset-0 z-40" 
183 |                       onClick={() => setIsUserMenuOpen(false)}
184 |                     />
185 |                     <motion.div
186 |                       initial={{ opacity: 0, y: 10, scale: 0.95 }}
187 |                       animate={{ opacity: 1, y: 0, scale: 1 }}
188 |                       exit={{ opacity: 0, y: 10, scale: 0.95 }}
189 |                       className="absolute top-full right-0 mt-4 w-56 bg-background/80 backdrop-blur-2xl border border-border/40 rounded-2xl shadow-2xl p-2 z-50 overflow-hidden"
190 |                     >
191 |                       <div className="px-3 py-2 border-b border-border/40 mb-1">
192 |                         <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">Account</p>
193 |                         <p className="font-bold truncate">{profile?.full_name || user.email}</p>
194 |                       </div>
195 |                       <Link 
196 |                         href="/profile"
197 |                         onClick={() => setIsUserMenuOpen(false)}
198 |                         className="w-full flex items-center gap-2 px-3 py-2 text-sm font-semibold hover:bg-secondary/50 rounded-xl transition-colors mb-1"
199 |                       >
200 |                         <FiUser /> Profile
201 |                       </Link>
202 |                       <button 
203 |                         onClick={() => { signOut(); setIsUserMenuOpen(false); }}
204 |                         className="w-full flex items-center gap-2 px-3 py-2 text-sm font-semibold text-destructive hover:bg-destructive/5 rounded-xl transition-colors"
205 |                       >
206 |                         <FiLogOut /> Logout
207 |                       </button>
208 |                     </motion.div>
209 |                   </>
210 |                 )}
211 |               </AnimatePresence>
212 |             </div>
213 |           ) : (
214 |             <Link 
215 |               href="/login" 
216 |               className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full")}
217 |             >
218 |               <FiUser className="size-5" />
219 |             </Link>
220 |           )}
221 |         </div>
222 | 
223 |         {/* Mobile Toggle & Actions */}
224 |         <div className="flex items-center gap-2 lg:hidden">
225 |           <Button 
226 |             variant="ghost" 
227 |             size="icon" 
228 |             className="rounded-full hidden md:flex"
229 |             onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
230 |           >
231 |             {mounted && (theme === 'dark' ? <FiSun className="size-5" /> : <FiMoon className="size-5" />)}
232 |             {!mounted && <div className="size-5" />}
233 |           </Button>
234 |           <Link 
235 |             href="/login" 
236 |             className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full bg-secondary/20")}
237 |           >
238 |             <FiUser className="size-5" />
239 |           </Link>
240 |           <Link 
241 |             href="/cart" 
242 |             className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full relative bg-secondary/20")}
243 |           >
244 |             <FiShoppingCart className="size-5" />
245 |             {mounted && totalItems > 0 && (
246 |               <span className="absolute -top-1 -right-1 size-5 bg-primary text-primary-foreground text-[10px] font-black rounded-full flex items-center justify-center shadow-lg">
247 |                 {totalItems}
248 |               </span>
249 |             )}
250 |           </Link>
251 |           <Button
252 |             variant="ghost" 
253 |             size="icon"
254 |             onClick={() => setIsOpen(!isOpen)}
255 |             className="rounded-full"
256 |           >
257 |             {isOpen ? <FiX className="size-6" /> : <FiMenu className="size-6" />}
258 |           </Button>
259 |         </div>
260 |       </div>
261 | 
262 |       {/* Mobile Menu */}
263 |       <AnimatePresence>
264 |         {isOpen && (
265 |           <motion.div
266 |             initial={{ opacity: 0, height: 0 }}
267 |             animate={{ opacity: 1, height: 'auto' }}
268 |             exit={{ opacity: 0, height: 0 }}
269 |             className="lg:hidden bg-background border-b border-border/40 overflow-hidden"
270 |           >
271 |             <div className="px-6 py-8 flex flex-col gap-4">
272 |               {NAV_LINKS.map((link) => (
273 |                 <Link
274 |                   key={`mobile-nav-${link.href}`}
275 |                   href={link.href}
276 |                   onClick={() => setIsOpen(false)}
277 |                   className={cn(
278 |                     'text-2xl font-bold tracking-tight py-2',
279 |                     pathname === link.href ? 'text-primary' : 'text-muted-foreground'
280 |                   )}
281 |                 >
282 |                   {link.label}
283 |                 </Link>
284 |               ))}
285 |               <div className="pt-6 border-t border-border/40 flex flex-col gap-4">
286 |                 <div className="flex items-center justify-between px-2">
287 |                   <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest text-[10px]">Theme</span>
288 |                   <Button 
289 |                     variant="ghost" 
290 |                     size="sm" 
291 |                     className="gap-2 rounded-xl"
292 |                     onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
293 |                   >
294 |                     {mounted && (theme === 'dark' ? (
295 |                       <><FiSun className="size-4" /> Light Mode</>
296 |                     ) : (
297 |                       <><FiMoon className="size-4" /> Dark Mode</>
298 |                     ))}
299 |                   </Button>
300 |                 </div>
301 |                 <Link
302 |                   href="/login"
303 |                   onClick={() => setIsOpen(false)}
304 |                   className={cn(buttonVariants(), "flex items-center justify-center gap-2")}
305 |                 >
306 |                   <FiUser /> Account
307 |                 </Link>
308 |                 <Link 
309 |                   href="/wishlist"
310 |                   onClick={() => setIsOpen(false)}
311 |                   className={cn(buttonVariants({ variant: "outline" }), "gap-2")}
312 |                 >
313 |                    <FiHeart /> Wishlist
314 |                 </Link>
315 |                 <Link 
316 |                   href="/cart"
317 |                   onClick={() => setIsOpen(false)}
318 |                   className={cn(buttonVariants({ variant: "outline" }), "gap-2 relative justify-start")}
319 |                 >
320 |                   <FiShoppingCart /> Cart
321 |                   {mounted && totalItems > 0 && (
322 |                     <span className="ml-auto size-5 bg-primary text-primary-foreground text-[10px] font-black rounded-full flex items-center justify-center">
323 |                       {totalItems}
324 |                     </span>
325 |                   )}
326 |                 </Link>
327 | 
328 |                 {user && (
329 |                   <button
330 |                     onClick={() => { signOut(); setIsOpen(false); }}
331 |                     className={cn(buttonVariants({ variant: "destructive" }), "gap-2 mt-2")}
332 |                   >
333 |                     <FiLogOut /> Logout
334 |                   </button>
335 |                 )}
336 |               </div>
337 |             </div>
338 |           </motion.div>
339 |         )}
340 |       </AnimatePresence>
341 |     </nav>
342 |   );
343 | }
344 |
```

### File: `apps/web/components/product-actions.tsx`

> 80 lines | 2.9 KB

```tsx
 1 | 'use client';
 2 | 
 3 | import React, { useState } from 'react';
 4 | import { motion, AnimatePresence } from 'motion/react';
 5 | import { FiShoppingCart, FiCreditCard, FiHeart, FiShield } from 'react-icons/fi';
 6 | import { Button } from '@/components/ui/button';
 7 | import { useWishlist } from '@/lib/wishlist-context';
 8 | import { useCart } from '@/lib/cart-context';
 9 | import { useRouter } from 'next/navigation';
10 | import { cn } from '@/lib/utils';
11 | 
12 | interface ProductActionsProps {
13 |   productId: number;
14 | }
15 | 
16 | export function ProductActions({ productId }: ProductActionsProps) {
17 |   const { toggleWishlist, isInWishlist } = useWishlist();
18 |   const { addItem } = useCart();
19 |   const router = useRouter();
20 |   const [isFlying, setIsFlying] = useState(false);
21 | 
22 |   const handleAddToCart = () => {
23 |     addItem(productId);
24 |     setIsFlying(true);
25 |     setTimeout(() => setIsFlying(false), 1000);
26 |   };
27 | 
28 |   const handleBuyNow = () => {
29 |     addItem(productId);
30 |     router.push(`/cart`);
31 |   };
32 | 
33 |   return (
34 |     <div className="space-y-8">
35 |       <div className="flex flex-col sm:flex-row gap-4 pt-8">
36 |         <Button 
37 |           onClick={handleAddToCart}
38 |           className="relative h-16 flex-1 rounded-2xl text-lg font-black uppercase tracking-tight bg-foreground text-background hover:scale-[1.02] transition-all overflow-hidden"
39 |         >
40 |           <AnimatePresence>
41 |             {isFlying && (
42 |               <motion.div
43 |                 initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
44 |                 animate={{ x: 300, y: -500, scale: 0.1, opacity: 0 }}
45 |                 transition={{ duration: 0.8, ease: "easeIn" }}
46 |                 className="absolute inset-0 bg-primary flex items-center justify-center z-10"
47 |               >
48 |                 <FiShoppingCart className="size-8" />
49 |               </motion.div>
50 |             )}
51 |           </AnimatePresence>
52 |           <FiShoppingCart className="mr-2" /> Add to Cart
53 |         </Button>
54 |         <Button 
55 |           onClick={handleBuyNow}
56 |           className="h-16 flex-1 rounded-2xl text-lg font-black uppercase tracking-tight bg-primary text-primary-foreground hover:scale-[1.02] transition-all"
57 |         >
58 |           <FiCreditCard className="mr-2" /> Buy Now
59 |         </Button>
60 |         <Button 
61 |           variant="outline" 
62 |           size="icon"
63 |           onClick={() => toggleWishlist(productId)}
64 |           className={cn(
65 |             "h-16 w-16 rounded-2xl transition-all border-border/40 shrink-0",
66 |             isInWishlist(productId) ? "text-red-500 bg-red-500/5 border-red-500/20" : "hover:bg-secondary"
67 |           )}
68 |         >
69 |           <FiHeart className={cn("size-6", isInWishlist(productId) && "fill-current")} />
70 |         </Button>
71 |       </div>
72 | 
73 |       <div className="flex items-center gap-3 text-muted-foreground/60 justify-center sm:justify-start">
74 |         <FiShield className="size-4" />
75 |         <span className="text-[10px] font-bold uppercase tracking-widest">Enterprise Grade Security & Support Included</span>
76 |       </div>
77 |     </div>
78 |   );
79 | }
80 |
```

### File: `apps/web/components/product-card.tsx`

> 133 lines | 5.6 KB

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
 26 |     addItem(product.id);
 27 |     setIsFlying(true);
 28 |     setTimeout(() => setIsFlying(false), 1000);
 29 |   };
 30 | 
 31 |   const handleBuyNow = (e: React.MouseEvent) => {
 32 |     e.stopPropagation();
 33 |     addItem(product.id);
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

> 210 lines | 9.4 KB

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
 30 |   const [isFlying, setIsFlying] = useState<number | null>(null);
 31 | 
 32 |   const handleAddToCart = (id: number) => {
 33 |     addItem(id);
 34 |     setIsFlying(id);
 35 |     setTimeout(() => setIsFlying(null), 1000);
 36 |   };
 37 | 
 38 |   const handleBuyNow = (id: number) => {
 39 |     addItem(id);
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
141 |                     onClick={(e) => { e.stopPropagation(); handleAddToCart(product.id); }}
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
159 |                     onClick={(e) => { e.stopPropagation(); handleBuyNow(product.id); }}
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

> 49 lines | 2.2 KB

```tsx
 1 | 'use client';
 2 | 
 3 | import React from 'react';
 4 | import Link from 'next/link';
 5 | import { FiZap } from 'react-icons/fi';
 6 | import { useUser } from '@/lib/user-context';
 7 | import { MOCK_PRODUCTS } from '@/lib/data';
 8 | 
 9 | export function RecentlyViewedList() {
10 |   const { recentlyViewed } = useUser();
11 |   const viewedProducts = MOCK_PRODUCTS.filter(p => recentlyViewed.includes(p.id))
12 |     .sort((a, b) => recentlyViewed.indexOf(b.id) - recentlyViewed.indexOf(a.id));
13 | 
14 |   if (viewedProducts.length === 0) return null;
15 | 
16 |   return (
17 |     <section className="mt-32 pt-20 border-t border-border/40 overflow-hidden">
18 |        <div className="flex items-center justify-between mb-12">
19 |           <div>
20 |              <h2 className="text-3xl font-black tracking-tighter uppercase mb-2">Continue <span className="text-muted-foreground">Browsing.</span></h2>
21 |              <p className="text-muted-foreground font-medium">Pick up where you left off with these recently viewed assets.</p>
22 |           </div>
23 |        </div>
24 | 
25 |        <div className="flex gap-6 overflow-x-auto pb-10 no-scrollbar snap-x">
26 |           {viewedProducts.map((p) => (
27 |             <Link 
28 |               key={`viewed-${p.id}`} 
29 |               href={`/product/${p.id}`}
30 |               className="min-w-[280px] md:min-w-[320px] snap-start group p-6 border border-border/40 rounded-[2rem] bg-secondary/5 hover:bg-background transition-all hover:shadow-xl hover:border-primary/20"
31 |             >
32 |               <div className="aspect-[4/3] bg-card rounded-2xl flex items-center justify-center text-foreground/5 font-black text-3xl mb-4 group-hover:text-primary/5 transition-colors">
33 |                 SR
34 |               </div>
35 |               <div className="flex justify-between items-center mb-2">
36 |                  <h4 className="font-bold text-sm uppercase tracking-tight truncate group-hover:text-primary transition-colors">{p.title}</h4>
37 |                  <span className="font-black text-sm">${p.price}</span>
38 |               </div>
39 |               <div className="flex items-center justify-between text-[10px] font-bold text-muted-foreground uppercase opacity-40">
40 |                 <span>{p.category}</span>
41 |                 <FiZap className="size-3" />
42 |               </div>
43 |             </Link>
44 |           ))}
45 |        </div>
46 |     </section>
47 |   );
48 | }
49 |
```

### File: `apps/web/components/recently-viewed-tracker.tsx`

> 15 lines | 0.3 KB

```tsx
 1 | 'use client';
 2 | 
 3 | import { useEffect } from 'react';
 4 | import { useUser } from '@/lib/user-context';
 5 | 
 6 | export function RecentlyViewedTracker({ productId }: { productId: number }) {
 7 |   const { addToRecentlyViewed } = useUser();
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

> 120 lines | 5.4 KB

```tsx
  1 | 'use client';
  2 | 
  3 | import React, { useState } from 'react';
  4 | import { motion } from 'motion/react';
  5 | import { FiStar, FiLayers, FiUser } from 'react-icons/fi';
  6 | import { Button } from '@/components/ui/button';
  7 | import { useUser, Review } from '@/lib/user-context';
  8 | import { cn } from '@/lib/utils';
  9 | import Image from 'next/image';
 10 | 
 11 | interface ReviewSectionProps {
 12 |   productId: number;
 13 | }
 14 | 
 15 | export function ReviewSection({ productId }: ReviewSectionProps) {
 16 |   const { user, reviews, addReview } = useUser();
 17 |   const [rating, setRating] = useState(5);
 18 |   const [comment, setComment] = useState("");
 19 | 
 20 |   const productReviews = reviews.filter(r => r.productId === productId);
 21 | 
 22 |   const handleAddReview = (e: React.FormEvent) => {
 23 |     e.preventDefault();
 24 |     if (!comment.trim()) return;
 25 |     
 26 |     const newReview: Review = {
 27 |       productId: productId,
 28 |       userName: user?.name || "Anonymous Developer",
 29 |       userAvatar: user?.image,
 30 |       rating,
 31 |       comment,
 32 |       date: new Date().toLocaleDateString(),
 33 |     };
 34 |     addReview(newReview);
 35 |     setComment("");
 36 |   };
 37 | 
 38 |   return (
 39 |     <section className="mb-32">
 40 |       <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
 41 |         <div className="lg:col-span-5">
 42 |           <h2 className="text-4xl font-black tracking-tighter uppercase mb-6">User Reviews</h2>
 43 |           <p className="text-muted-foreground mb-10 font-medium">Join the community of developers who have leveled up their projects with this asset.</p>
 44 |           
 45 |           <div className="bg-secondary/10 border border-border/40 rounded-[2.5rem] p-8 md:p-10 mb-8">
 46 |             <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Write a Review</h3>
 47 |             <form onSubmit={handleAddReview} className="space-y-6">
 48 |               <div className="flex gap-2">
 49 |                 {[1, 2, 3, 4, 5].map((star) => (
 50 |                   <button
 51 |                     key={`rating-star-${star}`}
 52 |                     type="button"
 53 |                     onClick={() => setRating(star)}
 54 |                     className={cn("text-2xl transition-all", rating >= star ? "text-yellow-500" : "text-muted-foreground/30 hover:text-yellow-500/50")}
 55 |                   >
 56 |                     <FiStar className={cn(rating >= star && "fill-current")} />
 57 |                   </button>
 58 |                 ))}
 59 |               </div>
 60 |               <textarea
 61 |                 value={comment}
 62 |                 onChange={(e) => setComment(e.target.value)}
 63 |                 placeholder="Share your thoughts on this asset..."
 64 |                 className="w-full h-32 bg-background border border-border/40 rounded-2xl p-4 text-sm font-medium focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
 65 |               />
 66 |               <Button type="submit" className="w-full h-14 rounded-xl font-bold uppercase tracking-widest text-xs">
 67 |                 Submit Review
 68 |               </Button>
 69 |             </form>
 70 |           </div>
 71 |         </div>
 72 | 
 73 |         <div className="lg:col-span-7">
 74 |            {productReviews.length === 0 ? (
 75 |              <div className="h-full flex flex-col items-center justify-center p-20 border border-border/40 border-dashed rounded-[3rem] text-center">
 76 |                 <FiLayers className="size-10 text-muted-foreground/20 mb-4" />
 77 |                 <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">No reviews yet. Be the first!</p>
 78 |              </div>
 79 |            ) : (
 80 |              <div className="space-y-6">
 81 |                 {productReviews.map((review, idx) => (
 82 |                   <motion.div 
 83 |                     initial={{ opacity: 0, y: 10 }}
 84 |                     animate={{ opacity: 1, y: 0 }}
 85 |                     key={`review-${review.userName}-${idx}`} 
 86 |                     className="p-8 border border-border/40 rounded-[2rem] bg-secondary/5"
 87 |                   >
 88 |                     <div className="flex justify-between items-start mb-6">
 89 |                        <div className="flex items-center gap-4">
 90 |                           <div className="size-12 rounded-full overflow-hidden border border-border/40 bg-secondary/20 flex-shrink-0">
 91 |                             {review.userAvatar ? (
 92 |                               <Image src={review.userAvatar} alt={review.userName} width={48} height={48} referrerPolicy="no-referrer" />
 93 |                             ) : (
 94 |                               <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary">
 95 |                                 <FiUser className="size-6" />
 96 |                               </div>
 97 |                             )}
 98 |                           </div>
 99 |                           <div>
100 |                              <div className="flex gap-1 mb-1">
101 |                                {[...Array(5)].map((_, i) => (
102 |                                  <FiStar key={`review-star-${idx}-${i}`} className={cn("size-3", i < review.rating ? "text-yellow-500 fill-current" : "text-muted-foreground/20")} />
103 |                                ))}
104 |                              </div>
105 |                              <p className="font-bold text-sm tracking-tight">{review.userName}</p>
106 |                           </div>
107 |                        </div>
108 |                        <span className="text-[10px] font-bold text-muted-foreground uppercase opacity-40">{review.date}</span>
109 |                     </div>
110 |                     <p className="text-muted-foreground text-sm font-medium leading-relaxed italic">&ldquo;{review.comment}&rdquo;</p>
111 |                   </motion.div>
112 |                 ))}
113 |              </div>
114 |            )}
115 |         </div>
116 |       </div>
117 |     </section>
118 |   );
119 | }
120 |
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
57 |   await supabase.auth.getUser()
58 | 
59 |   return response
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

### File: `apps/web/lib/auth-provider.tsx`

> 96 lines | 2.2 KB

```tsx
 1 | 'use client'
 2 | 
 3 | import React, { createContext, useContext, useEffect, useState } from 'react'
 4 | import { createClient } from '@/lib/supabase/client'
 5 | import { type User } from '@supabase/supabase-js'
 6 | 
 7 | export interface Profile {
 8 |   id: string
 9 |   email: string
10 |   full_name: string | null
11 |   avatar_url: string | null
12 |   role: string
13 |   created_at: string
14 | }
15 | 
16 | interface AuthContextType {
17 |   user: User | null
18 |   profile: Profile | null
19 |   role: string | null
20 |   isLoading: boolean
21 |   signOut: () => Promise<void>
22 | }
23 | 
24 | const AuthContext = createContext<AuthContextType | undefined>(undefined)
25 | 
26 | export function AuthProvider({ children }: { children: React.ReactNode }) {
27 |   const [user, setUser] = useState<User | null>(null)
28 |   const [profile, setProfile] = useState<Profile | null>(null)
29 |   const [isLoading, setIsLoading] = useState(true)
30 |   const supabase = createClient()
31 | 
32 |   const fetchProfile = async (userId: string) => {
33 |     try {
34 |       const { data, error } = await supabase
35 |         .from('profiles')
36 |         .select('*')
37 |         .eq('id', userId)
38 |         .single()
39 | 
40 |       if (error) throw error
41 |       setProfile(data)
42 |     } catch (error) {
43 |       console.error('Error fetching profile:', error)
44 |       setProfile(null)
45 |     }
46 |   }
47 | 
48 |   useEffect(() => {
49 |     const { data: { subscription } } = supabase.auth.onAuthStateChange(
50 |       async (event, session) => {
51 |         const currentUser = session?.user ?? null
52 |         setUser(currentUser)
53 |         
54 |         if (currentUser) {
55 |           await fetchProfile(currentUser.id)
56 |         } else {
57 |           setProfile(null)
58 |         }
59 |         
60 |         setIsLoading(false)
61 |       }
62 |     )
63 | 
64 |     return () => {
65 |       subscription.unsubscribe()
66 |     }
67 |   }, [supabase])
68 | 
69 |   const signOut = async () => {
70 |     await supabase.auth.signOut()
71 |     window.location.href = '/'
72 |   }
73 | 
74 |   return (
75 |     <AuthContext.Provider
76 |       value={{
77 |         user,
78 |         profile,
79 |         role: profile?.role ?? null,
80 |         isLoading,
81 |         signOut,
82 |       }}
83 |     >
84 |       {children}
85 |     </AuthContext.Provider>
86 |   )
87 | }
88 | 
89 | export const useAuth = () => {
90 |   const context = useContext(AuthContext)
91 |   if (context === undefined) {
92 |     throw new Error('useAuth must be used within an AuthProvider')
93 |   }
94 |   return context
95 | }
96 |
```

### File: `apps/web/lib/cart-context.tsx`

> 116 lines | 3.3 KB

```tsx
  1 | 'use client';
  2 | 
  3 | import React, { createContext, useContext, useState, useEffect } from 'react';
  4 | import { MOCK_PRODUCTS } from './data';
  5 | 
  6 | export interface CartItem {
  7 |   id: number;
  8 |   title: string;
  9 |   category: string;
 10 |   price: number;
 11 |   quantity: number;
 12 | }
 13 | 
 14 | interface CartContextType {
 15 |   items: CartItem[];
 16 |   addItem: (productId: number, quantity?: number) => void;
 17 |   removeItem: (productId: number) => void;
 18 |   updateQuantity: (productId: number, delta: number) => void;
 19 |   clearCart: () => void;
 20 |   totalItems: number;
 21 | }
 22 | 
 23 | const CartContext = createContext<CartContextType | undefined>(undefined);
 24 | 
 25 | export function CartProvider({ children }: { children: React.ReactNode }) {
 26 |   const [items, setItems] = useState<CartItem[]>([]);
 27 |   const [isLoaded, setIsLoaded] = useState(false);
 28 | 
 29 |   // Load from localStorage on mount
 30 |   useEffect(() => {
 31 |     let validatedItems: CartItem[] = [];
 32 |     const saved = localStorage.getItem('cart');
 33 |     if (saved) {
 34 |       try {
 35 |         const parsed = JSON.parse(saved);
 36 |         // Ensure all products still exist in MOCK_PRODUCTS and remove duplicates
 37 |         validatedItems = parsed.reduce((acc: CartItem[], item: any) => {
 38 |           if (MOCK_PRODUCTS.some(p => p.id === item.id) && !acc.some(i => i.id === item.id)) {
 39 |             acc.push(item);
 40 |           }
 41 |           return acc;
 42 |         }, []);
 43 |       } catch (e) {
 44 |         console.error('Failed to parse cart', e);
 45 |       }
 46 |     }
 47 | 
 48 |     // Use requestAnimationFrame to avoid "Calling setState synchronously within an effect" warning
 49 |     // and batch the updates together
 50 |     requestAnimationFrame(() => {
 51 |       if (validatedItems.length > 0) {
 52 |         setItems(validatedItems);
 53 |       }
 54 |       setIsLoaded(true);
 55 |     });
 56 |   }, []);
 57 | 
 58 |   // Save to localStorage whenever it changes
 59 |   useEffect(() => {
 60 |     if (isLoaded) {
 61 |       localStorage.setItem('cart', JSON.stringify(items));
 62 |     }
 63 |   }, [items, isLoaded]);
 64 | 
 65 |   const addItem = React.useCallback((productId: number, quantity: number = 1) => {
 66 |     const product = MOCK_PRODUCTS.find(p => p.id === productId);
 67 |     if (!product) return;
 68 | 
 69 |     setItems(prev => {
 70 |       const existing = prev.find(item => item.id === productId);
 71 |       if (existing) {
 72 |         return prev.map(item => 
 73 |           item.id === productId ? { ...item, quantity: item.quantity + quantity } : item
 74 |         );
 75 |       }
 76 |       return [...prev, {
 77 |         id: product.id,
 78 |         title: product.title,
 79 |         category: product.category,
 80 |         price: product.price,
 81 |         quantity: quantity
 82 |       }];
 83 |     });
 84 |   }, []);
 85 | 
 86 |   const removeItem = React.useCallback((productId: number) => {
 87 |     setItems(prev => prev.filter(item => item.id !== productId));
 88 |   }, []);
 89 | 
 90 |   const updateQuantity = React.useCallback((productId: number, delta: number) => {
 91 |     setItems(prev => prev.map(item => 
 92 |       item.id === productId ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
 93 |     ));
 94 |   }, []);
 95 | 
 96 |   const clearCart = React.useCallback(() => {
 97 |     setItems([]);
 98 |   }, []);
 99 | 
100 |   const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
101 | 
102 |   return (
103 |     <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems }}>
104 |       {children}
105 |     </CartContext.Provider>
106 |   );
107 | }
108 | 
109 | export function useCart() {
110 |   const context = useContext(CartContext);
111 |   if (context === undefined) {
112 |     throw new Error('useCart must be used within a CartProvider');
113 |   }
114 |   return context;
115 | }
116 |
```

### File: `apps/web/lib/data.ts`

> 144 lines | 5.2 KB

```typescript
  1 | export const CATEGORIES = [
  2 |   {
  3 |     name: "Website",
  4 |     description: "Full-stack and frontend templates for modern web apps.",
  5 |     subcategories: ["All", "Frontend Only", "Backend Only"],
  6 |   },
  7 |   { 
  8 |     name: "Mobile Apps",
  9 |     description: "Cross-platform mobile kits for iOS and Android.",
 10 |   },
 11 |   { 
 12 |     name: "Extensions",
 13 |     description: "Browser add-ons and productivity tools.",
 14 |   },
 15 |   { 
 16 |     name: "AI Agents",
 17 |     description: "Smart automation and natural language bots.",
 18 |   },
 19 | ];
 20 | 
 21 | export const MOCK_PRODUCTS = [
 22 |   {
 23 |     id: 1,
 24 |     title: "Aura - Premium Dashboard",
 25 |     category: "Website",
 26 |     subcategory: "Frontend Only",
 27 |     price: 49,
 28 |     date: "2026-05-01",
 29 |     popularity: 95,
 30 |     isNew: true,
 31 |     description: "Sleek, modern admin dashboard template built with React, Framer Motion, and Tailwind CSS. Perfect for SaaS founders who need a head start on their internal tools.",
 32 |     features: ["Responsive Design", "Dark/Light Mode", "Framer Motion Animations", "Custom Chart Components"],
 33 |     tags: ["React", "Tailwind", "Next.js"]
 34 |   },
 35 |   {
 36 |     id: 2,
 37 |     title: "Nova API Gateway",
 38 |     category: "Website",
 39 |     subcategory: "Backend Only",
 40 |     price: 89,
 41 |     date: "2026-04-20",
 42 |     popularity: 82,
 43 |     description: "High-performance Node.js API gateway with rate limiting, analytics, and authentication. Designed for micro-services architectures needing centralized control.",
 44 |     features: ["Rate Limiting", "JWT Authentication", "Redis Integration", "Auto-scaling Ready"],
 45 |     tags: ["Node.js", "Express", "Redis"]
 46 |   },
 47 |   {
 48 |     id: 3,
 49 |     title: "Lumina AI Chatbot",
 50 |     category: "AI Agents",
 51 |     price: 129,
 52 |     date: "2026-05-04",
 53 |     popularity: 98,
 54 |     description: "Plug-and-play AI customer support agent tailored for e-commerce integration. Natural language understanding out of the box with custom training capability.",
 55 |     features: ["Gemini AI Integrated", "Custom Knowledge Base", "Multi-language Support", "Analytics Dashboard"],
 56 |     tags: ["AI", "Gemini", "Typescript"]
 57 |   },
 58 |   {
 59 |     id: 4,
 60 |     title: "Zenith Fitness App",
 61 |     category: "Mobile Apps",
 62 |     price: 69,
 63 |     date: "2026-03-15",
 64 |     popularity: 75,
 65 |     description: "Complete React Native fitness app kit with pre-built components and workout modules. Includes interactive workout trackers and meal planners.",
 66 |     features: ["React Native", "Offline Persistence", "Health Kit Ready", "Modern UI Kit"],
 67 |     tags: ["Mobile", "React Native", "Expo"]
 68 |   },
 69 |   {
 70 |     id: 5,
 71 |     title: "Crypto Tracker Pro",
 72 |     category: "Website",
 73 |     subcategory: "Frontend Only",
 74 |     price: 39,
 75 |     date: "2026-04-10",
 76 |     popularity: 88,
 77 |     isSale: true,
 78 |     discount: 15,
 79 |     description: "Real-time cryptocurrency tracking dashboard with advanced interactive charts. Connects to major trading APIs for live price feeds.",
 80 |     features: ["Real-time Websockets", "Advanced Charts", "Whale Tracker", "Portfolio Management"],
 81 |     tags: ["Crypto", "D3.js", "Websockets"]
 82 |   },
 83 |   {
 84 |     id: 6,
 85 |     title: "SEO Optimizer Plugin",
 86 |     category: "Extensions",
 87 |     price: 29,
 88 |     date: "2026-02-28",
 89 |     popularity: 65,
 90 |     description: "Browser extension for real-time on-page SEO analysis and automated insights. Helps content creators optimize their pages for search engines instantly.",
 91 |     features: ["Keyword Density Tool", "Meta Tags Review", "Schema Generator", "Performance Checker"],
 92 |     tags: ["Chrome Extension", "Typescript", "SEO"]
 93 |   },
 94 |   {
 95 |     id: 7,
 96 |     title: "Solo Leveling Engine",
 97 |     category: "Website",
 98 |     subcategory: "Backend Only",
 99 |     price: 199,
100 |     date: "2026-05-05",
101 |     popularity: 92,
102 |     description: "Robust scalable microservices engine written in Go and Rust for massive concurrency. Built for high-traffic platforms needing low latency.",
103 |     features: ["Go / Rust Core", "gRPC Communication", "Kubernetes Native", "Auto-healing Nodes"],
104 |     tags: ["Go", "Rust", "Infrastructure"]
105 |   },
106 |   {
107 |     id: 8,
108 |     title: "Vivid UI Kit",
109 |     category: "Website",
110 |     subcategory: "Frontend Only",
111 |     price: 35,
112 |     date: "2026-05-06",
113 |     popularity: 120,
114 |     description: "A vibrant and versatile UI kit for modern web applications. Includes over 100+ components designed with Tailwind CSS and accessible patterns.",
115 |     features: ["100+ Components", "Accessible", "Framer Motion included", "Design System"],
116 |     tags: ["UI Kit", "Tailwind", "Design"]
117 |   },
118 |   {
119 |     id: 9,
120 |     title: "Echo Voice AI",
121 |     category: "AI Agents",
122 |     price: 159,
123 |     date: "2026-05-06",
124 |     popularity: 110,
125 |     description: "Advanced voice synthesis and recognition engine. Real-time processing with low latency for interactive voice responses.",
126 |     features: ["Real-time STT/TTS", "Custom Voice Training", "Low Latency", "API Documentation"],
127 |     tags: ["Voice AI", "Python", "Websockets"]
128 |   },
129 |   {
130 |     id: 10,
131 |     title: "Swift Delivery App",
132 |     category: "Mobile Apps",
133 |     price: 99,
134 |     date: "2026-05-06",
135 |     popularity: 85,
136 |     isNew: true,
137 |     isSale: true,
138 |     discount: 10,
139 |     description: "Complete delivery management app with real-time tracking, driver profiles, and secure payment integration. Built for scale and reliability.",
140 |     features: ["Real-time Tracking", "Payment Gateway", "Driver Panel", "Customer Support"],
141 |     tags: ["React Native", "Firebase", "Geolocation"]
142 |   }
143 | ];
144 |
```

### File: `apps/web/lib/user-context.tsx`

> 113 lines | 3.1 KB

```tsx
  1 | 'use client';
  2 | 
  3 | import React, { createContext, useContext, useState, useEffect } from 'react';
  4 | 
  5 | export interface Review {
  6 |   productId: number;
  7 |   userName: string;
  8 |   userAvatar?: string;
  9 |   rating: number;
 10 |   comment: string;
 11 |   date: string;
 12 | }
 13 | 
 14 | interface User {
 15 |   id: string;
 16 |   name: string;
 17 |   email: string;
 18 |   image?: string;
 19 | }
 20 | 
 21 | interface UserContextType {
 22 |   user: User | null;
 23 |   recentlyViewed: number[];
 24 |   addToRecentlyViewed: (productId: number) => void;
 25 |   reviews: Review[];
 26 |   addReview: (review: Review) => void;
 27 |   login: (email: string, name: string) => void;
 28 |   logout: () => void;
 29 | }
 30 | 
 31 | const UserContext = createContext<UserContextType | undefined>(undefined);
 32 | 
 33 | export function UserProvider({ children }: { children: React.ReactNode }) {
 34 |   const [user, setUser] = useState<User | null>(null);
 35 |   const [recentlyViewed, setRecentlyViewed] = useState<number[]>([]);
 36 |   const [reviews, setReviews] = useState<Review[]>([]);
 37 | 
 38 |   useEffect(() => {
 39 |     const savedUser = localStorage.getItem('currentUser');
 40 |     const savedViewed = localStorage.getItem('recentlyViewed');
 41 |     const savedReviews = localStorage.getItem('productReviews');
 42 |     
 43 |     if (savedUser) {
 44 |       try { 
 45 |         const parsed = JSON.parse(savedUser);
 46 |         requestAnimationFrame(() => setUser(parsed)); 
 47 |       } catch (e) { console.error(e); }
 48 |     }
 49 |     if (savedViewed) {
 50 |       try { 
 51 |         const parsed = JSON.parse(savedViewed);
 52 |         requestAnimationFrame(() => setRecentlyViewed(parsed)); 
 53 |       } catch (e) { console.error(e); }
 54 |     }
 55 |     if (savedReviews) {
 56 |       try { 
 57 |         const parsed = JSON.parse(savedReviews);
 58 |         requestAnimationFrame(() => setReviews(parsed));
 59 |       } catch (e) { console.error(e); }
 60 |     }
 61 |   }, []);
 62 | 
 63 |   useEffect(() => {
 64 |     localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
 65 |   }, [recentlyViewed]);
 66 | 
 67 |   useEffect(() => {
 68 |     localStorage.setItem('productReviews', JSON.stringify(reviews));
 69 |   }, [reviews]);
 70 | 
 71 |   useEffect(() => {
 72 |     if (user) localStorage.setItem('currentUser', JSON.stringify(user));
 73 |     else localStorage.removeItem('currentUser');
 74 |   }, [user]);
 75 | 
 76 |   const login = React.useCallback((email: string, name: string) => {
 77 |     const newUser = {
 78 |       id: Math.random().toString(36).substring(7),
 79 |       email,
 80 |       name,
 81 |       image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
 82 |     };
 83 |     setUser(newUser);
 84 |   }, []);
 85 | 
 86 |   const logout = React.useCallback(() => {
 87 |     setUser(null);
 88 |   }, []);
 89 | 
 90 |   const addToRecentlyViewed = React.useCallback((productId: number) => {
 91 |     setRecentlyViewed((prev) => {
 92 |       const filtered = prev.filter(id => id !== productId);
 93 |       return [productId, ...filtered].slice(0, 5); // Keep last 5
 94 |     });
 95 |   }, []);
 96 | 
 97 |   const addReview = React.useCallback((review: Review) => {
 98 |     setReviews(prev => [review, ...prev]);
 99 |   }, []);
100 | 
101 |   return (
102 |     <UserContext.Provider value={{ user, recentlyViewed, addToRecentlyViewed, reviews, addReview, login, logout }}>
103 |       {children}
104 |     </UserContext.Provider>
105 |   );
106 | }
107 | 
108 | export function useUser() {
109 |   const context = useContext(UserContext);
110 |   if (context === undefined) throw new Error('useUser must be used within a UserProvider');
111 |   return context;
112 | }
113 |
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

> 60 lines | 1.8 KB

```tsx
 1 | 'use client';
 2 | 
 3 | import React, { createContext, useContext, useState, useEffect } from 'react';
 4 | 
 5 | interface WishlistContextType {
 6 |   wishlist: number[]; // Array of product IDs
 7 |   toggleWishlist: (productId: number) => void;
 8 |   isInWishlist: (productId: number) => boolean;
 9 | }
10 | 
11 | const WishlistContext = createContext<WishlistContextType | undefined>(undefined);
12 | 
13 | export function WishlistProvider({ children }: { children: React.ReactNode }) {
14 |   const [wishlist, setWishlist] = useState<number[]>([]);
15 | 
16 |   // Load from localStorage on mount (hydration safe)
17 |   useEffect(() => {
18 |     const saved = localStorage.getItem('wishlist');
19 |     if (saved) {
20 |       try {
21 |         const parsed = JSON.parse(saved);
22 |         // Ensure no duplicates in the starting wishlist
23 |         const uniqueIds = Array.from(new Set(parsed)).filter(id => typeof id === 'number');
24 |         requestAnimationFrame(() => setWishlist(uniqueIds as number[]));
25 |       } catch (e) {
26 |         console.error('Failed to parse wishlist', e);
27 |       }
28 |     }
29 |   }, []);
30 | 
31 |   // Save to localStorage whenever it changes
32 |   useEffect(() => {
33 |     localStorage.setItem('wishlist', JSON.stringify(wishlist));
34 |   }, [wishlist]);
35 | 
36 |   const toggleWishlist = React.useCallback((productId: number) => {
37 |     setWishlist((prev) =>
38 |       prev.includes(productId)
39 |         ? prev.filter((id) => id !== productId)
40 |         : [...prev, productId]
41 |     );
42 |   }, []);
43 | 
44 |   const isInWishlist = React.useCallback((productId: number) => wishlist.includes(productId), [wishlist]);
45 | 
46 |   return (
47 |     <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
48 |       {children}
49 |     </WishlistContext.Provider>
50 |   );
51 | }
52 | 
53 | export function useWishlist() {
54 |   const context = useContext(WishlistContext);
55 |   if (context === undefined) {
56 |     throw new Error('useWishlist must be used within a WishlistProvider');
57 |   }
58 |   return context;
59 | }
60 |
```

### File: `apps/web/.eslintrc.json`

> 4 lines | 0.0 KB

```json
1 | {
2 |   "extends": "next"
3 | }
4 |
```

### File: `apps/web/middleware.ts`

> 54 lines | 1.7 KB

```typescript
 1 | import { type NextRequest, NextResponse } from 'next/server'
 2 | import { updateSession } from '@/lib/supabase/middleware'
 3 | import { createServerClient, type CookieOptions } from '@supabase/ssr'
 4 | 
 5 | export async function middleware(request: NextRequest) {
 6 |   // Update session
 7 |   let response = await updateSession(request)
 8 | 
 9 |   const supabase = createServerClient(
10 |     process.env.NEXT_PUBLIC_SUPABASE_URL!,
11 |     process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
12 |     {
13 |       cookies: {
14 |         get(name: string) {
15 |           return request.cookies.get(name)?.value
16 |         },
17 |         set(name: string, value: string, options: CookieOptions) {
18 |           response.cookies.set({ name, value, ...options })
19 |         },
20 |         remove(name: string, options: CookieOptions) {
21 |           response.cookies.set({ name, value: '', ...options })
22 |         },
23 |       },
24 |     }
25 |   )
26 | 
27 |   const { data: { user } } = await supabase.auth.getUser()
28 | 
29 |   const protectedRoutes = ['/profile', '/wishlist', '/cart']
30 |   const isProtectedRoute = protectedRoutes.some(route => request.nextUrl.pathname.startsWith(route))
31 | 
32 |   if (isProtectedRoute && !user) {
33 |     const url = request.nextUrl.clone()
34 |     url.pathname = '/login'
35 |     url.searchParams.set('next', request.nextUrl.pathname)
36 |     return NextResponse.redirect(url)
37 |   }
38 | 
39 |   return response
40 | }
41 | 
42 | export const config = {
43 |   matcher: [
44 |     /*
45 |      * Match all request paths except for the ones starting with:
46 |      * - _next/static (static files)
47 |      * - _next/image (image optimization files)
48 |      * - favicon.ico (favicon file)
49 |      * Feel free to modify this pattern to include more paths.
50 |      */
51 |     '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
52 |   ],
53 | }
54 |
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

> 47 lines | 1.1 KB

```typescript
 1 | import type {NextConfig} from 'next';
 2 | 
 3 | const nextConfig: NextConfig = {
 4 |   reactStrictMode: true,
 5 |   typescript: {
 6 |     ignoreBuildErrors: false,
 7 |   },
 8 |   // Allow access to remote image placeholder.
 9 |   images: {
10 |     remotePatterns: [
11 |       {
12 |         protocol: 'https',
13 |         hostname: 'picsum.photos',
14 |       },
15 |       {
16 |         protocol: 'https',
17 |         hostname: 'lh3.googleusercontent.com',
18 |       },
19 |       {
20 |         protocol: 'https',
21 |         hostname: 'api.dicebear.com',
22 |       },
23 |       {
24 |         protocol: 'https',
25 |         hostname: 'cvvwgxioeubakkilbkhp.supabase.co',
26 |       },
27 |     ],
28 |   },
29 |   output: 'standalone',
30 |   transpilePackages: ['motion'],
31 |   turbopack: {
32 |     // Empty turbopack config to silence the error/warning
33 |   },
34 |   webpack: (config, {dev}) => {
35 |     // HMR is disabled in AI Studio via DISABLE_HMR env var.
36 |     // Do not modifyâ€”file watching is disabled to prevent flickering during agent edits.
37 |     if (dev && process.env.DISABLE_HMR === 'true') {
38 |       config.watchOptions = {
39 |         ignored: /.*/,
40 |       };
41 |     }
42 |     return config;
43 |   },
44 | };
45 | 
46 | export default nextConfig;
47 |
```

### File: `apps/web/package.json`

> 53 lines | 1.4 KB

```json
 1 | {
 2 |   "name": "web",
 3 |   "version": "0.1.0",
 4 |   "private": true,
 5 |   "scripts": {
 6 |     "dev": "next dev --port 3000 --turbopack",
 7 |     "build": "next build",
 8 |     "start": "next start",
 9 |     "lint": "eslint .",
10 |     "clean": "next clean"
11 |   },
12 |   "dependencies": {
13 |     "@base-ui/react": "^1.4.1",
14 |     "@google/genai": "^1.52.0",
15 |     "@hookform/resolvers": "^5.2.2",
16 |     "@supabase/ssr": "^0.10.3",
17 |     "@supabase/supabase-js": "^2.105.4",
18 |     "autoprefixer": "^10.4.21",
19 |     "class-variance-authority": "^0.7.1",
20 |     "clsx": "^2.1.1",
21 |     "framer-motion": "^12.38.0",
22 |     "lucide-react": "^1.14.0",
23 |     "motion": "^12.23.24",
24 |     "next": "^15.3.3",
25 |     "next-themes": "^0.4.6",
26 |     "postcss": "^8.5.14",
27 |     "react": "^19.2.1",
28 |     "react-dom": "^19.2.1",
29 |     "react-hook-form": "^7.75.0",
30 |     "react-icons": "^5.6.0",
31 |     "tailwind-merge": "^3.3.1",
32 |     "zod": "^4.4.3"
33 |   },
34 |   "devDependencies": {
35 |     "@tailwindcss/postcss": "4.2.4",
36 |     "@tailwindcss/typography": "^0.5.19",
37 |     "@types/node": "^25.6.0",
38 |     "@types/react": "^19",
39 |     "@types/react-dom": "^19",
40 |     "eslint": "^9.39.4",
41 |     "eslint-config-next": "15.3.3",
42 |     "firebase-tools": "^15.17.0",
43 |     "tailwindcss": "4.2.4",
44 |     "tw-animate-css": "^1.4.0",
45 |     "typescript": "6.0.3"
46 |   },
47 |   "overrides": {
48 |     "postcss": "^8.5.14",
49 |     "uuid": "^14.0.0",
50 |     "glob": "^13.0.0"
51 |   }
52 | }
53 |
```

### File: `apps/web/tsconfig.json`

> 43 lines | 0.7 KB

```json
 1 | {
 2 |   "compilerOptions": {
 3 |     "target": "ES2017",
 4 |     "lib": [
 5 |       "dom",
 6 |       "dom.iterable",
 7 |       "esnext"
 8 |     ],
 9 |     "allowJs": true,
10 |     "skipLibCheck": true,
11 |     "strict": true,
12 |     "noEmit": true,
13 |     "esModuleInterop": true,
14 |     "module": "esnext",
15 |     "moduleResolution": "bundler",
16 |     "resolveJsonModule": true,
17 |     "isolatedModules": true,
18 |     "jsx": "preserve",
19 |     "incremental": true,
20 |     "plugins": [
21 |       {
22 |         "name": "next"
23 |       }
24 |     ],
25 |     "baseUrl": ".",
26 |     "paths": {
27 |       "@/*": [
28 |         "./*"
29 |       ]
30 |     }
31 |   },
32 |   "include": [
33 |     "next-env.d.ts",
34 |     "**/*.ts",
35 |     "**/*.tsx",
36 |     ".next/types/**/*.ts",
37 |     ".next/dev/types/**/*.ts"
38 |   ],
39 |   "exclude": [
40 |     "node_modules"
41 |   ]
42 | }
43 |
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

> 23 lines | 0.5 KB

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
11 |     "dev:admin": "turbo run dev --filter=admin",
12 |     "build:web": "turbo run build --filter=web",
13 |     "build:admin": "turbo run build --filter=admin"
14 |   },
15 |   "devDependencies": {
16 |     "turbo": "^2.0.0"
17 |   },
18 |   "packageManager": "pnpm@9.0.0",
19 |   "engines": {
20 |     "node": ">=20"
21 |   }
22 | }
23 |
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

> 18 lines | 0.5 KB

```json
 1 | {
 2 |   "version": 1,
 3 |   "skills": {
 4 |     "supabase": {
 5 |       "source": "supabase/agent-skills",
 6 |       "sourceType": "github",
 7 |       "skillPath": "skills/supabase/SKILL.md",
 8 |       "computedHash": "5e179217b674b2c9617e54b09578b1119a315c784c22a9f22d940926de082d87"
 9 |     },
10 |     "supabase-postgres-best-practices": {
11 |       "source": "supabase/agent-skills",
12 |       "sourceType": "github",
13 |       "skillPath": "skills/supabase-postgres-best-practices/SKILL.md",
14 |       "computedHash": "8e41c7417894e6f394614ee7ca3ee5322b1e58d890255d441f42dea98732597f"
15 |     }
16 |   }
17 | }
18 |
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

> 20 lines | 0.5 KB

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
15 |     "jsx": "preserve",
16 |     "incremental": true
17 |   },
18 |   "exclude": ["node_modules", "apps", "packages"]
19 | }
20 |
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

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Plus, Search, Edit2, Trash2, Eye } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const PRODUCTS = [
  { id: 1, name: "AI Content Pack", category: "Digital", price: 49, stock: "∞", status: "Active", sales: 412 },
  { id: 2, name: "React Dashboard Kit", category: "Template", price: 129, stock: "∞", status: "Active", sales: 198 },
  { id: 3, name: "Brand Identity Pack", category: "Design", price: 89, stock: "∞", status: "Active", sales: 87 },
  { id: 4, name: "UI Components Bundle", category: "Template", price: 59, stock: "∞", status: "Active", sales: 321 },
  { id: 5, name: "E-Commerce Starter", category: "Template", price: 199, stock: "∞", status: "Draft", sales: 0 },
  { id: 6, name: "Motion Graphics Pack", category: "Digital", price: 39, stock: "∞", status: "Active", sales: 156 },
  { id: 7, name: "SEO Audit Toolkit", category: "Tool", price: 29, stock: "∞", status: "Active", sales: 204 },
];

const STATUS_STYLE: Record<string, string> = {
  Active: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Draft: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  Archived: "bg-secondary text-muted-foreground",
};

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const filtered = PRODUCTS.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.3em] mb-2">
          <ShoppingBag className="size-4" />
          <span>Catalogue</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tighter uppercase">Products</h1>
            <p className="text-muted-foreground font-medium text-sm mt-1">{PRODUCTS.length} products in your catalogue</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:bg-primary/90 transition-all hover:scale-105 active:scale-100">
            <Plus className="size-4" /> Add Product
          </button>
        </div>
      </motion.div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full pl-11 pr-4 py-3 bg-card border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all"
        />
      </div>

      {/* Table */}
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
                {["Product", "Category", "Price", "Sales", "Status", "Actions"].map((h) => (
                  <th key={h} className="text-left px-6 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((product, idx) => (
                <motion.tr
                  key={product.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.04 }}
                  className="border-b border-border/10 hover:bg-secondary/10 transition-colors group"
                >
                  <td className="px-6 py-4 font-bold">{product.name}</td>
                  <td className="px-6 py-4 text-muted-foreground text-xs font-semibold uppercase tracking-wide">{product.category}</td>
                  <td className="px-6 py-4 font-bold">{formatCurrency(product.price)}</td>
                  <td className="px-6 py-4 font-semibold">{product.sales.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${STATUS_STYLE[product.status]}`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 rounded-lg hover:bg-secondary/50 text-muted-foreground hover:text-foreground transition-colors">
                        <Eye className="size-3.5" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-secondary/50 text-muted-foreground hover:text-primary transition-colors">
                        <Edit2 className="size-3.5" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors">
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

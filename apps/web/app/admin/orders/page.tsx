"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Search, ArrowLeft } from "lucide-react";

const ALL_STATUSES = ["All", "Completed", "Processing", "Refunded"];

export default function OrdersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider mb-4 border-b border-border/40 pb-4">
          <Link href="/admin" className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="size-3.5" />
            <span>Back to Dashboard</span>
          </Link>
          <span className="text-muted-foreground/30 hidden sm:inline">|</span>
          <div className="flex items-center gap-1.5 text-primary">
            <ShoppingCart className="size-3.5" />
            <span>Management</span>
          </div>
        </div>
        <h1 className="text-3xl font-black tracking-tighter uppercase">Orders</h1>
        <p className="text-muted-foreground font-medium text-sm mt-1">0 total orders</p>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order ID or customer..."
            className="w-full pl-11 pr-4 py-3 bg-card border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {ALL_STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wide transition-all ${
                statusFilter === s
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border/60 text-muted-foreground hover:text-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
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
                {["Order", "Customer", "Product", "Amount", "Status", "Date"].map((h) => (
                  <th key={h} className="text-left px-6 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={6}>
                  <div className="flex flex-col items-center justify-center py-20 text-center px-6">
                    <div className="size-14 rounded-2xl bg-secondary/40 flex items-center justify-center mb-4">
                      <ShoppingCart className="size-6 text-muted-foreground" />
                    </div>
                    <p className="text-sm font-bold text-muted-foreground">No orders yet</p>
                    <p className="text-xs text-muted-foreground/60 mt-1">Orders will appear here once customers start purchasing.</p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

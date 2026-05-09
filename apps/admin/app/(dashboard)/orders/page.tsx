"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Search } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";

const ORDERS = [
  { id: "#SR-1024", customer: "Arjun M.", email: "arjun@example.com", product: "AI Content Pack", amount: 49, status: "Completed", date: "2026-05-09" },
  { id: "#SR-1023", customer: "Priya S.", email: "priya@example.com", product: "React Dashboard Kit", amount: 129, status: "Processing", date: "2026-05-09" },
  { id: "#SR-1022", customer: "Liam T.", email: "liam@example.com", product: "Custom Dev – MVP", amount: 2500, status: "Completed", date: "2026-05-08" },
  { id: "#SR-1021", customer: "Sara K.", email: "sara@example.com", product: "Brand Identity Pack", amount: 89, status: "Refunded", date: "2026-05-08" },
  { id: "#SR-1020", customer: "Noah R.", email: "noah@example.com", product: "UI Components Bundle", amount: 59, status: "Completed", date: "2026-05-07" },
  { id: "#SR-1019", customer: "Mia L.", email: "mia@example.com", product: "Motion Graphics Pack", amount: 39, status: "Completed", date: "2026-05-07" },
  { id: "#SR-1018", customer: "Raj P.", email: "raj@example.com", product: "SEO Audit Toolkit", amount: 29, status: "Processing", date: "2026-05-06" },
];

const STATUS_STYLE: Record<string, string> = {
  Completed: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Processing: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  Refunded: "bg-red-500/10 text-red-600 dark:text-red-400",
};

const ALL_STATUSES = ["All", "Completed", "Processing", "Refunded"];

export default function OrdersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = ORDERS.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.3em] mb-2">
          <ShoppingCart className="size-4" />
          <span>Management</span>
        </div>
        <h1 className="text-3xl font-black tracking-tighter uppercase">Orders</h1>
        <p className="text-muted-foreground font-medium text-sm mt-1">{ORDERS.length} total orders</p>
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
        <div className="flex gap-2">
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
              {filtered.map((order, idx) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.04 }}
                  className="border-b border-border/10 hover:bg-secondary/10 transition-colors"
                >
                  <td className="px-6 py-4 font-mono text-xs font-bold text-primary">{order.id}</td>
                  <td className="px-6 py-4">
                    <div className="font-bold">{order.customer}</div>
                    <div className="text-xs text-muted-foreground">{order.email}</div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{order.product}</td>
                  <td className="px-6 py-4 font-bold">{formatCurrency(order.amount)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${STATUS_STYLE[order.status]}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground text-xs">{formatDate(order.date)}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

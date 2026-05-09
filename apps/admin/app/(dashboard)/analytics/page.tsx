"use client";

import React from "react";
import { motion } from "framer-motion";
import { BarChart3, TrendingUp, TrendingDown, ArrowUpRight } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const MONTHLY = [
  { month: "Nov", revenue: 8200, orders: 142 },
  { month: "Dec", revenue: 12400, orders: 198 },
  { month: "Jan", revenue: 9800, orders: 161 },
  { month: "Feb", revenue: 11200, orders: 184 },
  { month: "Mar", revenue: 14600, orders: 221 },
  { month: "Apr", revenue: 13100, orders: 207 },
  { month: "May", revenue: 16850, orders: 271 },
];

const TOP_PRODUCTS = [
  { name: "AI Content Pack", revenue: 20188, growth: "+18.2%" },
  { name: "React Dashboard Kit", revenue: 25542, growth: "+11.4%" },
  { name: "UI Components Bundle", revenue: 18939, growth: "+24.7%" },
  { name: "SEO Audit Toolkit", revenue: 5916, growth: "+9.1%" },
  { name: "Motion Graphics Pack", revenue: 6084, growth: "+6.3%" },
];

const maxRevenue = Math.max(...MONTHLY.map((m) => m.revenue));

export default function AnalyticsPage() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.3em] mb-2">
          <BarChart3 className="size-4" />
          <span>Insights</span>
        </div>
        <h1 className="text-3xl font-black tracking-tighter uppercase">Analytics</h1>
        <p className="text-muted-foreground font-medium text-sm mt-1">Revenue and order trends for the last 7 months.</p>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: "Total Revenue", value: formatCurrency(86150), change: "+12.5%", up: true },
          { label: "Total Orders", value: "1,384", change: "+8.2%", up: true },
          { label: "Avg. Order Value", value: formatCurrency(62.3), change: "-2.1%", up: false },
        ].map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.07 }}
            className="bg-card border border-border/60 rounded-2xl p-5"
          >
            <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">{stat.label}</p>
            <div className="flex items-end justify-between">
              <span className="text-2xl font-black tracking-tight">{stat.value}</span>
              <span className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${stat.up ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-red-500/10 text-red-600 dark:text-red-400"}`}>
                {stat.up ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
                {stat.change}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-card border border-border/60 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-black uppercase tracking-widest">Monthly Revenue</h2>
            <button className="flex items-center gap-1 text-xs font-bold text-primary hover:underline">
              Export <ArrowUpRight className="size-3" />
            </button>
          </div>
          <div className="flex items-end gap-3 h-48">
            {MONTHLY.map((m, idx) => (
              <motion.div
                key={m.month}
                initial={{ height: 0 }}
                animate={{ height: `${(m.revenue / maxRevenue) * 100}%` }}
                transition={{ delay: 0.3 + idx * 0.06, duration: 0.5, ease: "easeOut" }}
                className="flex-1 flex flex-col items-center justify-end gap-2 group"
              >
                <span className="text-[10px] font-bold text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                  {formatCurrency(m.revenue / 1000)}k
                </span>
                <div
                  className="w-full rounded-t-lg bg-primary/80 hover:bg-primary transition-colors cursor-pointer"
                  style={{ height: `${(m.revenue / maxRevenue) * 100}%` }}
                />
                <span className="text-[10px] font-bold text-muted-foreground">{m.month}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Top Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card border border-border/60 rounded-2xl p-6"
        >
          <h2 className="text-sm font-black uppercase tracking-widest mb-6">Top Products</h2>
          <div className="space-y-4">
            {TOP_PRODUCTS.map((p, idx) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + idx * 0.06 }}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="size-6 rounded-full bg-primary/10 text-primary text-[10px] font-black flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-semibold truncate">{p.name}</span>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xs font-bold">{formatCurrency(p.revenue)}</div>
                  <div className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">{p.growth}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

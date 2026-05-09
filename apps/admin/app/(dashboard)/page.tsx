"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  TrendingUp, TrendingDown, DollarSign, ShoppingBag,
  Users, ShoppingCart, ArrowUpRight, Activity,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const STATS = [
  {
    label: "Total Revenue",
    value: formatCurrency(48250),
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    label: "Total Orders",
    value: "1,284",
    change: "+8.2%",
    trend: "up",
    icon: ShoppingCart,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    label: "Active Products",
    value: "64",
    change: "+3",
    trend: "up",
    icon: ShoppingBag,
    color: "text-violet-500",
    bg: "bg-violet-500/10",
  },
  {
    label: "Total Users",
    value: "3,921",
    change: "-1.8%",
    trend: "down",
    icon: Users,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
];

const RECENT_ORDERS = [
  { id: "#SR-1024", customer: "Arjun M.", product: "AI Content Pack", amount: formatCurrency(49), status: "Completed", date: "May 9, 2026" },
  { id: "#SR-1023", customer: "Priya S.", product: "React Dashboard Kit", amount: formatCurrency(129), status: "Processing", date: "May 9, 2026" },
  { id: "#SR-1022", customer: "Liam T.", product: "Custom Dev – MVP", amount: formatCurrency(2500), status: "Completed", date: "May 8, 2026" },
  { id: "#SR-1021", customer: "Sara K.", product: "Brand Identity Pack", amount: formatCurrency(89), status: "Refunded", date: "May 8, 2026" },
  { id: "#SR-1020", customer: "Noah R.", product: "UI Components Bundle", amount: formatCurrency(59), status: "Completed", date: "May 7, 2026" },
];

const STATUS_STYLE: Record<string, string> = {
  Completed: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Processing: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  Refunded: "bg-red-500/10 text-red-600 dark:text-red-400",
};

export default function OverviewPage() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.3em] mb-2">
          <Activity className="size-4" />
          <span>Dashboard</span>
        </div>
        <h1 className="text-3xl font-black tracking-tighter uppercase">
          Overview
        </h1>
        <p className="text-muted-foreground font-medium text-sm mt-1">
          Welcome back. Here&apos;s what&apos;s happening with Solo Risk today.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.07 }}
            className="bg-card border border-border/60 rounded-2xl p-5 hover:border-primary/30 hover:shadow-md transition-all duration-300 group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`size-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`size-5 ${stat.color}`} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
                stat.trend === "up"
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "bg-red-500/10 text-red-600 dark:text-red-400"
              }`}>
                {stat.trend === "up"
                  ? <TrendingUp className="size-3" />
                  : <TrendingDown className="size-3" />
                }
                {stat.change}
              </div>
            </div>
            <div className="text-2xl font-black tracking-tight mb-1">{stat.value}</div>
            <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Recent Orders Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="bg-card border border-border/60 rounded-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/40">
          <h2 className="text-sm font-black uppercase tracking-widest">Recent Orders</h2>
          <button className="flex items-center gap-1 text-xs font-bold text-primary hover:underline">
            View All <ArrowUpRight className="size-3" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/20">
                {["Order ID", "Customer", "Product", "Amount", "Status", "Date"].map((h) => (
                  <th key={h} className="text-left px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RECENT_ORDERS.map((order, idx) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 + idx * 0.05 }}
                  className="border-b border-border/10 hover:bg-secondary/10 transition-colors"
                >
                  <td className="px-6 py-4 font-mono text-xs font-bold text-primary">{order.id}</td>
                  <td className="px-6 py-4 font-semibold">{order.customer}</td>
                  <td className="px-6 py-4 text-muted-foreground">{order.product}</td>
                  <td className="px-6 py-4 font-bold">{order.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${STATUS_STYLE[order.status]}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground text-xs">{order.date}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

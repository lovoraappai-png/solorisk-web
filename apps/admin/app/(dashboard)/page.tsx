"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  DollarSign, ShoppingBag, Users, ShoppingCart, Activity, ArrowUpRight,
} from "lucide-react";

const STATS = [
  { label: "Total Revenue", value: "$0.00", icon: DollarSign, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { label: "Total Orders", value: "0", icon: ShoppingCart, color: "text-blue-500", bg: "bg-blue-500/10" },
  { label: "Active Products", value: "0", icon: ShoppingBag, color: "text-violet-500", bg: "bg-violet-500/10" },
  { label: "Total Users", value: "0", icon: Users, color: "text-amber-500", bg: "bg-amber-500/10" },
];

export default function OverviewPage() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.3em] mb-2">
          <Activity className="size-4" />
          <span>Dashboard</span>
        </div>
        <h1 className="text-3xl font-black tracking-tighter uppercase">Overview</h1>
        <p className="text-muted-foreground font-medium text-sm mt-1">
          Welcome to Solo Risk Admin. Connect your data to get started.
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

      {/* Empty Orders */}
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
        <div className="flex flex-col items-center justify-center py-20 text-center px-6">
          <div className="size-14 rounded-2xl bg-secondary/40 flex items-center justify-center mb-4">
            <ShoppingCart className="size-6 text-muted-foreground" />
          </div>
          <p className="text-sm font-bold text-muted-foreground">No orders yet</p>
          <p className="text-xs text-muted-foreground/60 mt-1">Orders will appear here once customers start purchasing.</p>
        </div>
      </motion.div>
    </div>
  );
}

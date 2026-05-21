"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BarChart3, ArrowLeft } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider mb-4 border-b border-border/40 pb-4">
          <Link href="/admin" className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="size-3.5" />
            <span>Back to Dashboard</span>
          </Link>
          <span className="text-muted-foreground/30 hidden sm:inline">|</span>
          <div className="flex items-center gap-1.5 text-primary">
            <BarChart3 className="size-3.5" />
            <span>Insights</span>
          </div>
        </div>
        <h1 className="text-3xl font-black tracking-tighter uppercase">Analytics</h1>
        <p className="text-muted-foreground font-medium text-sm mt-1">Revenue and order trends will appear here once data is available.</p>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: "Total Revenue", value: "$0.00" },
          { label: "Total Orders", value: "0" },
          { label: "Avg. Order Value", value: "$0.00" },
        ].map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.07 }}
            className="bg-card border border-border/60 rounded-2xl p-5"
          >
            <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">{stat.label}</p>
            <span className="text-2xl font-black tracking-tight">{stat.value}</span>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Empty State */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-card border border-border/60 rounded-2xl p-6 flex flex-col"
        >
          <h2 className="text-sm font-black uppercase tracking-widest mb-6">Monthly Revenue</h2>
          <div className="flex-1 flex flex-col items-center justify-center py-16 text-center">
            <div className="size-14 rounded-2xl bg-secondary/40 flex items-center justify-center mb-4">
              <BarChart3 className="size-6 text-muted-foreground" />
            </div>
            <p className="text-sm font-bold text-muted-foreground">No data yet</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Revenue chart will populate after your first order.</p>
          </div>
        </motion.div>

        {/* Top Products Empty State */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card border border-border/60 rounded-2xl p-6 flex flex-col"
        >
          <h2 className="text-sm font-black uppercase tracking-widest mb-6">Top Products</h2>
          <div className="flex-1 flex flex-col items-center justify-center py-10 text-center">
            <div className="size-14 rounded-2xl bg-secondary/40 flex items-center justify-center mb-4">
              <BarChart3 className="size-6 text-muted-foreground" />
            </div>
            <p className="text-sm font-bold text-muted-foreground">No data yet</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Top products will appear once orders are placed.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

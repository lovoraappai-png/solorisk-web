'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { DollarSign, ShoppingBag, Users, ShoppingCart, Activity, ArrowUpRight } from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'
import Link from 'next/link'

interface Props {
  stats: {
    totalRevenue: number
    totalOrders: number
    totalProducts: number
    totalUsers: number
  }
  recentOrders: any[]
}

export default function AdminOverviewClient({ stats, recentOrders }: Props) {
  const STATS = [
    { label: 'Total Revenue', value: formatCurrency(stats.totalRevenue), icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { label: 'Total Orders', value: stats.totalOrders.toString(), icon: ShoppingCart, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Active Products', value: stats.totalProducts.toString(), icon: ShoppingBag, color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
    { label: 'Total Users', value: stats.totalUsers.toString(), icon: Users, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  ]

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.3em] mb-2">
          <Activity className="size-4" />
          <span>Dashboard</span>
        </div>
        <h1 className="text-3xl font-black tracking-tighter uppercase">Overview</h1>
      </motion.div>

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

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="bg-card border border-border/60 rounded-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/40">
          <h2 className="text-sm font-black uppercase tracking-widest">Recent Orders</h2>
          <Link href="/admin/orders" className="flex items-center gap-1 text-xs font-bold text-primary hover:underline">
            View All <ArrowUpRight className="size-3" />
          </Link>
        </div>
        {recentOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center px-6">
            <ShoppingCart className="size-6 text-muted-foreground mb-4" />
            <p className="text-sm font-bold text-muted-foreground">No orders yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/40 bg-secondary/20">
                  {['Order', 'Customer', 'Items', 'Amount', 'Status', 'Date'].map((h) => (
                    <th key={h} className="text-left px-6 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-border/20 hover:bg-secondary/10 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs">{order.id.slice(0, 8).toUpperCase()}</td>
                    <td className="px-6 py-4 font-medium">{order.profiles?.full_name || order.profiles?.email || '—'}</td>
                    <td className="px-6 py-4 text-muted-foreground">{order.order_items?.length ?? 0}</td>
                    <td className="px-6 py-4 font-black">{formatCurrency(order.amount)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                        order.status === 'completed' ? 'bg-emerald-500/10 text-emerald-600'
                        : order.status === 'failed' ? 'bg-red-500/10 text-red-600'
                        : 'bg-orange-500/10 text-orange-600'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground text-xs">{formatDate(order.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>
    </div>
  )
}

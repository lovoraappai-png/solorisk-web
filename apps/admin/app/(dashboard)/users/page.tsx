"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Users, Search, Shield, ShieldCheck, ShieldOff } from "lucide-react";
import { formatDate } from "@/lib/utils";

const USERS = [
  { id: 1, name: "Arjun M.", email: "arjun@example.com", role: "Customer", orders: 7, joined: "2025-11-02", status: "Active" },
  { id: 2, name: "Priya S.", email: "priya@example.com", role: "Customer", orders: 3, joined: "2026-01-15", status: "Active" },
  { id: 3, name: "Rik Risk", email: "solorisk.business@gmail.com", role: "Admin", orders: 0, joined: "2025-06-01", status: "Active" },
  { id: 4, name: "Liam T.", email: "liam@example.com", role: "Customer", orders: 12, joined: "2025-09-20", status: "Active" },
  { id: 5, name: "Sara K.", email: "sara@example.com", role: "Customer", orders: 2, joined: "2026-02-10", status: "Suspended" },
  { id: 6, name: "Noah R.", email: "noah@example.com", role: "Customer", orders: 5, joined: "2025-12-05", status: "Active" },
  { id: 7, name: "Mia L.", email: "mia@example.com", role: "Customer", orders: 1, joined: "2026-04-18", status: "Active" },
];

const STATUS_STYLE: Record<string, string> = {
  Active: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Suspended: "bg-red-500/10 text-red-600 dark:text-red-400",
};

const ROLE_ICON: Record<string, typeof Shield> = {
  Admin: ShieldCheck,
  Customer: Shield,
};

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const filtered = USERS.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.3em] mb-2">
          <Users className="size-4" />
          <span>Management</span>
        </div>
        <h1 className="text-3xl font-black tracking-tighter uppercase">Users</h1>
        <p className="text-muted-foreground font-medium text-sm mt-1">{USERS.length} registered users</p>
      </motion.div>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email..."
          className="w-full pl-11 pr-4 py-3 bg-card border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
        />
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
                {["User", "Role", "Orders", "Joined", "Status", "Actions"].map((h) => (
                  <th key={h} className="text-left px-6 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((user, idx) => {
                const RoleIcon = ROLE_ICON[user.role] ?? Shield;
                return (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.04 }}
                    className="border-b border-border/10 hover:bg-secondary/10 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-black text-primary">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold">{user.name}</div>
                          <div className="text-xs text-muted-foreground">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-xs font-bold">
                        <RoleIcon className={`size-3.5 ${user.role === "Admin" ? "text-primary" : "text-muted-foreground"}`} />
                        {user.role}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold">{user.orders}</td>
                    <td className="px-6 py-4 text-muted-foreground text-xs">{formatDate(user.joined)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${STATUS_STYLE[user.status]}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive">
                        <ShieldOff className="size-3.5" />
                      </button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

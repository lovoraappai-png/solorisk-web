"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  User, 
  Mail, 
  Package, 
  Settings, 
  LogOut, 
  Shield, 
  ShoppingBag,
  ExternalLink,
  Lock,
  ArrowRight,
  ArrowLeft
} from "lucide-react";
import { useAuth } from "@/lib/auth-provider";
import { Button } from "@/components/ui/button";
import { cn, formatDate, formatCurrency } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

// Mock data for initial UI - will be replaced with real Supabase calls later
const MOCK_ORDERS = [
  {
    id: "ORD-7291",
    date: "2026-04-12",
    amount: 149.00,
    status: "Completed",
    items: ["AI Content Pack Pro", "React Dashboard Template"]
  },
  {
    id: "ORD-6820",
    date: "2026-03-28",
    amount: 59.00,
    status: "Completed",
    items: ["Custom Icon Set"]
  }
];

export default function ProfilePage() {
  const { user, profile, role, signOut, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="size-8 border-b-2 border-primary rounded-full"
        />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <div className="size-20 rounded-3xl bg-secondary/20 flex items-center justify-center mb-6">
          <Shield className="size-10 text-muted-foreground" />
        </div>
        <h1 className="text-3xl font-black tracking-tighter uppercase mb-2">Access Denied</h1>
        <p className="text-muted-foreground mb-8 max-w-sm">Please sign in to view your profile and purchase history.</p>
        <Link href="/login">
          <Button className="rounded-xl px-8 h-12 font-bold uppercase tracking-widest gap-2">
            Sign In <ArrowRight className="size-4" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors group"
          >
            <ArrowLeft className="size-4 group-hover:-translate-x-1 transition-transform" />
            Back to Marketplace
          </Link>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar / User Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-4 space-y-6"
          >
            <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 shadow-xl">
              <div className="flex flex-col items-center text-center mb-8">
                <div className="relative mb-4">
                  <div className="size-24 rounded-3xl bg-primary/10 flex items-center justify-center overflow-hidden border-2 border-primary/20">
                    {profile?.avatar_url ? (
                      <Image 
                        src={profile.avatar_url} 
                        alt={profile.full_name || 'User'} 
                        width={96} 
                        height={96}
                        className="object-cover"
                      />
                    ) : (
                      <User className="size-10 text-primary" />
                    )}
                  </div>
                  {role === 'admin' && (
                    <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                      Admin
                    </div>
                  )}
                </div>
                <h2 className="text-2xl font-black tracking-tighter uppercase mb-1">
                  {profile?.full_name || "New Explorer"}
                </h2>
                <p className="text-sm text-muted-foreground font-medium flex items-center gap-1.5">
                  <Mail className="size-3" /> {user.email}
                </p>
                <p className="text-[10px] text-muted-foreground/60 font-bold uppercase tracking-widest mt-4">
                  Joined {formatDate(profile?.created_at || new Date().toISOString())}
                </p>
              </div>

              <nav className="space-y-1">
                {[
                  { id: "overview", label: "Overview", icon: User },
                  { id: "orders", label: "Purchase History", icon: ShoppingBag },
                  { id: "settings", label: "Account Settings", icon: Settings },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
                      activeTab === tab.id 
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                    )}
                  >
                    <tab.icon className="size-4" />
                    {tab.label}
                  </button>
                ))}
                <button 
                  onClick={() => signOut()}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-destructive hover:bg-destructive/10 transition-all mt-4"
                >
                  <LogOut className="size-4" />
                  Logout
                </button>
              </nav>
            </div>

            {role === 'admin' && (
              <Link href="/admin" className="block">
                <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 hover:bg-primary/10 transition-colors group">
                  <div className="flex items-center justify-between mb-2">
                    <Shield className="size-5 text-primary" />
                    <ExternalLink className="size-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="font-black text-sm uppercase tracking-widest text-primary">Admin Dashboard</h3>
                  <p className="text-xs text-primary/70 mt-1">Manage products, orders, and users.</p>
                </div>
              </Link>
            )}
          </motion.div>

          {/* Main Content Area */}
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-8"
          >
            {activeTab === "overview" && (
              <div className="space-y-8">
                <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
                  <h3 className="text-xl font-black uppercase tracking-tighter mb-6">Profile Overview</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 rounded-2xl bg-secondary/20 border border-border/20">
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Full Name</p>
                      <p className="font-bold">{profile?.full_name || "Not set"}</p>
                    </div>
                    <div className="p-6 rounded-2xl bg-secondary/20 border border-border/20">
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Email Address</p>
                      <p className="font-bold">{user.email}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-black uppercase tracking-tighter">Recent Orders</h3>
                    <button 
                      onClick={() => setActiveTab("orders")}
                      className="text-xs font-black uppercase tracking-widest text-primary hover:underline"
                    >
                      View All
                    </button>
                  </div>
                  <div className="space-y-4">
                    {MOCK_ORDERS.length > 0 ? (
                      MOCK_ORDERS.map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-4 rounded-2xl border border-border/40 hover:bg-secondary/10 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="size-10 rounded-xl bg-secondary/40 flex items-center justify-center">
                              <Package className="size-5 text-muted-foreground" />
                            </div>
                            <div>
                              <p className="text-sm font-bold">{order.id}</p>
                              <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{formatDate(order.date)}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-black">{formatCurrency(order.amount)}</p>
                            <span className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600">
                              {order.status}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-10 opacity-50">
                        <ShoppingBag className="size-10 mx-auto mb-2 opacity-20" />
                        <p className="text-sm font-bold">No orders yet</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
                <h3 className="text-xl font-black uppercase tracking-tighter mb-8">Full Purchase History</h3>
                <div className="space-y-6">
                  {MOCK_ORDERS.map((order) => (
                    <div key={order.id} className="p-6 rounded-[1.5rem] border border-border/40 space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">Order ID</p>
                          <p className="font-black text-lg">{order.id}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">Date</p>
                          <p className="font-bold">{formatDate(order.date)}</p>
                        </div>
                      </div>
                      <div className="py-4 border-y border-border/40">
                        <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">Items Purchased</p>
                        <div className="space-y-2">
                          {order.items.map((item, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm font-medium">
                              <div className="size-1.5 rounded-full bg-primary" />
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-[10px] font-black uppercase tracking-widest">
                          {order.status}
                        </span>
                        <div className="flex items-center gap-4">
                          <p className="text-lg font-black">{formatCurrency(order.amount)}</p>
                          <Button variant="outline" size="sm" className="rounded-xl font-bold uppercase tracking-tighter text-[10px] h-9">
                            Invoice
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "settings" && (
              <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl space-y-10">
                <div>
                  <h3 className="text-xl font-black uppercase tracking-tighter mb-6">Security Settings</h3>
                  <div className="p-6 rounded-2xl bg-secondary/10 border border-border/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Lock className="size-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-bold">Password Management</p>
                        <p className="text-xs text-muted-foreground">Request a password reset link to your email.</p>
                      </div>
                    </div>
                    <Link href="/login?message=Check your email to reset your password">
                      <Button 
                        variant="outline" 
                        className="rounded-xl font-black uppercase tracking-widest text-[10px] px-6"
                      >
                        Change Password
                      </Button>
                    </Link>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-black uppercase tracking-tighter mb-6">Danger Zone</h3>
                  <div className="p-6 rounded-2xl bg-destructive/5 border border-destructive/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <p className="font-bold text-destructive">Delete Account</p>
                      <p className="text-xs text-muted-foreground">Permanently remove your account and all purchase history.</p>
                    </div>
                    <Button 
                      variant="destructive" 
                      className="rounded-xl font-black uppercase tracking-widest text-[10px] px-6"
                    >
                      Delete Forever
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  );
}

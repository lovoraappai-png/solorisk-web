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
  ArrowLeft,
  Download,
  Heart,
  Activity,
  Check,
  X,
  Edit2
} from "lucide-react";
import { useAuth } from "@/lib/auth-provider";
import { Button } from "@/components/ui/button";
import { cn, formatDate, formatCurrency } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

import { createClient } from "@/lib/supabase/client";

// Types for orders
interface OrderItem {
  id: string;
  product_name: string;
  price: number;
}

interface Order {
  id: string;
  created_at: string;
  amount: number;
  status: string;
  order_items: OrderItem[];
}

function DownloadsTab({ userId }: { userId: string }) {
  const [purchases, setPurchases] = React.useState<any[]>([])
  const [loading, setLoading] = React.useState(true)
  const [downloading, setDownloading] = React.useState<string | null>(null)

  React.useEffect(() => {
    async function fetchPurchases() {
      const supabase = createClient()
      const { data } = await supabase
        .from('user_purchases')
        .select('*, products(id, title, category)')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
      setPurchases(data ?? [])
      setLoading(false)
    }
    fetchPurchases()
  }, [userId])

  const handleDownload = async (productId: string) => {
    setDownloading(productId)
    try {
      const res = await fetch(`/api/download?productId=${productId}`)
      if (res.redirected) {
        window.location.href = res.url
      } else if (!res.ok) {
        const err = await res.json()
        alert(err.error || 'Download failed')
      }
    } catch {
      alert('Download failed')
    } finally {
      setDownloading(null)
    }
  }

  if (loading) {
    return (
      <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
        <h3 className="text-xl font-black uppercase tracking-tighter mb-8">Your Downloads</h3>
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="h-20 bg-secondary/20 rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
      <h3 className="text-xl font-black uppercase tracking-tighter mb-8">Your Downloads</h3>
      {purchases.length === 0 ? (
        <div className="text-center py-16 opacity-50 border border-dashed border-border/60 rounded-3xl">
          <Download className="size-12 mx-auto mb-4 opacity-20" />
          <p className="text-lg font-black uppercase tracking-tighter mb-1">No Downloads Yet</p>
          <p className="text-sm">Purchased digital items will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {purchases.map((purchase) => {
            const exhausted = purchase.download_count >= purchase.max_downloads
            return (
              <div
                key={purchase.id}
                className="flex items-center justify-between p-5 rounded-2xl border border-border/40 bg-secondary/5"
              >
                <div>
                  <p className="font-bold">{purchase.products?.title}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">
                    {purchase.products?.category}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-1">
                    Downloads: {purchase.download_count} / {purchase.max_downloads}
                  </p>
                </div>
                <Button
                  onClick={() => handleDownload(purchase.products.id)}
                  disabled={exhausted || downloading === purchase.products.id}
                  variant={exhausted ? 'outline' : 'default'}
                  className="rounded-xl font-bold uppercase tracking-tighter text-[10px] px-4 h-10"
                >
                  {exhausted
                    ? 'Limit Reached'
                    : downloading === purchase.products.id
                    ? 'Downloading...'
                    : 'Download'}
                </Button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default function ProfilePage() {
  const { user, profile, role, signOut, isLoading, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  
  // Data state
  const [orders, setOrders] = useState<Order[]>([]);
  const [isOrdersLoading, setIsOrdersLoading] = useState(true);
  
  // Edit state
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ full_name: "", avatar_url: "" });
  const [isSaving, setIsSaving] = useState(false);

  // Fetch orders
  React.useEffect(() => {
    async function fetchOrders() {
      if (!user) return;
      
      try {
        setIsOrdersLoading(true);
        const supabase = createClient();
        
        const { data, error } = await supabase
          .from('orders')
          .select('*, order_items(*)')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });
          
        if (error) throw error;
        setOrders(data || []);
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setIsOrdersLoading(false);
      }
    }
    
    fetchOrders();
  }, [user]);

  // Initialize edit form when entering edit mode
  const handleEditClick = () => {
    setEditForm({
      full_name: profile?.full_name || "",
      avatar_url: profile?.avatar_url || ""
    });
    setIsEditing(true);
  };

  const handleSaveProfile = async () => {
    try {
      setIsSaving(true);
      await updateProfile(editForm);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to save profile:", error);
    } finally {
      setIsSaving(false);
    }
  };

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
                  { id: "downloads", label: "Downloads", icon: Download },
                  { id: "wishlist", label: "Wishlist", icon: Heart },
                  { id: "activity", label: "Recent Activity", icon: Activity },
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
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-black uppercase tracking-tighter">Profile Overview</h3>
                    {!isEditing ? (
                      <button 
                        onClick={handleEditClick}
                        className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary hover:underline"
                      >
                        <Edit2 className="size-3" /> Edit Profile
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setIsEditing(false)}
                          className="flex items-center gap-1 text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-foreground"
                          disabled={isSaving}
                        >
                          <X className="size-3" /> Cancel
                        </button>
                        <button 
                          onClick={handleSaveProfile}
                          className="flex items-center gap-1 text-xs font-black uppercase tracking-widest text-emerald-600 hover:text-emerald-500"
                          disabled={isSaving}
                        >
                          {isSaving ? (
                            <motion.div 
                              animate={{ rotate: 360 }}
                              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                              className="size-3 border-b-2 border-emerald-600 rounded-full"
                            />
                          ) : (
                            <Check className="size-3" />
                          )}
                          Save
                        </button>
                      </div>
                    )}
                  </div>
                  
                  {isEditing ? (
                    <div className="grid grid-cols-1 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="fullName" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Full Name</label>
                        <input 
                          id="fullName"
                          type="text" 
                          value={editForm.full_name}
                          onChange={(e) => setEditForm(prev => ({ ...prev, full_name: e.target.value }))}
                          className="w-full bg-secondary/20 border border-border/40 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/50"
                          placeholder="Enter your full name"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="avatarUrl" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Avatar URL</label>
                        <input 
                          id="avatarUrl"
                          type="text" 
                          value={editForm.avatar_url}
                          onChange={(e) => setEditForm(prev => ({ ...prev, avatar_url: e.target.value }))}
                          className="w-full bg-secondary/20 border border-border/40 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/50"
                          placeholder="https://example.com/avatar.png"
                        />
                      </div>
                    </div>
                  ) : (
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
                  )}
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
                    {isOrdersLoading ? (
                      <div className="space-y-4">
                        {[1, 2].map(i => (
                          <div key={i} className="h-16 bg-secondary/20 rounded-2xl animate-pulse" />
                        ))}
                      </div>
                    ) : orders.length > 0 ? (
                      orders.slice(0, 3).map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-4 rounded-2xl border border-border/40 hover:bg-secondary/10 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="size-10 rounded-xl bg-secondary/40 flex items-center justify-center">
                              <Package className="size-5 text-muted-foreground" />
                            </div>
                            <div>
                              <p className="text-[10px] font-bold text-muted-foreground uppercase truncate max-w-[100px]">{order.id.split('-')[0]}...</p>
                              <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{formatDate(order.created_at)}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-black">{formatCurrency(order.amount)}</p>
                            <span className={cn(
                              "text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full",
                              order.status === 'completed' ? "bg-emerald-500/10 text-emerald-600" : "bg-orange-500/10 text-orange-600"
                            )}>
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
                  {isOrdersLoading ? (
                    <div className="space-y-6">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="h-48 bg-secondary/20 rounded-[1.5rem] animate-pulse" />
                      ))}
                    </div>
                  ) : orders.length > 0 ? (
                    orders.map((order) => (
                    <div key={order.id} className="p-6 rounded-[1.5rem] border border-border/40 space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">Order ID</p>
                          <p className="font-black text-sm">{order.id}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">Date</p>
                          <p className="font-bold">{formatDate(order.created_at)}</p>
                        </div>
                      </div>
                      <div className="py-4 border-y border-border/40">
                        <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">Items Purchased</p>
                        <div className="space-y-2">
                          {order.order_items.map((item, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm font-medium">
                              <div className="size-1.5 rounded-full bg-primary" />
                              {item.product_name}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                          order.status === 'completed' ? "bg-emerald-500/10 text-emerald-600" : "bg-orange-500/10 text-orange-600"
                        )}>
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
                  ))
                  ) : (
                    <div className="text-center py-20 opacity-50 border border-dashed border-border/60 rounded-3xl">
                      <ShoppingBag className="size-12 mx-auto mb-4 opacity-20" />
                      <p className="text-lg font-black uppercase tracking-tighter mb-1">No Orders Found</p>
                      <p className="text-sm">You haven't made any purchases yet.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "downloads" && (
              <DownloadsTab userId={user.id} />
            )}

            {activeTab === "wishlist" && (
              <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
                <h3 className="text-xl font-black uppercase tracking-tighter mb-8">Your Wishlist</h3>
                <div className="text-center py-16 opacity-50 border border-dashed border-border/60 rounded-3xl">
                  <Heart className="size-12 mx-auto mb-4 opacity-20" />
                  <p className="text-lg font-black uppercase tracking-tighter mb-1">Wishlist is Empty</p>
                  <p className="text-sm">Save items you like to view them later.</p>
                </div>
              </div>
            )}

            {activeTab === "activity" && (
              <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
                <h3 className="text-xl font-black uppercase tracking-tighter mb-8">Recent Activity</h3>
                <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border/60 before:to-transparent">
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary text-primary-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                      <User className="size-4" />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl border border-border/40 bg-secondary/10 shadow-sm">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-bold text-sm">Account Created</p>
                        <time className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{formatDate(profile?.created_at || new Date().toISOString())}</time>
                      </div>
                      <p className="text-xs text-muted-foreground">Welcome to Solo Risk!</p>
                    </div>
                  </div>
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
                        <Shield className="size-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-bold">Authentication</p>
                        <p className="text-xs text-muted-foreground">
                          Your account is secured via Google OAuth.
                        </p>
                      </div>
                    </div>
                    
                    <a
                      href="https://myaccount.google.com/security"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        variant="outline"
                        className="rounded-xl font-black uppercase tracking-widest text-[10px] px-6"
                      >
                        Manage Google Account
                      </Button>
                    </a>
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

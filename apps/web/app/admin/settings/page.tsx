"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Settings, Save, Bell, Shield, Globe, Mail, ArrowLeft } from "lucide-react";

const SECTIONS = [
  { id: "general", label: "General", icon: Globe },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "email", label: "Email", icon: Mail },
];

export default function SettingsPage() {
  const [active, setActive] = useState("general");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider mb-4 border-b border-border/40 pb-4">
          <Link href="/admin" className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="size-3.5" />
            <span>Back to Dashboard</span>
          </Link>
          <span className="text-muted-foreground/30 hidden sm:inline">|</span>
          <div className="flex items-center gap-1.5 text-primary">
            <Settings className="size-3.5" />
            <span>Configuration</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-tighter uppercase">Settings</h1>
            <p className="text-muted-foreground font-medium text-sm mt-1">Manage your admin preferences and configuration.</p>
          </div>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:bg-primary/90 transition-all hover:scale-105 active:scale-100"
          >
            <Save className="size-4" />
            {saved ? "Saved!" : "Save Changes"}
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar nav */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-card border border-border/60 rounded-2xl p-3 h-fit space-y-1"
        >
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold w-full transition-all ${
                active === s.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
              }`}
            >
              <s.icon className="size-4" />
              {s.label}
            </button>
          ))}
        </motion.div>

        {/* Settings Panel */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:col-span-3 bg-card border border-border/60 rounded-2xl p-6 space-y-6"
        >
          {active === "general" && (
            <>
              <h2 className="text-sm font-black uppercase tracking-widest border-b border-border/40 pb-4">General Settings</h2>
              {[
                { label: "Store Name", placeholder: "Solo Risk", type: "text" },
                { label: "Store URL", placeholder: "https://solorisk.com", type: "url" },
                { label: "Support Email", placeholder: "solorisk.business@gmail.com", type: "email" },
              ].map((field) => (
                <div key={field.label} className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{field.label}</label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full h-11 px-4 bg-background border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
              ))}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Store Description</label>
                <textarea
                  placeholder="Premium digital assets and custom software solutions."
                  rows={3}
                  className="w-full px-4 py-3 bg-background border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                />
              </div>
            </>
          )}

          {active === "notifications" && (
            <>
              <h2 className="text-sm font-black uppercase tracking-widest border-b border-border/40 pb-4">Notification Preferences</h2>
              {[
                { label: "New Order", desc: "Get notified when a new order is placed." },
                { label: "New User Registration", desc: "Get notified when a new user registers." },
                { label: "Refund Requested", desc: "Get notified when a refund is requested." },
                { label: "Low Stock Alert", desc: "Get notified when a product is low in stock." },
                { label: "Weekly Revenue Report", desc: "Receive a weekly summary of revenue." },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-3 border-b border-border/10 last:border-0">
                  <div>
                    <p className="text-sm font-bold">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-10 h-5 bg-secondary rounded-full peer peer-checked:bg-primary transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-4 after:h-4 after:rounded-full after:bg-white after:shadow after:transition-all peer-checked:after:translate-x-5" />
                  </label>
                </div>
              ))}
            </>
          )}

          {active === "security" && (
            <>
              <h2 className="text-sm font-black uppercase tracking-widest border-b border-border/40 pb-4">Security Settings</h2>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Current Password</label>
                <input type="password" placeholder="••••••••" className="w-full h-11 px-4 bg-background border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">New Password</label>
                <input type="password" placeholder="••••••••" className="w-full h-11 px-4 bg-background border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Confirm New Password</label>
                <input type="password" placeholder="••••••••" className="w-full h-11 px-4 bg-background border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
              <div className="pt-2 border-t border-border/20">
                <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">Two-Factor Authentication</p>
                <div className="flex items-center justify-between p-4 bg-secondary/20 rounded-xl">
                  <div>
                    <p className="text-sm font-bold">Enable 2FA</p>
                    <p className="text-xs text-muted-foreground">Add an extra layer of security to your account.</p>
                  </div>
                  <label className="relative inline-flex cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-10 h-5 bg-secondary rounded-full peer peer-checked:bg-primary transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-4 after:h-4 after:rounded-full after:bg-white after:shadow after:transition-all peer-checked:after:translate-x-5" />
                  </label>
                </div>
              </div>
            </>
          )}

          {active === "email" && (
            <>
              <h2 className="text-sm font-black uppercase tracking-widest border-b border-border/40 pb-4">Email Configuration</h2>
              {[
                { label: "SMTP Host", placeholder: "smtp.gmail.com" },
                { label: "SMTP Port", placeholder: "587" },
                { label: "SMTP Username", placeholder: "solorisk.business@gmail.com" },
                { label: "SMTP Password", placeholder: "••••••••", type: "password" },
                { label: "From Name", placeholder: "Solo Risk" },
                { label: "From Email", placeholder: "solorisk.business@gmail.com" },
              ].map((field) => (
                <div key={field.label} className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{field.label}</label>
                  <input
                    type={field.type ?? "text"}
                    placeholder={field.placeholder}
                    className="w-full h-11 px-4 bg-background border border-border/60 rounded-xl text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
              ))}
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}

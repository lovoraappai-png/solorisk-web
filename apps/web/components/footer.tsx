"use client";

import React from "react";
import Link from "next/link";
import { FaInstagram, FaFacebook, FaYoutube, FaThreads } from "react-icons/fa6";
import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin');
  if (isAdminRoute) return null;
  return (
    <footer className="py-20 border-t border-border/40 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
          <div>
            <div className="text-2xl font-black tracking-tighter mb-2">SOLO RISK</div>
            <p className="text-muted-foreground text-sm font-medium">Engineering the future of digital commerce.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-foreground/40 text-nowrap">Explore</span>
              <Link href="/product" className="text-sm font-semibold hover:text-primary transition-colors">Products</Link>
              <Link href="/solution" className="text-sm font-semibold hover:text-primary transition-colors">Solutions</Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-foreground/40 text-nowrap">Company</span>
              <Link href="/about" className="text-sm font-semibold hover:text-primary transition-colors">About Us</Link>
              <Link href="/ai-content" className="text-sm font-semibold hover:text-primary transition-colors">Ai Content</Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-foreground/40 text-nowrap">Connect</span>
              <a href="mailto:solorisk.business@gmail.com" className="text-sm font-semibold hover:text-primary transition-colors break-all">solorisk.business@gmail.com</a>
              <div className="flex gap-4 mt-2">
                <a href="https://www.instagram.com/solo.risk?igsh=dTdrbHd6NjBpbm5p" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <FaInstagram className="size-5" />
                </a>
                <a href="https://www.threads.com/@solo.risk" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <FaThreads className="size-5" />
                </a>
                <a href="https://youtube.com/@solo-risk?si=O_3oXIMwe6u4cyjN" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <FaYoutube className="size-5" />
                </a>
                <a href="https://www.facebook.com/share/19s5NiPmWf/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <FaFacebook className="size-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-20 pt-10 border-t border-border/20 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
          <p>© 2026 Solo Risk. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-foreground">Privacy</Link>
            <Link href="#" className="hover:text-foreground">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import React from "react";
import { FiArrowRight, FiStar, FiClock } from "react-icons/fi";
import Link from "next/link";
import { MOCK_PRODUCTS } from "@/lib/data";
import { HomeHero } from "@/components/home-hero";
import { ProductCard } from "@/components/product-card";
import { FeatureGrid } from "@/components/feature-grid";

export default function Home() {
  // Get products
  const topSellers = [...MOCK_PRODUCTS]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 3);

  const recentlyAdded = [...MOCK_PRODUCTS]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <main className="relative w-full flex flex-col pt-16 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent -z-10 pointer-events-none" />

      <HomeHero />

      {/* Featured Collections */}
      <section className="py-32 px-6">
        <div className="container mx-auto max-w-7xl">
          {/* Top Sellers */}
          <div className="mb-32">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <div className="flex items-center gap-3 text-primary mb-4">
                  <FiStar className="size-6" />
                  <span className="text-xs font-black uppercase tracking-[0.3em]">Market Favorites</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">
                  Top <span className="text-muted-foreground">Sellers.</span>
                </h2>
              </div>
              <Link href="/product?sort=popularity" className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors">
                View All <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {topSellers.map((product, idx) => (
                <ProductCard key={`top-${product.id}`} product={product} delay={idx * 0.1} />
              ))}
            </div>
          </div>

          {/* Recently Added */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <div className="flex items-center gap-3 text-primary mb-4">
                  <FiClock className="size-6" />
                  <span className="text-xs font-black uppercase tracking-[0.3em]">Just Landed</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">
                  Newly <span className="text-muted-foreground">Added.</span>
                </h2>
              </div>
              <Link href="/product?sort=newest" className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors">
                View All <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {recentlyAdded.map((product, idx) => (
                <ProductCard key={`recent-${product.id}`} product={product} delay={idx * 0.1} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <FeatureGrid />

      {/* Footer Minimal */}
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
    </main>
  );
}

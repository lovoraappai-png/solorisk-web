import React from 'react'
import { FiArrowRight, FiStar, FiClock } from 'react-icons/fi'
import Link from 'next/link'
import { HomeHero } from '@/components/home-hero'
import { ProductCard } from '@/components/product-card'
import { FeatureGrid } from '@/components/feature-grid'
import { createClient } from '@/lib/supabase/server'

export default async function Home() {
  const supabase = await createClient()

  const { data: topSellers } = await supabase
    .from('products')
    .select('*')
    .eq('status', 'active')
    .order('popularity', { ascending: false })
    .limit(3)

  const { data: recentlyAdded } = await supabase
    .from('products')
    .select('*')
    .eq('status', 'active')
    .order('created_at', { ascending: false })
    .limit(3)

  return (
    <main className="relative w-full flex flex-col pt-16 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent -z-10 pointer-events-none" />
      <HomeHero />
      <section className="py-32 px-6">
        <div className="container mx-auto max-w-7xl">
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
              <Link
                href="/product?sort=popularity"
                className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors"
              >
                View All <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {(topSellers ?? []).map((product, idx) => (
                <ProductCard key={`top-${product.id}`} product={product} delay={idx * 0.1} />
              ))}
            </div>
          </div>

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
              <Link
                href="/product?sort=newest"
                className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors"
              >
                View All <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {(recentlyAdded ?? []).map((product, idx) => (
                <ProductCard key={`recent-${product.id}`} product={product} delay={idx * 0.1} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <FeatureGrid />
    </main>
  )
}

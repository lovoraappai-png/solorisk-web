'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { FiZap } from 'react-icons/fi'
import { useStore } from '@/lib/store-context'
import { createClient } from '@/lib/supabase/client'

export function RecentlyViewedList() {
  const { recentlyViewed } = useStore()
  const [products, setProducts] = useState<any[]>([])

  useEffect(() => {
    if (recentlyViewed.length === 0) {
      setProducts([])
      return
    }
    const supabase = createClient()
    supabase
      .from('products')
      .select('*')
      .in('id', recentlyViewed)
      .eq('status', 'active')
      .then(({ data }) => setProducts(data ?? []))
  }, [recentlyViewed])

  const viewedProducts = [...products].sort(
    (a, b) => recentlyViewed.indexOf(a.id) - recentlyViewed.indexOf(b.id)
  )

  if (viewedProducts.length === 0) return null

  return (
    <section className="mt-32 pt-20 border-t border-border/40 overflow-hidden">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h2 className="text-3xl font-black tracking-tighter uppercase mb-2">
            Continue <span className="text-muted-foreground">Browsing.</span>
          </h2>
          <p className="text-muted-foreground font-medium">
            Pick up where you left off with these recently viewed assets.
          </p>
        </div>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-10 no-scrollbar snap-x">
        {viewedProducts.map((p) => (
          <Link
            key={`viewed-${p.id}`}
            href={`/product/${p.id}`}
            className="min-w-[280px] md:min-w-[320px] snap-start group p-6 border border-border/40 rounded-[2rem] bg-secondary/5 hover:bg-background transition-all hover:shadow-xl hover:border-primary/20"
          >
            <div className="aspect-[4/3] bg-card rounded-2xl flex items-center justify-center text-foreground/5 font-black text-3xl mb-4 group-hover:text-primary/5 transition-colors">
              SR
            </div>
            <div className="flex justify-between items-center mb-2">
              <h4 className="font-bold text-sm uppercase tracking-tight truncate group-hover:text-primary transition-colors">
                {p.title}
              </h4>
              <span className="font-black text-sm">${p.price}</span>
            </div>
            <div className="flex items-center justify-between text-[10px] font-bold text-muted-foreground uppercase opacity-40">
              <span>{p.category}</span>
              <FiZap className="size-3" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

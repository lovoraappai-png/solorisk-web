import React from "react";
import { FiArrowLeft, FiShield, FiTag, FiCpu, FiLayers } from "react-icons/fi";
import Link from "next/link";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { CATEGORIES, MOCK_PRODUCTS } from "@/lib/data";
import { ProductActions } from "@/components/product-actions";
import { ReviewSection } from "@/components/review-section";
import { RecentlyViewedTracker } from "@/components/recently-viewed-tracker";

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = MOCK_PRODUCTS.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        <h1 className="text-4xl font-black mb-4">Product Not Found</h1>
        <Link href="/product" className="px-6 py-3 bg-foreground text-background rounded-2xl font-bold">
          Back to Shop
        </Link>
      </div>
    );
  }

  // Related products logic
  const finalRelated = MOCK_PRODUCTS
    .filter((p) => p.id !== product.id)
    .filter((p) => p.category === product.category)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-background pt-32 pb-20 px-6">
      <RecentlyViewedTracker productId={product.id} />
      <div className="container mx-auto max-w-7xl">
        {/* Navigation */}
        <div className="mb-12">
          <Link href="/product" className="group flex items-center gap-2 text-muted-foreground hover:text-foreground font-bold text-xs uppercase tracking-widest transition-colors">
            <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Collection
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-32">
          {/* Visual Showcase */}
          <div className="relative">
            <div className="aspect-square bg-secondary/20 rounded-[3rem] border border-border/40 flex items-center justify-center relative overflow-hidden group">
               <span className="text-[12rem] font-black text-foreground/5 select-none transition-transform duration-700 group-hover:scale-110">SR</span>
               
               {/* Decorative floating elements */}
               <div className="absolute top-10 right-10 size-20 rounded-full border border-primary/20 animate-pulse" />
               <div className="absolute bottom-20 left-10 size-12 rounded-2xl border border-foreground/10 rotate-12" />
               
               {product.isSale && (
                 <div className="absolute top-10 left-10 -rotate-12 group-hover:rotate-0 transition-transform">
                    <span className="px-6 py-2 bg-red-500 text-white font-black text-sm uppercase tracking-widest rounded-xl shadow-2xl">
                       Special Offer
                    </span>
                 </div>
               )}

               <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
            </div>
            
            {/* Tech Stack Tags */}
            <div className="mt-8 flex flex-wrap gap-3">
               {product.tags?.map((tag, tIdx) => (
                 <span key={`product-tag-${tag}-${tIdx}`} className="px-4 py-2 rounded-xl bg-secondary text-foreground text-[10px] font-black uppercase tracking-widest border border-border/40 flex items-center gap-2">
                   <FiCpu className="size-3 text-primary" /> {tag}
                 </span>
               ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div>
              <div className="flex items-center gap-4 mb-6 flex-wrap">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest border border-primary/20 cursor-help">
                        {product.category}
                      </span>
                    </TooltipTrigger>
                    <TooltipContent className="bg-foreground text-background font-bold text-[10px] uppercase tracking-widest p-3">
                      <p>{CATEGORIES.find(c => c.name === product.category)?.description}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>

                {product.isNew && (
                  <span className="px-4 py-1.5 rounded-full bg-blue-500 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20">
                    New Arrival
                  </span>
                )}
                
                {product.isSale && (
                  <span className="px-4 py-1.5 rounded-full bg-red-500 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-500/20">
                    Sale -{product.discount}%
                  </span>
                )}
                
                {product.popularity && product.popularity > 110 && (
                  <span className="px-4 py-1.5 rounded-full bg-amber-500 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-amber-500/20">
                    Popular Choice
                  </span>
                )}

                <span className="text-muted-foreground font-medium text-sm flex items-center gap-1">
                   <FiTag className="size-3" /> Digital License
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-none uppercase">
                {product.title}
              </h1>

              <div className="flex items-baseline gap-4 mb-10 border-b border-border/40 pb-10">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <span className="text-6xl font-black tracking-tighter text-foreground cursor-help">
                        ${product.price}
                      </span>
                    </TooltipTrigger>
                    <TooltipContent className="bg-foreground text-background font-bold text-[10px] uppercase tracking-widest p-4">
                      <p>Standard Digital License. Includes source code and lifetime updates.</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
                <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">USD One-Time Payment</span>
              </div>
            </div>

            <div className="space-y-12">
              <div className="space-y-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Overview</h3>
                <p className="text-xl text-muted-foreground leading-relaxed font-medium">
                  {product.description}
                </p>
              </div>

              <div className="space-y-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Premium Features</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.features?.map((feature, fIdx) => (
                    <div key={`feat-${feature}-${fIdx}`} className="flex items-center gap-3 p-4 rounded-2xl bg-secondary/40 border border-border/20 group hover:border-primary/40 transition-colors">
                      <div className="size-8 rounded-xl bg-background flex items-center justify-center text-primary border border-border/40 group-hover:bg-primary group-hover:text-background transition-colors">
                        <FiLayers className="size-4" />
                      </div>
                      <span className="font-bold text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <ProductActions productId={product.id} />
            </div>
          </div>
        </div>

        <ReviewSection productId={product.id} />

        {/* Related Products */}
        <section className="border-t border-border/40 pt-20">
          <div className="flex justify-between items-end mb-12">
             <div>
                <h2 className="text-3xl font-black tracking-tighter uppercase mb-2">Related Assets</h2>
                <p className="text-muted-foreground font-medium">Complement your project with these hand-picked assets.</p>
             </div>
             <Link href="/product" className="hidden sm:flex items-center gap-2 font-bold text-xs uppercase tracking-widest hover:text-primary transition-colors">
               Explore All <FiLayers className="size-4" />
             </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {finalRelated.map((p) => (
              <Link
                key={`related-product-${p.id}`}
                href={`/product/${p.id}`}
                className="group p-8 border border-border/40 rounded-[2.5rem] bg-secondary/5 hover:bg-background transition-all hover:shadow-xl hover:border-primary/20"
              >
                <div className="aspect-[4/3] bg-card rounded-2xl flex items-center justify-center text-foreground/5 font-black text-4xl mb-6 group-hover:text-primary/5 transition-colors">
                  SR
                </div>
                <div className="flex justify-between items-start gap-4 mb-4">
                  <h4 className="font-bold text-lg tracking-tight group-hover:text-primary transition-colors">{p.title}</h4>
                  <span className="font-black text-xl">${p.price}</span>
                </div>
                <p className="text-muted-foreground text-xs font-medium line-clamp-2">{p.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

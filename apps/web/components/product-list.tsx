'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FiHeart, FiArrowRight, FiShoppingCart, FiCreditCard, FiSearch, FiArrowLeft } from 'react-icons/fi';
import { useRouter } from 'next/navigation';
import { useWishlist } from '@/lib/wishlist-context';
import { useCart } from '@/lib/cart-context';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { CATEGORIES } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface ProductListProps {
  products: any[];
  currentPage: number;
  totalPages: number;
}

export function ProductList({ products, currentPage, totalPages }: ProductListProps) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addItem } = useCart();
  const router = useRouter();
  const [isFlying, setIsFlying] = useState<string | null>(null);

  const handleAddToCart = (product: any) => {
    addItem(product);
    setIsFlying(product.id);
    setTimeout(() => setIsFlying(null), 1000);
  };

  const handleBuyNow = (product: any) => {
    addItem(product);
    router.push(`/cart`);
  };

  const updatePage = (page: number) => {
    const params = new URLSearchParams(window.location.search);
    params.set('page', page.toString());
    router.push(`/product?${params.toString()}`);
  };

  if (products.length === 0) {
    return (
      <div className="col-span-full py-20 text-center">
        <div className="size-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <FiSearch className="size-8 text-muted-foreground" />
        </div>
        <h3 className="text-2xl font-black tracking-tighter uppercase mb-2">No results found</h3>
        <p className="text-muted-foreground mb-8">Try adjusting your filters or search query.</p>
        <Button onClick={() => router.push('/product')} variant="outline" className="rounded-xl px-10 h-14 font-black uppercase tracking-tight">Clear Filters</Button>
      </div>
    );
  }

  return (
    <div className="flex-1">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
        {products.map((product) => (
          <motion.div
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ y: -8 }}
            key={`product-${product.id}`}
            onClick={() => router.push(`/product/${product.id}`)}
            className="group relative border border-border/40 bg-card rounded-[2rem] overflow-hidden hover:border-primary/20 transition-all duration-500 flex flex-col hover:shadow-2xl cursor-pointer"
          >
            <div className="aspect-[4/3] bg-secondary/20 relative flex items-center justify-center">
               <span className="text-6xl font-black text-foreground/5 group-hover:text-primary/10 transition-colors uppercase select-none">SR</span>
               <div className="absolute top-4 left-4 flex flex-col gap-2 scale-90 origin-top-left">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger onClick={(e) => e.stopPropagation()}>
                        <span className="px-3 py-1 rounded-full bg-background/80 backdrop-blur-md border border-border/40 text-[10px] font-bold uppercase tracking-widest cursor-help">
                          {product.category}
                        </span>
                      </TooltipTrigger>
                      <TooltipContent className="bg-foreground text-background font-bold text-[10px] uppercase tracking-widest p-2">
                        <p>{CATEGORIES.find(c => c.name === product.category)?.description}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>

                  {product.isNew && (
                    <motion.span 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="px-3 py-1 rounded-full bg-blue-500 text-white text-[9px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20"
                    >
                      New
                    </motion.span>
                  )}

                  {product.isSale && (
                    <motion.span 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="px-3 py-1 rounded-full bg-red-500 text-white text-[9px] font-black uppercase tracking-widest shadow-lg shadow-red-500/20"
                    >
                      Sale -{product.discount}%
                    </motion.span>
                  )}
               </div>
               <button 
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product.id); }}
                className={cn(
                  "absolute top-4 right-4 size-10 rounded-full flex items-center justify-center transition-all bg-background/80 backdrop-blur-md border border-border/40 hover:scale-110",
                  isInWishlist(product.id) ? "text-red-500 fill-red-500 border-red-500/20" : "text-muted-foreground hover:text-foreground"
                )}
               >
                  <FiHeart className={cn("size-4", isInWishlist(product.id) && "fill-current")} />
               </button>
            </div>
            <div className="p-5 sm:p-6 lg:p-8 flex flex-col flex-1">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-4 mb-4">
                <h3 className="font-bold text-lg lg:text-xl tracking-tight leading-tight group-hover:text-primary transition-colors line-clamp-1">{product.title}</h3>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger onClick={(e) => e.stopPropagation()}>
                      <span className="text-xl lg:text-2xl font-black tracking-tighter cursor-help">
                        ${product.price}
                      </span>
                    </TooltipTrigger>
                    <TooltipContent className="bg-foreground text-background font-bold text-[10px] uppercase tracking-widest p-3">
                      <p>One-time payment for digital license.</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <p className="text-muted-foreground text-xs lg:text-sm font-medium leading-relaxed mb-6 lg:mb-8 line-clamp-2">{product.description}</p>
              <div className="mt-auto space-y-4">
                <div className="flex flex-col sm:flex-row gap-2">
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}
                    className="relative flex-1 py-3 lg:py-4 rounded-xl lg:rounded-2xl bg-foreground text-background font-bold text-xs lg:text-sm hover:scale-[1.02] transition-all active:scale-[0.98] flex items-center justify-center overflow-hidden"
                  >
                    <AnimatePresence>
                      {isFlying === product.id && (
                        <motion.div
                          initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                          animate={{ x: 200, y: -400, scale: 0.1, opacity: 0 }}
                          transition={{ duration: 0.8, ease: "easeIn" }}
                          className="absolute inset-0 bg-primary flex items-center justify-center z-10"
                        >
                          <FiShoppingCart className="size-6" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                    Add to Cart
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleBuyNow(product); }}
                    className="px-4 md:px-6 rounded-xl md:rounded-2xl bg-primary text-primary-foreground font-black text-xs md:text-sm hover:scale-[1.02] transition-all flex items-center justify-center py-3 md:py-0"
                  >
                    <FiCreditCard className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="mt-16 flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => updatePage(currentPage - 1)}
            className="rounded-xl h-12 w-12 p-0"
          >
            <FiArrowLeft />
          </Button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <Button
              key={`page-${i + 1}`}
              variant={currentPage === i + 1 ? "default" : "outline"}
              size="sm"
              onClick={() => updatePage(i + 1)}
              className={cn(
                "rounded-xl h-12 w-12 font-black",
                currentPage === i + 1 ? "bg-foreground text-background" : ""
              )}
            >
              {i + 1}
            </Button>
          ))}
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => updatePage(currentPage + 1)}
            className="rounded-xl h-12 w-12 p-0"
          >
            <FiArrowRight />
          </Button>
        </div>
      )}
    </div>
  );
}

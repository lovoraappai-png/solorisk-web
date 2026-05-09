'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHeart, FiShoppingCart, FiCreditCard, FiArrowRight } from 'react-icons/fi';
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

export function ProductCard({ product, delay }: { product: any; delay: number }) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addItem } = useCart();
  const router = useRouter();
  const [isFlying, setIsFlying] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product.id);
    setIsFlying(true);
    setTimeout(() => setIsFlying(false), 1000);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product.id);
    router.push(`/cart`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      onClick={() => router.push(`/product/${product.id}`)}
      className="group relative border border-border/40 bg-card rounded-[2rem] overflow-hidden hover:border-primary/20 transition-all duration-500 flex flex-col hover:shadow-2xl cursor-pointer h-full"
    >
      <div className="aspect-[4/3] bg-secondary/20 relative flex items-center justify-center overflow-hidden">
        <span className="text-6xl font-black text-foreground/5 group-hover:text-primary/10 group-hover:scale-110 transition-all duration-700 select-none uppercase">SR</span>
        
        <div className="absolute top-4 left-4 flex flex-col gap-2 scale-90 origin-top-left">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild onClick={(e) => e.stopPropagation()}>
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
            "absolute top-4 right-4 size-10 rounded-full flex items-center justify-center transition-all bg-background/80 backdrop-blur-md border border-border/40 hover:scale-110 z-10",
            isInWishlist(product.id) ? "text-red-500 fill-red-500 border-red-500/20" : "text-muted-foreground hover:text-foreground"
          )}
        >
          <FiHeart className={cn("size-4", isInWishlist(product.id) && "fill-current")} />
        </button>
      </div>

      <div className="p-6 lg:p-8 flex flex-col flex-1">
        <div className="flex justify-between items-start gap-4 mb-4">
          <h3 className="font-bold text-xl tracking-tight leading-tight group-hover:text-primary transition-colors line-clamp-1 uppercase">{product.title}</h3>
          <span className="text-2xl font-black tracking-tighter">${product.price}</span>
        </div>
        
        <p className="text-muted-foreground text-sm font-medium leading-relaxed mb-8 line-clamp-2">{product.description}</p>
        
        <div className="mt-auto flex gap-2">
          <button 
            onClick={handleAddToCart}
            className="relative flex-1 py-4 rounded-2xl bg-foreground text-background font-bold text-sm hover:scale-[1.02] transition-all active:scale-[0.98] flex items-center justify-center overflow-hidden"
          >
            <AnimatePresence>
              {isFlying && (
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
            onClick={handleBuyNow}
            className="px-6 rounded-2xl bg-primary text-primary-foreground font-black text-sm hover:scale-[1.02] transition-all flex items-center justify-center"
          >
            <FiCreditCard className="size-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

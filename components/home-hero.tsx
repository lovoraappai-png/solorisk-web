'use client';

import React from 'react';
import { motion } from 'motion/react';
import { FiArrowRight, FiZap } from 'react-icons/fi';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function HomeHero() {
  return (
    <section className="relative pt-20 pb-12 md:pt-32 md:pb-20 px-6 text-center">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-6">
            <FiZap className="w-3 h-3 animate-pulse" />
            <span>Digital Innovation Factory</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/50 leading-[0.85] uppercase">
            Build <br />
            Beyond.
          </h1>
          
          <p className="max-w-xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 font-medium tracking-tight">
            Premium digital assets and custom-engineered solutions for innovators who refuse to settle for vanilla.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/product" 
              className={cn(buttonVariants({ size: "lg" }), "h-14 px-8 rounded-xl text-base font-bold group shadow-2xl hover:shadow-primary/25 transition-all duration-500 hover:scale-105 active:scale-100")}
            >
              Browse Shop
              <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/solution" 
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-14 px-8 rounded-xl text-base font-bold border-border/60 hover:bg-secondary/20 transition-all")}
            >
              Custom Hire
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

'use client';

import React from "react";
import { motion } from "motion/react";
import { FiTarget, FiAward } from "react-icons/fi";
import Image from "next/image";

export function AboutHero() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest mb-4">
           <FiTarget className="size-3" />
           <span>Our Mission</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 uppercase leading-[0.85]">
          Risk. <br />
          Iterate. <br />
          <span className="text-muted-foreground">Succeed.</span>
        </h1>
        <p className="text-lg text-muted-foreground font-medium leading-relaxed mb-6">
          Solo Risk was founded on the belief that the greatest digital innovations come from bold choices and calculated risks. We build the tools that empower creators to bypass the mundane and jump straight into growth.
        </p>
        <p className="text-base text-muted-foreground font-medium leading-relaxed">
          Based in the digital frontier, we are a collective of engineers, designers, and strategists who believe in clean terminal states and unshakeable code.
        </p>
      </motion.div>

      <div className="relative">
         <div className="aspect-square bg-secondary/10 rounded-[3rem] relative overflow-hidden group border border-border/40">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full h-full"
            >
              <Image 
                src="/profile.webp" 
                alt="Solo Risk Profile" 
                fill 
                className="object-cover transition-all duration-700 grayscale-[0.4] group-hover:grayscale-0"
                priority
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent pointer-events-none" />
            <div className="absolute top-8 right-8 grid grid-cols-4 gap-2">
               {[...Array(16)].map((_, i) => <div key={`dot-${i}`} className="size-1 rounded-full bg-foreground/20" />)}
            </div>
         </div>
      </div>
    </div>
  );
}

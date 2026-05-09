'use client';

import React from 'react';
import { motion } from 'motion/react';
import { FiCheckCircle } from 'react-icons/fi';

export function ExpertiseCard() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      className="group relative bg-foreground p-10 rounded-[2.5rem] text-background overflow-hidden cursor-default shadow-xl"
    >
       <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
       
       <motion.div
         initial={{ scale: 0.8 }}
         whileInView={{ scale: 1 }}
         transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
       >
         <FiCheckCircle className="size-10 mb-6 text-primary group-hover:scale-110 transition-transform" />
       </motion.div>

       <h4 className="text-3xl font-black mb-4 tracking-tighter uppercase leading-none">Guaranteed <br /> Expertise.</h4>
       <p className="text-sm font-medium text-background/60 leading-relaxed max-w-[240px]">
         Every project is guided by experienced experts, ensuring quality and attention from start to finish.
       </p>
       
       <div className="mt-8 flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-1 w-8 bg-background/10 rounded-full overflow-hidden">
              <motion.div 
                initial={{ x: "-100%" }}
                whileInView={{ x: "0%" }}
                transition={{ delay: 0.4 + (i * 0.1), duration: 0.8 }}
                className="h-full bg-primary w-full" 
              />
            </div>
          ))}
       </div>

       {/* Decorative corner element */}
       <div className="absolute bottom-4 right-4 opacity-10 font-black text-[10px] uppercase tracking-[0.3em] group-hover:opacity-30 transition-opacity">
         Verified
       </div>
    </motion.div>
  );
}

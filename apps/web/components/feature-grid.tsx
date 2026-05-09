'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from '@/components/ui/card';
import { FiCode, FiLayers, FiZap, FiShield } from 'react-icons/fi';

const FEATURES = [
  { icon: FiCode, title: "Clean Architecture", desc: "Production-ready codebases optimized for scale and absolute readability." },
  { icon: FiLayers, title: "Impactful Design", desc: "User experiences that command attention and convert visitors into believers." },
  { icon: FiZap, title: "Speed to Market", desc: "Skip the early struggle with pre-built components that save hundreds of hours." },
  { icon: FiShield, title: "Rock-Solid Build", desc: "Engineered for maximum reliability with security as a non-negotiable standard." }
];

export function FeatureGrid() {
  return (
    <section className="py-32 bg-secondary/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border/40 to-transparent" />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      
      <div className="container mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, idx) => (
            <motion.div
              key={`feature-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="bg-background/40 backdrop-blur-md border-border/40 hover:border-primary/20 transition-all duration-700 rounded-[2.5rem] h-full shadow-none group hover:bg-background/80">
                <CardContent className="p-10">
                  <div className="size-14 rounded-2xl bg-foreground text-background flex items-center justify-center mb-8 group-hover:rotate-[10deg] transition-transform duration-500">
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-black tracking-tighter mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground font-medium leading-relaxed">{feature.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

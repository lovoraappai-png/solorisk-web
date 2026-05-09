"use client";

import React from "react";
import { motion } from "motion/react";
import { FiYoutube, FiInstagram, FiArrowUpRight, FiZap, FiCamera, FiVideo } from "react-icons/fi";

export default function AiContentPage() {
  const socials = [
    {
      name: "YouTube",
      icon: FiYoutube,
      label: "Visual Engineering",
      handle: "@solo-risk",
      url: "https://youtube.com/@solo-risk?si=O_3oXIMwe6u4cyjN",
      color: "hover:text-[#FF0000]",
      bg: "bg-[#FF0000]/5",
      border: "hover:border-[#FF0000]/20"
    },
    {
      name: "Instagram",
      icon: FiInstagram,
      label: "Digital Lifestyle",
      handle: "@solo.risk",
      url: "https://www.instagram.com/solo.risk?igsh=dTdrbHd6NjBpbm5p",
      color: "hover:text-[#E4405F]",
      bg: "bg-[#E4405F]/5",
      border: "hover:border-[#E4405F]/20"
    }
  ];

  return (
    <main className="relative w-full min-h-screen pt-20 pb-16 px-6 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none opacity-[0.03]" 
           style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      
      <div className="container mx-auto max-w-6xl relative z-10 flex flex-col items-center">
        <div className="flex flex-col items-center text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-3 text-primary mb-6"
          >
            <FiZap className="size-6 fill-primary" />
            <span className="text-xs font-black uppercase tracking-[0.3em]">Future Labs</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none mb-6"
          >
            AI <span className="text-muted-foreground">Content.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl font-medium leading-relaxed"
          >
            AI is moving faster than ever. Stay ahead or get left behind. <br />
            Welcome to Solo Risk
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 w-full">
          {socials.map((social, idx) => (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.1 }}
              className={`group relative p-8 rounded-[2.5rem] border border-border/40 bg-card ${social.bg} ${social.border} transition-all duration-500`}
            >
              <div className="flex justify-between items-start mb-8">
                <div className={`p-5 rounded-3xl bg-background border border-border/40 ${social.color} transition-colors duration-500`}>
                  <social.icon className="size-10" />
                </div>
                <div className="size-12 rounded-full border border-border/40 flex items-center justify-center group-hover:bg-primary group-hover:text-background group-hover:border-primary transition-all duration-500">
                  <FiArrowUpRight className="size-6" />
                </div>
              </div>

              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-3 block">
                  {social.label}
                </span>
                <h3 className="text-3xl font-black tracking-tighter uppercase mb-1 group-hover:text-primary transition-colors">
                  {social.name}
                </h3>
                <p className="text-base font-bold text-muted-foreground">{social.handle}</p>
              </div>

              {/* Decorative side element */}
              <div className="absolute right-12 bottom-12 opacity-[0.02] group-hover:opacity-[0.05] group-hover:scale-110 transition-all duration-700 pointer-events-none">
                {social.name === "YouTube" ? <FiVideo className="size-32" /> : <FiCamera className="size-32" />}
              </div>
            </motion.a>
          ))}
        </div>

        {/* Bottom CTA / Branding */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="p-10 rounded-[3rem] bg-secondary/5 border border-border/40 text-center relative overflow-hidden w-full"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
          <h2 className="text-3xl font-black tracking-tighter uppercase mb-6">Stay Risk-Ready</h2>
          <p className="text-muted-foreground font-medium max-w-lg mx-auto mb-10 text-sm italic">
            &quot;One person billion dollar company.&quot;
          </p>
          <div className="flex items-center justify-center gap-2">
            <div className="size-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Live Updates Weekly</span>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

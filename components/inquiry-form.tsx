'use client';

import React from 'react';
import { FiSend } from 'react-icons/fi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { motion } from 'motion/react';

export function InquiryForm() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
    >
      <div className="bg-secondary/10 rounded-[2.5rem] p-8 md:p-10 border border-border/40 relative overflow-hidden">
        <h2 className="text-3xl font-black mb-4 tracking-tighter uppercase">Tell us about your project</h2>
        <p className="text-sm text-muted-foreground mb-8 font-medium">Fill out the form and our lead engineer will get back to you within 24 hours.</p>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input placeholder="Your Name" className="h-12 rounded-xl bg-background border-border/40 px-5" />
            <Input placeholder="Company Email" className="h-12 rounded-xl bg-background border-border/40 px-5" />
          </div>
          <Input placeholder="Budget Range (e.g. $10k - $50k)" className="h-12 rounded-xl bg-background border-border/40 px-5" />
          <Textarea placeholder="Project Details" className="min-h-32 rounded-xl bg-background border-border/40 p-5" />
          <Button className="w-full h-14 rounded-xl text-base font-bold group">
            Send Inquiry
            <FiSend className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Button>
          
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] text-center mt-6">
            Form not working? Contact directly at <a href="mailto:solorisk.business@gmail.com" className="text-primary hover:underline transition-all">solorisk.business@gmail.com</a>
          </p>
        </form>
      </div>
    </motion.div>
  );
}

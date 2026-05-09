"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiLock, FiArrowRight } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

const resetSchema = z.object({
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type ResetFormValues = z.infer<typeof resetSchema>;

export default function ResetPasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const router = useRouter();
  const supabase = createClient();

  const form = useForm<ResetFormValues>({
    resolver: zodResolver(resetSchema),
  });

  const onSubmit = async (data: ResetFormValues) => {
    setIsLoading(true);
    setError(null);
    setMessage(null);
    try {
      const { error } = await supabase.auth.updateUser({
        password: data.password,
      });

      if (error) throw error;

      setMessage("Password has been reset successfully. Redirecting to login...");
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden pt-20">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent -z-10" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg"
      >
        <div className="bg-background border border-border/40 rounded-[2.5rem] shadow-2xl p-8 md:p-12">
          <div className="text-center mb-10">
            <Link href="/" className="inline-block text-2xl font-black tracking-tighter mb-4">SOLO RISK</Link>
            <h1 className="text-3xl font-black tracking-tighter uppercase mb-2">Reset Password</h1>
            <p className="text-muted-foreground font-medium">Enter your new password below.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-[10px] font-black uppercase tracking-widest text-center">
              {error}
            </div>
          )}

          {message && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 text-[10px] font-black uppercase tracking-widest text-center">
              {message}
            </div>
          )}

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 ml-1">New Password</Label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
                <Input 
                  type="password" 
                  placeholder="••••••••" 
                  className={cn(
                    "h-12 pl-12 rounded-xl border-border/40 bg-secondary/5 font-medium text-sm focus:ring-2 focus:ring-primary/20",
                    form.formState.errors.password && "border-destructive/50 bg-destructive/5"
                  )}
                  {...form.register("password")}
                />
              </div>
              {form.formState.errors.password && (
                <p className="text-[10px] font-bold text-destructive uppercase tracking-widest pl-4 mt-1">
                  {form.formState.errors.password.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 ml-1">Confirm Password</Label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
                <Input 
                  type="password" 
                  placeholder="••••••••" 
                  className={cn(
                    "h-12 pl-12 rounded-xl border-border/40 bg-secondary/5 font-medium text-sm focus:ring-2 focus:ring-primary/20",
                    form.formState.errors.confirmPassword && "border-destructive/50 bg-destructive/5"
                  )}
                  {...form.register("confirmPassword")}
                />
              </div>
              {form.formState.errors.confirmPassword && (
                <p className="text-[10px] font-bold text-destructive uppercase tracking-widest pl-4 mt-1">
                  {form.formState.errors.confirmPassword.message}
                </p>
              )}
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 rounded-xl text-sm font-bold group mt-2"
              disabled={isLoading}
            >
              {isLoading ? "Updating..." : "Reset Password"}
              {!isLoading && <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />}
            </Button>
          </form>
        </div>
      </motion.div>
    </main>
  );
}

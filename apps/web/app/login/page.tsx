"use client";

import React, { useState, useEffect, Suspense } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { FiMail, FiLock, FiUser, FiArrowRight } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { cn } from "@/lib/utils";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

const signupSchema = z.object({
  firstName: z.string().min(2, "Required"),
  lastName: z.string().min(1, "Required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;
type SignupFormValues = z.infer<typeof signupSchema>;

function LoginContent() {
  const [activeTab, setActiveTab] = useState("login");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();

  // Check for errors in URL (e.g. from callback)
  useEffect(() => {
    const urlError = searchParams.get('error');
    if (urlError) setError(urlError);
    
    const urlMsg = searchParams.get('message');
    if (urlMsg) setMessage(urlMsg);
  }, [searchParams]);

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const signupForm = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const onLoginSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    setError(null);
    try {
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (authError) throw authError;

      // Fetch profile to check role
      const { data: profileData } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', authData.user.id)
        .single();

      if (profileData?.role === 'admin') {
        router.push('/admin');
      } else {
        router.push('/profile');
      }
    } catch (err: any) {
      setError(err.message || "An error occurred during login");
    } finally {
      setIsLoading(false);
    }
  };

  const onSignupSubmit = async (data: SignupFormValues) => {
    setIsLoading(true);
    setError(null);
    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            full_name: `${data.firstName} ${data.lastName}`,
          }
        }
      });

      if (authError) throw authError;
      
      if (authData.session) {
        router.push('/profile');
      } else {
        setError("Please check your email to confirm your account.");
      }
    } catch (err: any) {
      setError(err.message || "An error occurred during signup");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        }
      });
      if (error) throw error;
    } catch (err: any) {
      setError(err.message || "An error occurred during Google login");
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    const email = loginForm.getValues("email");
    if (!email) {
      setError("Please enter your email address first.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setMessage(null);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/auth/reset-password`,
      });
      if (error) throw error;
      setMessage("Password reset link has been sent to your email.");
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-start md:justify-center p-6 relative overflow-y-auto pt-28 pb-12">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent -z-10" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-lg"
      >
        <div className="bg-background border border-border/40 rounded-[2.5rem] shadow-2xl p-8 md:p-12 relative overflow-hidden">
          {/* Close Button */}
          <Link 
            href="/" 
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-secondary/20 transition-colors text-muted-foreground hover:text-foreground z-10"
          >
            <X className="size-6" />
          </Link>
          <div className="text-center mb-10">
            <Link href="/" className="inline-block text-2xl font-black tracking-tighter mb-4">SOLO RISK</Link>
            <h1 className="text-3xl font-black tracking-tighter uppercase mb-2">Welcome Back</h1>
            <p className="text-muted-foreground font-medium">Elevate your digital presence.</p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-[10px] font-black uppercase tracking-widest text-center"
            >
              {error}
            </motion.div>
          )}

          {message && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest text-center"
            >
              {message}
            </motion.div>
          )}

          <div className="mb-8">
            <Button 
              onClick={handleGoogleLogin}
              variant="outline" 
              className="w-full h-14 rounded-xl border-border/40 font-bold gap-3 flex items-center justify-center hover:bg-secondary/10 transition-all active:scale-[0.98] focus:ring-2 focus:ring-primary/20"
              disabled={isLoading}
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="size-4 border-b-2 border-foreground rounded-full"
                />
              ) : (
                <>
                  <FcGoogle className="size-5" />
                  <span className="text-sm">Continue with Google</span>
                </>
              )}
            </Button>

            <div className="relative mt-8">
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-border/20" />
              <span className="relative z-10 bg-background px-4 mx-auto block w-max text-[10px] font-black text-muted-foreground uppercase tracking-widest">Or continue with email</span>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full flex flex-col items-stretch">
            <TabsList 
              className="grid w-full grid-cols-2 h-12 rounded-xl bg-secondary/20 p-1 mb-8"
            >
              <TabsTrigger 
                value="login" 
                className="rounded-lg font-bold uppercase tracking-tight text-[10px] data-[state=active]:bg-background data-[state=active]:shadow-md transition-all"
              >
                Login
              </TabsTrigger>
              <TabsTrigger 
                value="signup" 
                className="rounded-lg font-bold uppercase tracking-tight text-[10px] data-[state=active]:bg-background data-[state=active]:shadow-md transition-all"
              >
                Signup
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="w-full"
              >
                {activeTab === "login" ? (
                  <div className="w-full">
                    <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-5">
                      <div className="space-y-1.5">
                        <Label htmlFor="login-email" className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 ml-1">Email</Label>
                        <div className="relative">
                          <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
                          <Input 
                            id="login-email"
                            type="email"
                            placeholder="name@example.com" 
                            className={cn(
                              "h-12 pl-12 rounded-xl border-border/40 bg-secondary/5 font-medium text-sm transition-all focus:ring-2 focus:ring-primary/20",
                              loginForm.formState.errors.email && "border-destructive/50 bg-destructive/5"
                            )}
                            {...loginForm.register("email")}
                          />
                        </div>
                        {loginForm.formState.errors.email && (
                          <p className="text-[10px] font-bold text-destructive uppercase tracking-widest pl-4 mt-1">
                            {loginForm.formState.errors.email.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center px-1">
                          <Label htmlFor="login-password" className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Password</Label>
                          <button 
                            type="button" 
                            onClick={handleForgotPassword}
                            className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline"
                            disabled={isLoading}
                          >
                            Forgot?
                          </button>
                        </div>
                        <div className="relative">
                          <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
                          <Input 
                            id="login-password"
                            type="password" 
                            placeholder="••••••••" 
                            className={cn(
                              "h-12 pl-12 rounded-xl border-border/40 bg-secondary/5 font-medium text-sm transition-all focus:ring-2 focus:ring-primary/20",
                              loginForm.formState.errors.password && "border-destructive/50 bg-destructive/5"
                            )}
                            {...loginForm.register("password")}
                          />
                        </div>
                        {loginForm.formState.errors.password && (
                          <p className="text-[10px] font-bold text-destructive uppercase tracking-widest pl-4 mt-1">
                            {loginForm.formState.errors.password.message}
                          </p>
                        )}
                      </div>
                      <Button 
                        type="submit" 
                        className="w-full h-12 rounded-xl text-sm font-bold group mt-2"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                            className="size-4 border-b-2 border-primary-foreground rounded-full"
                          />
                        ) : (
                          <>
                            Sign In
                            <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </Button>
                      <p className="text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground mt-4">
                        Don&apos;t have an account?{" "}
                        <button 
                          type="button" 
                          onClick={() => setActiveTab("signup")}
                          className="text-primary hover:underline"
                        >
                          Sign Up
                        </button>
                      </p>
                    </form>
                  </div>
                ) : (
                  <div className="w-full">
                    <form onSubmit={signupForm.handleSubmit(onSignupSubmit)} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <Label htmlFor="signup-first-name" className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 ml-1">First Name</Label>
                          <div className="relative">
                            <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
                            <Input 
                              id="signup-first-name"
                              placeholder="John" 
                              className={cn(
                                "h-12 pl-11 rounded-xl border-border/40 bg-secondary/5 font-medium text-sm transition-all focus:ring-2 focus:ring-primary/20",
                                signupForm.formState.errors.firstName && "border-destructive/50 bg-destructive/5"
                              )}
                              {...signupForm.register("firstName")}
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="signup-last-name" className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 ml-1">Last Name</Label>
                          <Input 
                            id="signup-last-name"
                            placeholder="Doe" 
                            className={cn(
                              "h-12 rounded-xl border-border/40 bg-secondary/5 font-medium text-sm transition-all focus:ring-2 focus:ring-primary/20",
                              signupForm.formState.errors.lastName && "border-destructive/50 bg-destructive/5"
                            )}
                            {...signupForm.register("lastName")}
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="signup-email" className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 ml-1">Email</Label>
                        <div className="relative">
                          <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
                          <Input 
                            id="signup-email"
                            type="email"
                            placeholder="name@example.com" 
                            className={cn(
                              "h-12 pl-12 rounded-xl border-border/40 bg-secondary/5 font-medium text-sm transition-all focus:ring-2 focus:ring-primary/20",
                              signupForm.formState.errors.email && "border-destructive/50 bg-destructive/5"
                            )}
                            {...signupForm.register("email")}
                          />
                        </div>
                        {signupForm.formState.errors.email && (
                          <p className="text-[10px] font-bold text-destructive uppercase tracking-widest pl-4 mt-1">
                            {signupForm.formState.errors.email.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="signup-password" className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 ml-1">Password</Label>
                        <div className="relative">
                          <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
                          <Input 
                            id="signup-password"
                            type="password" 
                            placeholder="••••••••" 
                            className={cn(
                              "h-12 pl-12 rounded-xl border-border/40 bg-secondary/5 font-medium text-sm transition-all focus:ring-2 focus:ring-primary/20",
                              signupForm.formState.errors.password && "border-destructive/50 bg-destructive/5"
                            )}
                            {...signupForm.register("password")}
                          />
                        </div>
                        {signupForm.formState.errors.password && (
                          <p className="text-[10px] font-bold text-destructive uppercase tracking-widest pl-4 mt-1">
                            {signupForm.formState.errors.password.message}
                          </p>
                        )}
                      </div>
                      <Button 
                        type="submit" 
                        className="w-full h-12 rounded-xl text-sm font-bold group mt-2"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                            className="size-4 border-b-2 border-primary-foreground rounded-full"
                          />
                        ) : (
                          <>
                            Create Account
                            <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </Button>
                      <p className="text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground mt-4">
                        Already have an account?{" "}
                        <button 
                          type="button" 
                          onClick={() => setActiveTab("login")}
                          className="text-primary hover:underline"
                        >
                          Log In
                        </button>
                      </p>
                    </form>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </Tabs>

          <p className="mt-10 text-center text-xs font-medium text-muted-foreground">
            By continuing, you agree to Solo Risk&apos;s <Link href="#" className="text-foreground hover:underline">Terms of Service</Link> and <Link href="#" className="text-foreground hover:underline">Privacy Policy</Link>.
          </p>
        </div>
      </motion.div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="size-8 border-b-2 border-primary rounded-full"
        />
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}

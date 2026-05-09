"use client";

import React from "react";
import { motion } from "motion/react";
import { FiUser, FiMail, FiCalendar, FiStar, FiLayers, FiLogOut } from "react-icons/fi";
import { useUser } from "@/lib/user-context";
import { MOCK_PRODUCTS } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { user, reviews, logout } = useUser();
  const router = useRouter();

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 pt-32">
        <div className="size-20 rounded-[2rem] bg-secondary/20 flex items-center justify-center mb-8">
          <FiUser className="size-10 text-muted-foreground/40" />
        </div>
        <h1 className="text-4xl font-black uppercase tracking-tighter mb-4">Please Sign In</h1>
        <p className="text-muted-foreground mb-8 font-medium">You need to be logged in to view your profile.</p>
        <Link 
          href="/login" 
          className="h-14 px-8 rounded-2xl bg-foreground text-background font-bold uppercase tracking-tight flex items-center justify-center hover:scale-[1.02] transition-all"
        >
          Login Now
        </Link>
      </div>
    );
  }

  const userReviews = reviews.filter(r => r.userName === user.name);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <main className="min-h-screen bg-background pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-5xl">
        {/* Profile Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="md:col-span-4"
          >
            <div className="aspect-square rounded-[3rem] bg-secondary/20 border border-border/40 overflow-hidden relative group shadow-2xl">
              {user.image ? (
                <Image 
                  src={user.image} 
                  alt={user.name} 
                  fill 
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-foreground/5 font-black text-[10rem]">
                  SR
                </div>
              )}
            </div>
          </motion.div>

          <div className="md:col-span-8 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest border border-primary/20">
                  Professional Plan
                </span>
                <span className="text-muted-foreground font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                  <FiCalendar /> Joined May 2026
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6 leading-none">
                {user.name}
              </h1>
              <div className="flex flex-wrap items-center gap-6 mb-10 pb-10 border-b border-border/40">
                <div className="flex items-center gap-2 text-muted-foreground font-bold">
                  <FiMail className="text-primary" />
                  {user.email}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground font-bold">
                  <FiLayers className="text-primary" />
                  {userReviews.length} Reviews
                </div>
              </div>

              <Button 
                variant="outline" 
                onClick={handleLogout}
                className="rounded-xl border-destructive/20 text-destructive hover:bg-destructive/5 font-bold gap-2"
              >
                <FiLogOut /> Logout
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Reviews Section */}
        <section>
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-black uppercase tracking-tighter mb-2">My Reviews</h2>
              <p className="text-muted-foreground font-medium text-sm italic">Sharing your experience helps the community grow.</p>
            </div>
          </div>

          {userReviews.length === 0 ? (
            <div className="p-20 border border-border/40 border-dashed rounded-[3rem] text-center flex flex-col items-center">
              <FiLayers className="size-12 text-muted-foreground/20 mb-4" />
              <p className="text-muted-foreground font-bold uppercase tracking-widest text-xs mb-8">You haven&apos;t written any reviews yet.</p>
              <Link href="/product" className={cn(buttonVariants(), "rounded-xl")}>
                Explore Assets
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {userReviews.map((review, idx) => {
                const product = MOCK_PRODUCTS.find(p => p.id === review.productId);
                return (
                  <motion.div 
                    key={`user-review-${idx}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-8 border border-border/40 rounded-[2.5rem] bg-secondary/5 hover:bg-secondary/10 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-5">
                        {/* THE RED REQUEST: Show avatar in user profile reviews */}
                        <div className="size-14 rounded-full overflow-hidden border border-border/40 bg-secondary/20 shadow-lg">
                          {user.image ? (
                            <Image src={user.image} alt={user.name} width={56} height={56} referrerPolicy="no-referrer" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary">
                              <FiUser className="size-6" />
                            </div>
                          )}
                        </div>
                        <div>
                          <Link href={`/product/${review.productId}`} className="font-black uppercase tracking-tight hover:text-primary transition-colors block mb-1 underline decoration-primary/20 hover:decoration-primary/60">
                            {product?.title || "Unknown Asset"}
                          </Link>
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                              <FiStar key={`star-${idx}-${i}`} className={cn("size-3", i < review.rating ? "text-yellow-500 fill-current" : "text-muted-foreground/20")} />
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] font-black font-mono text-muted-foreground uppercase opacity-40">{review.date}</span>
                    </div>
                    <p className="text-muted-foreground text-lg font-medium leading-relaxed italic bg-background/40 p-6 rounded-2xl border border-border/20">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                  </motion.div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FiStar, FiLayers, FiUser } from 'react-icons/fi';
import { Button } from '@/components/ui/button';
import { useStore, Review } from '@/lib/store-context';
import { useAuth } from '@/lib/auth-provider';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface ReviewSectionProps {
  productId: string;
}

export function ReviewSection({ productId }: ReviewSectionProps) {
  const { reviews, addReview } = useStore();
  const { user, profile } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const productReviews = reviews.filter(r => r.productId === productId);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    
    const newReview: Review = {
      productId: productId,
      userName: profile?.full_name || user?.email?.split('@')[0] || "Anonymous Developer",
      userAvatar: profile?.avatar_url || undefined,
      rating,
      comment,
      date: new Date().toLocaleDateString(),
    };
    addReview(newReview);
    setComment("");
  };

  return (
    <section className="mb-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <h2 className="text-4xl font-black tracking-tighter uppercase mb-6">User Reviews</h2>
          <p className="text-muted-foreground mb-10 font-medium">Join the community of developers who have leveled up their projects with this asset.</p>
          
          <div className="bg-secondary/10 border border-border/40 rounded-[2.5rem] p-8 md:p-10 mb-8">
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Write a Review</h3>
            <form onSubmit={handleAddReview} className="space-y-6">
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={`rating-star-${star}`}
                    type="button"
                    onClick={() => setRating(star)}
                    className={cn("text-2xl transition-all", rating >= star ? "text-yellow-500" : "text-muted-foreground/30 hover:text-yellow-500/50")}
                  >
                    <FiStar className={cn(rating >= star && "fill-current")} />
                  </button>
                ))}
              </div>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your thoughts on this asset..."
                className="w-full h-32 bg-background border border-border/40 rounded-2xl p-4 text-sm font-medium focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
              />
              <Button type="submit" className="w-full h-14 rounded-xl font-bold uppercase tracking-widest text-xs">
                Submit Review
              </Button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-7">
           {productReviews.length === 0 ? (
             <div className="h-full flex flex-col items-center justify-center p-20 border border-border/40 border-dashed rounded-[3rem] text-center">
                <FiLayers className="size-10 text-muted-foreground/20 mb-4" />
                <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">No reviews yet. Be the first!</p>
             </div>
           ) : (
             <div className="space-y-6">
                {productReviews.map((review, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={`review-${review.userName}-${idx}`} 
                    className="p-8 border border-border/40 rounded-[2rem] bg-secondary/5"
                  >
                    <div className="flex justify-between items-start mb-6">
                       <div className="flex items-center gap-4">
                          <div className="size-12 rounded-full overflow-hidden border border-border/40 bg-secondary/20 flex-shrink-0">
                            {review.userAvatar ? (
                              <Image src={review.userAvatar} alt={review.userName} width={48} height={48} referrerPolicy="no-referrer" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary">
                                <FiUser className="size-6" />
                              </div>
                            )}
                          </div>
                          <div>
                             <div className="flex gap-1 mb-1">
                               {[...Array(5)].map((_, i) => (
                                 <FiStar key={`review-star-${idx}-${i}`} className={cn("size-3", i < review.rating ? "text-yellow-500 fill-current" : "text-muted-foreground/20")} />
                               ))}
                             </div>
                             <p className="font-bold text-sm tracking-tight">{review.userName}</p>
                          </div>
                       </div>
                       <span className="text-[10px] font-bold text-muted-foreground uppercase opacity-40">{review.date}</span>
                    </div>
                    <p className="text-muted-foreground text-sm font-medium leading-relaxed italic">&ldquo;{review.comment}&rdquo;</p>
                  </motion.div>
                ))}
             </div>
           )}
        </div>
      </div>
    </section>
  );
}

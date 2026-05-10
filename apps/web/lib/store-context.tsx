'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Review {
  productId: number;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
}

interface StoreContextType {
  recentlyViewed: number[];
  addToRecentlyViewed: (productId: number) => void;
  reviews: Review[];
  addReview: (review: Review) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [recentlyViewed, setRecentlyViewed] = useState<number[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const savedViewed = localStorage.getItem('recentlyViewed');
    const savedReviews = localStorage.getItem('productReviews');
    
    if (savedViewed) {
      try { 
        const parsed = JSON.parse(savedViewed);
        requestAnimationFrame(() => setRecentlyViewed(parsed)); 
      } catch (e) { console.error(e); }
    }
    if (savedReviews) {
      try { 
        const parsed = JSON.parse(savedReviews);
        requestAnimationFrame(() => setReviews(parsed));
      } catch (e) { console.error(e); }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    localStorage.setItem('productReviews', JSON.stringify(reviews));
  }, [reviews]);

  const addToRecentlyViewed = React.useCallback((productId: number) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter(id => id !== productId);
      return [productId, ...filtered].slice(0, 5); // Keep last 5
    });
  }, []);

  const addReview = React.useCallback((review: Review) => {
    setReviews(prev => [review, ...prev]);
  }, []);

  return (
    <StoreContext.Provider value={{ recentlyViewed, addToRecentlyViewed, reviews, addReview }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) throw new Error('useStore must be used within a StoreProvider');
  return context;
}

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

interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
}

interface UserContextType {
  user: User | null;
  recentlyViewed: number[];
  addToRecentlyViewed: (productId: number) => void;
  reviews: Review[];
  addReview: (review: Review) => void;
  login: (email: string, name: string) => void;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [recentlyViewed, setRecentlyViewed] = useState<number[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    const savedViewed = localStorage.getItem('recentlyViewed');
    const savedReviews = localStorage.getItem('productReviews');
    
    if (savedUser) {
      try { 
        const parsed = JSON.parse(savedUser);
        requestAnimationFrame(() => setUser(parsed)); 
      } catch (e) { console.error(e); }
    }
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

  useEffect(() => {
    if (user) localStorage.setItem('currentUser', JSON.stringify(user));
    else localStorage.removeItem('currentUser');
  }, [user]);

  const login = React.useCallback((email: string, name: string) => {
    const newUser = {
      id: Math.random().toString(36).substring(7),
      email,
      name,
      image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
    };
    setUser(newUser);
  }, []);

  const logout = React.useCallback(() => {
    setUser(null);
  }, []);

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
    <UserContext.Provider value={{ user, recentlyViewed, addToRecentlyViewed, reviews, addReview, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) throw new Error('useUser must be used within a UserProvider');
  return context;
}

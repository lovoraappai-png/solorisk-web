'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_PRODUCTS } from './data';

export interface CartItem {
  id: number;
  title: string;
  category: string;
  price: number;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (productId: number, quantity?: number) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, delta: number) => void;
  clearCart: () => void;
  totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    let validatedItems: CartItem[] = [];
    const saved = localStorage.getItem('cart');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Ensure all products still exist in MOCK_PRODUCTS and remove duplicates
        validatedItems = parsed.reduce((acc: CartItem[], item: any) => {
          if (MOCK_PRODUCTS.some(p => p.id === item.id) && !acc.some(i => i.id === item.id)) {
            acc.push(item);
          }
          return acc;
        }, []);
      } catch (e) {
        console.error('Failed to parse cart', e);
      }
    }

    // Use requestAnimationFrame to avoid "Calling setState synchronously within an effect" warning
    // and batch the updates together
    requestAnimationFrame(() => {
      if (validatedItems.length > 0) {
        setItems(validatedItems);
      }
      setIsLoaded(true);
    });
  }, []);

  // Save to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('cart', JSON.stringify(items));
    }
  }, [items, isLoaded]);

  const addItem = React.useCallback((productId: number, quantity: number = 1) => {
    const product = MOCK_PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    setItems(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing) {
        return prev.map(item => 
          item.id === productId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, {
        id: product.id,
        title: product.title,
        category: product.category,
        price: product.price,
        quantity: quantity
      }];
    });
  }, []);

  const removeItem = React.useCallback((productId: number) => {
    setItems(prev => prev.filter(item => item.id !== productId));
  }, []);

  const updateQuantity = React.useCallback((productId: number, delta: number) => {
    setItems(prev => prev.map(item => 
      item.id === productId ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  }, []);

  const clearCart = React.useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

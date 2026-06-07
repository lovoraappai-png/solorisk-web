'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import type { Product } from '@/lib/data'

export interface CartItem {
  id: string        // UUID from Supabase
  title: string
  category: string
  price: number
  quantity: number
}

interface CartContextType {
  items: CartItem[]
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, delta: number) => void
  clearCart: () => void
  totalItems: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    let validatedItems: CartItem[] = []
    const saved = localStorage.getItem('cart')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        // Migration: clear old number-ID carts
        if (parsed.length > 0 && typeof parsed[0].id === 'number') {
          localStorage.removeItem('cart')
          validatedItems = []
        } else {
          // Deduplicate by id
          const seen = new Set<string>()
          validatedItems = parsed.filter((item: any) => {
            if (!item.id || typeof item.id !== 'string') return false
            if (seen.has(item.id)) return false
            seen.add(item.id)
            return true
          })
        }
      } catch (e) {
        console.error('Failed to parse cart', e)
      }
    }
    requestAnimationFrame(() => {
      if (validatedItems.length > 0) setItems(validatedItems)
      setIsLoaded(true)
    })
  }, [])

  useEffect(() => {
    if (isLoaded) localStorage.setItem('cart', JSON.stringify(items))
  }, [items, isLoaded])

  const addItem = useCallback((product: Product, quantity: number = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          category: product.category,
          price: product.price,
          quantity,
        },
      ]
    })
  }, [])

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== productId))
  }, [])

  const updateQuantity = useCallback((productId: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    )
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0)

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) throw new Error('useCart must be used within a CartProvider')
  return context
}

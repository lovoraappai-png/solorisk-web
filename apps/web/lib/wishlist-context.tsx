'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'

interface WishlistContextType {
  wishlist: string[]
  toggleWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([])

  useEffect(() => {
    const saved = localStorage.getItem('wishlist')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        // Migration: clear old number-ID wishlists
        if (parsed.length > 0 && typeof parsed[0] === 'number') {
          localStorage.removeItem('wishlist')
          setWishlist([])
          return
        }
        const uniqueIds = Array.from(new Set(parsed)).filter(
          (id): id is string => typeof id === 'string'
        )
        requestAnimationFrame(() => setWishlist(uniqueIds))
      } catch (e) {
        console.error('Failed to parse wishlist', e)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    )
  }, [])

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  )

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (context === undefined)
    throw new Error('useWishlist must be used within a WishlistProvider')
  return context
}

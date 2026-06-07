'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { FiShoppingCart, FiCreditCard, FiHeart, FiShield } from 'react-icons/fi'
import { Button } from '@/components/ui/button'
import { useWishlist } from '@/lib/wishlist-context'
import { useCart } from '@/lib/cart-context'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import type { Product } from '@/lib/data'

interface ProductActionsProps {
  product: Product
}

export function ProductActions({ product }: ProductActionsProps) {
  const { toggleWishlist, isInWishlist } = useWishlist()
  const { addItem } = useCart()
  const router = useRouter()
  const [isFlying, setIsFlying] = useState(false)

  const handleAddToCart = () => {
    addItem(product)
    setIsFlying(true)
    setTimeout(() => setIsFlying(false), 1000)
  }

  const handleBuyNow = () => {
    addItem(product)
    router.push('/cart')
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row gap-4 pt-8">
        <Button
          onClick={handleAddToCart}
          className="relative h-16 flex-1 rounded-2xl text-lg font-black uppercase tracking-tight bg-foreground text-background hover:scale-[1.02] transition-all overflow-hidden"
        >
          <AnimatePresence>
            {isFlying && (
              <motion.div
                initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                animate={{ x: 300, y: -500, scale: 0.1, opacity: 0 }}
                transition={{ duration: 0.8, ease: 'easeIn' }}
                className="absolute inset-0 bg-primary flex items-center justify-center z-10"
              >
                <FiShoppingCart className="size-8" />
              </motion.div>
            )}
          </AnimatePresence>
          <FiShoppingCart className="mr-2" /> Add to Cart
        </Button>
        <Button
          onClick={handleBuyNow}
          className="h-16 flex-1 rounded-2xl text-lg font-black uppercase tracking-tight bg-primary text-primary-foreground hover:scale-[1.02] transition-all"
        >
          <FiCreditCard className="mr-2" /> Buy Now
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={() => toggleWishlist(product.id)}
          className={cn(
            'h-16 w-16 rounded-2xl transition-all border-border/40 shrink-0',
            isInWishlist(product.id)
              ? 'text-red-500 bg-red-500/5 border-red-500/20'
              : 'hover:bg-secondary'
          )}
        >
          <FiHeart className={cn('size-6', isInWishlist(product.id) && 'fill-current')} />
        </Button>
      </div>
      <div className="flex items-center gap-3 text-muted-foreground/60 justify-center sm:justify-start">
        <FiShield className="size-4" />
        <span className="text-[10px] font-bold uppercase tracking-widest">
          Enterprise Grade Security & Support Included
        </span>
      </div>
    </div>
  )
}

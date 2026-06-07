'use client'

import React from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { FiHeart, FiArrowLeft, FiShoppingCart, FiTrash2, FiExternalLink } from 'react-icons/fi'
import Link from 'next/link'
import { useWishlist } from '@/lib/wishlist-context'
import { useCart } from '@/lib/cart-context'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'

export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useWishlist()
  const { addItem } = useCart()
  const [products, setProducts] = React.useState<any[]>([])

  React.useEffect(() => {
    if (wishlist.length === 0) {
      setProducts([])
      return
    }
    const supabase = createClient()
    supabase
      .from('products')
      .select('*')
      .in('id', wishlist)
      .eq('status', 'active')
      .then(({ data }) => setProducts(data ?? []))
  }, [wishlist])

  const wishlistItems = products

  return (
    <main className="min-h-screen bg-background pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-12"
        >
          <Link
            href="/product"
            className="group flex items-center gap-2 text-muted-foreground hover:text-foreground font-bold text-xs uppercase tracking-widest transition-colors"
          >
            <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Continue
            Shopping
          </Link>
        </motion.div>

        <header className="mb-20">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none mb-4">
            Saved <span className="text-muted-foreground">Assets.</span>
          </h1>
          <p className="text-xl text-muted-foreground font-medium max-w-2xl">
            Everything you need for your next breakthrough project, saved and ready for launch.
          </p>
        </header>

        {wishlistItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-32 text-center bg-secondary/10 border border-border/40 border-dashed rounded-[3rem]"
          >
            <div className="size-24 rounded-full bg-secondary/30 flex items-center justify-center mx-auto mb-8">
              <FiHeart className="size-10 text-muted-foreground" />
            </div>
            <h3 className="text-3xl font-black tracking-tighter mb-4 uppercase">
              Your wishlist is empty
            </h3>
            <p className="text-muted-foreground font-medium mb-12 max-w-sm mx-auto">
              Save the tools that catch your eye and come back to them when you&apos;re ready to
              build.
            </p>
            <Link
              href="/product"
              className={cn(
                buttonVariants(),
                'h-16 px-10 rounded-2xl font-black uppercase tracking-tight text-lg'
              )}
            >
              Find Your Assets
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {wishlistItems.map((product) => (
                <motion.div
                  key={`wishlist-product-${product.id}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="group relative border border-border/40 bg-card rounded-[2.5rem] overflow-hidden hover:border-primary/20 transition-all duration-500 flex flex-col hover:shadow-2xl"
                >
                  <div className="aspect-video bg-secondary/20 relative flex items-center justify-center">
                    <span className="text-6xl font-black text-foreground/5 group-hover:text-primary/10 transition-colors select-none uppercase">
                      SR
                    </span>
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-4 right-4 size-12 rounded-2xl bg-background/80 backdrop-blur-md border border-border/40 flex items-center justify-center text-red-500 shadow-lg hover:scale-110 active:scale-95 transition-all"
                    >
                      <FiHeart className="size-5 fill-current" />
                    </button>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-background/80 backdrop-blur-md border border-border/40 text-[10px] font-bold uppercase tracking-widest">
                        {product.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-10 flex flex-col flex-1">
                    <h3 className="font-black text-2xl tracking-tighter mb-2 leading-tight group-hover:text-primary transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-muted-foreground text-sm font-medium leading-relaxed mb-8 line-clamp-2">
                      {product.description}
                    </p>

                    <div className="mt-auto space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-3xl font-black tracking-tighter">
                          ${product.price}
                        </span>
                        <div className="flex gap-2">
                          <Link
                            href={`/product/${product.id}`}
                            className={cn(
                              buttonVariants({ variant: 'outline', size: 'icon' }),
                              'size-12 rounded-2xl'
                            )}
                          >
                            <FiExternalLink className="size-5" />
                          </Link>
                          <Button
                            className="h-12 px-6 rounded-2xl font-bold uppercase text-xs"
                            onClick={(e) => {
                              e.stopPropagation()
                              addItem(product)
                            }}
                          >
                            <FiShoppingCart className="mr-2" /> Add to Cart
                          </Button>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        onClick={() => toggleWishlist(product.id)}
                        className="w-full text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl py-6 font-bold uppercase text-[10px] tracking-widest gap-2"
                      >
                        <FiTrash2 className="size-4" /> Remove from Wishlist
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </main>
  )
}

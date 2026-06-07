'use client'

import React from 'react'
import { motion } from 'motion/react'
import { FiCheckCircle, FiPackage, FiTruck, FiCalendar, FiArrowRight, FiDownload } from 'react-icons/fi'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { formatDate, formatCurrency } from '@/lib/utils'

export default function OrderConfirmationClient({ order }: { order: any }) {
  return (
    <main className="min-h-screen bg-background pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="relative inline-block mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="size-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto"
            >
              <FiCheckCircle className="size-12 text-primary" />
            </motion.div>
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full -z-10" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4">
            Payment <span className="text-primary">Successful.</span>
          </h1>
          <p className="text-muted-foreground font-medium text-lg max-w-xl mx-auto leading-relaxed">
            Your order has been confirmed. Download your assets from your profile.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-8 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-secondary/5 border border-border/40 rounded-[2.5rem] p-8 md:p-10"
            >
              <h2 className="text-xl font-black uppercase tracking-tight mb-8 flex items-center gap-3">
                <FiPackage className="text-primary" /> Order Summary
              </h2>
              <div className="space-y-6">
                {order.order_items.map((item: any) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div className="flex gap-4">
                      <div className="size-12 bg-background border border-border/40 rounded-xl flex items-center justify-center font-black text-xs text-muted-foreground">
                        SR
                      </div>
                      <div>
                        <p className="font-bold">{item.product_name}</p>
                        {item.quantity > 1 && (
                          <p className="text-xs text-muted-foreground uppercase tracking-widest">
                            Qty: {item.quantity}
                          </p>
                        )}
                      </div>
                    </div>
                    <p className="font-black">{formatCurrency(item.price * item.quantity)}</p>
                  </div>
                ))}
                <Separator className="bg-border/40 my-6" />
                <div className="space-y-4">
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatCurrency(order.amount - 5)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-muted-foreground">Platform Fee</span>
                    <span>{formatCurrency(5)}</span>
                  </div>
                  <div className="flex justify-between text-xl font-black pt-4">
                    <span>Total Amount</span>
                    <span className="text-primary">{formatCurrency(order.amount)}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-secondary/20 rounded-[2rem] p-8 flex flex-col sm:flex-row justify-between items-center gap-6"
            >
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-2xl bg-foreground text-background flex items-center justify-center">
                  <FiDownload className="size-6" />
                </div>
                <div>
                  <h3 className="font-black uppercase text-xs tracking-widest mb-1">
                    Download Assets
                  </h3>
                  <p className="text-sm text-muted-foreground font-medium">
                    Access your files in your profile dashboard.
                  </p>
                </div>
              </div>
              <Link href="/profile">
                <Button
                  variant="outline"
                  className="rounded-xl font-bold uppercase tracking-tight py-6 px-8 border-foreground hover:bg-foreground hover:text-background transition-all"
                >
                  Go to Downloads
                </Button>
              </Link>
            </motion.div>
          </div>

          <div className="md:col-span-4 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-foreground text-background rounded-[2.5rem] p-8"
            >
              <div className="space-y-8">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-background/50 mb-2">
                    Order ID
                  </p>
                  <p className="font-black tracking-tight text-sm font-mono">
                    {order.id.slice(0, 8).toUpperCase()}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-background/50 mb-2">
                    Order Date
                  </p>
                  <p className="font-black tracking-tight">{formatDate(order.created_at)}</p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-background/50 mb-2 flex items-center gap-1">
                    <FiCalendar className="size-3" /> Delivery
                  </p>
                  <p className="font-black tracking-tight text-primary">Instant via email</p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-background/50 mb-2 flex items-center gap-1">
                    <FiTruck className="size-3" /> Method
                  </p>
                  <p className="font-black tracking-tight uppercase">Digital Transfer</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-16 text-center"
        >
          <Link
            href="/product"
            className="inline-flex items-center gap-3 text-sm font-black uppercase tracking-widest hover:text-primary transition-colors group"
          >
            <FiArrowRight className="rotate-180 group-hover:-translate-x-2 transition-transform" />
            Back to Marketplace
          </Link>
        </motion.div>
      </div>
    </main>
  )
}

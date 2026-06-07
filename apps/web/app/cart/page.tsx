"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FiTrash2, FiPlus, FiMinus, FiArrowLeft, FiShield, FiShoppingCart } from "react-icons/fi";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/cart-context";

export default function CartPage() {
  const router = useRouter();
  const { items, updateQuantity, removeItem } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const platformFee = items.length > 0 ? 5 : 0;
  const total = subtotal + platformFee;

  const handleCheckout = async () => {
    setIsCheckingOut(true)
    try {
      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.id, quantity: i.quantity })),
        }),
      })

      if (!res.ok) {
        const err = await res.json()
        alert(err.error || 'Failed to create order')
        setIsCheckingOut(false)
        return
      }

      const { orderId, razorpayOrderId, amount, currency, keyId } = await res.json()

      const rzp = new window.Razorpay({
        key: keyId,
        amount,
        currency,
        name: 'Solo Risk',
        description: 'Digital Assets Purchase',
        order_id: razorpayOrderId,
        handler: async (response) => {
          const verifyRes = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              orderId,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            }),
          })
          if (verifyRes.ok) {
            router.push(`/order/confirmation?orderId=${orderId}`)
          } else {
            alert('Payment verification failed. Contact support.')
          }
        },
        prefill: {},
        theme: { color: '#000000' },
        modal: {
          ondismiss: () => setIsCheckingOut(false),
        },
      })
      rzp.open()
    } catch (err) {
      console.error(err)
      setIsCheckingOut(false)
    }
  }

  return (
    <main className="min-h-screen bg-background pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-7xl">
        <motion.div
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           className="flex items-center gap-4 mb-12"
        >
          <Link href="/product" className="text-muted-foreground hover:text-foreground flex items-center gap-2 font-bold text-xs uppercase tracking-widest transition-colors">
            <FiArrowLeft /> Continue Shopping
          </Link>
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-16 uppercase leading-none">
          Your <span className="text-muted-foreground">Cart.</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Cart Content */}
          <div className="lg:col-span-8">
            {items.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-24 md:py-32 text-center bg-secondary/5 border border-border/40 border-dashed rounded-[3rem] px-6"
              >
                <div className="relative inline-block mb-10">
                  <div className="size-24 rounded-full bg-secondary/20 flex items-center justify-center mx-auto relative z-10 transition-transform group-hover:scale-110">
                    <FiShoppingCart className="size-10 text-muted-foreground" />
                  </div>
                  <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                </div>
                <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-4 uppercase">Your space is <span className="text-muted-foreground">Empty.</span></h3>
                <p className="text-muted-foreground font-medium mb-12 max-w-md mx-auto leading-relaxed">
                  Discover premium digital assets to accelerate your next project. Our marketplace is filled with high-quality kits waiting for you.
                </p>
                <Link 
                  href="/product" 
                  className={cn(
                    buttonVariants({ size: "lg" }), 
                    "h-16 px-12 rounded-2xl font-black uppercase tracking-tight shadow-xl shadow-primary/20 hover:scale-105 transition-all"
                  )}
                >
                  Explore Showcase
                </Link>
                
                <div className="mt-16 pt-16 border-t border-border/20 grid grid-cols-1 sm:grid-cols-3 gap-8">
                   <div className="flex flex-col items-center">
                      <div className="h-1 bg-primary/20 w-12 rounded-full mb-4" />
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Instant Delivery</p>
                   </div>
                   <div className="flex flex-col items-center">
                      <div className="h-1 bg-primary/20 w-12 rounded-full mb-4" />
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Premium Code</p>
                   </div>
                   <div className="flex flex-col items-center">
                      <div className="h-1 bg-primary/20 w-12 rounded-full mb-4" />
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Lifetime Access</p>
                   </div>
                </div>
              </motion.div>
            ) : (
              <div className="space-y-8">
                <AnimatePresence mode="popLayout">
                  {items.map((item) => (
                    <motion.div
                      key={`cart-item-${item.id}`}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="group p-8 md:p-10 border border-border/40 rounded-[2.5rem] bg-secondary/5 hover:bg-background transition-all hover:shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-8"
                    >
                      <div className="flex items-center gap-8">
                        <div className="size-24 bg-card rounded-3xl flex items-center justify-center text-foreground/5 font-black text-4xl select-none group-hover:text-primary/10 transition-colors">
                          SR
                        </div>
                        <div>
                          <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">{item.category}</p>
                          <h3 className="text-xl md:text-2xl font-black tracking-tighter mb-2">{item.title}</h3>
                          <p className="text-lg font-bold">${item.price}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between md:justify-end gap-10">
                        <div className="flex items-center gap-2 bg-background border border-border/40 rounded-2xl p-1 shrink-0">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="size-10 rounded-xl"
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            <FiMinus />
                          </Button>
                          <span className="w-10 text-center font-black text-lg">{item.quantity}</span>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="size-10 rounded-xl"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <FiPlus />
                          </Button>
                        </div>

                        <div className="flex items-center gap-6">
                           <div className="text-right hidden sm:block">
                              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Subtotal</p>
                              <p className="text-xl font-black">${item.price * item.quantity}</p>
                           </div>
                           <Button 
                            variant="ghost" 
                            size="icon" 
                            className="size-12 rounded-2xl text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                            onClick={() => removeItem(item.id)}
                          >
                            <FiTrash2 className="size-5" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
            <div className="bg-foreground text-background rounded-[3rem] p-10 md:p-12 border border-foreground">
              <h2 className="text-3xl font-black mb-10 tracking-tighter uppercase">Summary</h2>
              
              <div className="space-y-6">
                <div className="flex justify-between font-bold text-lg">
                  <span className="text-background/50">Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between font-bold text-lg">
                  <span className="text-background/50">Platform Fee</span>
                  <span>${platformFee}</span>
                </div>
                <Separator className="bg-background/20 my-8" />
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-background/50 mb-1">Total</p>
                    <p className="text-5xl font-black tracking-tighter">${total}</p>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-background/50 mb-2">USD</span>
                </div>

                <div className="pt-10 space-y-4">
                  <Button 
                    onClick={handleCheckout}
                    disabled={isCheckingOut || items.length === 0}
                    className="w-full h-16 rounded-2xl bg-primary-foreground text-primary text-lg font-black uppercase tracking-tight hover:scale-[1.02] transition-all disabled:opacity-50 disabled:scale-100"
                  >
                    {isCheckingOut ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        className="size-6 border-b-2 border-primary rounded-full"
                      />
                    ) : (
                      "Checkout Now"
                    )}
                  </Button>
                  <div className="flex items-center justify-center gap-2 text-background/40">
                    <FiShield className="size-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Secured by Stripe Architecture</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 p-10 border border-border/40 rounded-[2.5rem] bg-secondary/5">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Promo Code</p>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="CODE"
                  className="bg-background border border-border/40 rounded-xl px-4 py-3 text-sm font-bold uppercase w-full outline-none focus:border-primary transition-colors"
                />
                <Button variant="outline" className="rounded-xl px-6 h-auto font-bold h-12">Apply</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

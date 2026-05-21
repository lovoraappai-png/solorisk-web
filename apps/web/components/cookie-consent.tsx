'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Info, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';

export function CookieConsent() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      // Delay showing the banner for a better UX
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setIsVisible(false);
  };

  const isAdminRoute = pathname?.startsWith('/admin');
  if (isAdminRoute || !isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 20, stiffness: 100 }}
          className="fixed bottom-6 left-6 right-6 z-[100] md:left-auto md:max-w-md"
        >
          <div className="bg-background/80 backdrop-blur-xl border border-border/40 p-6 rounded-[2rem] shadow-2xl overflow-hidden relative group">
            {/* Background design elements */}
            <div className="absolute -top-10 -right-10 size-32 bg-primary/5 rounded-full blur-3xl transition-transform group-hover:scale-150 duration-700" />
            
            <div className="relative flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                  <Info className="size-5" />
                </div>
                <button 
                  onClick={handleDecline}
                  className="p-2 hover:bg-secondary rounded-xl transition-colors text-muted-foreground"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="space-y-2">
                <h3 className="font-black uppercase tracking-tight text-sm">Cookie Policy</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking &quot;Accept All&quot;, you consent to our use of cookies.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button 
                  onClick={handleAccept}
                  className="flex-1 rounded-xl bg-foreground text-background font-black uppercase tracking-tighter text-[10px] h-11"
                >
                  Accept All
                </Button>
                <Button 
                  variant="outline"
                  onClick={handleDecline}
                  className="flex-1 rounded-xl border-border/40 text-[10px] font-black uppercase tracking-tighter h-11"
                >
                  Reject Non-Essential
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

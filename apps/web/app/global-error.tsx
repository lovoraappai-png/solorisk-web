'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Home, RefreshCcw } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <main className="min-h-screen bg-background flex items-center justify-center p-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md w-full space-y-6"
          >
            <div className="size-20 mx-auto rounded-3xl bg-destructive/10 flex items-center justify-center border border-destructive/20 shadow-inner">
              <AlertTriangle className="size-10 text-destructive" />
            </div>
            
            <div className="space-y-2">
              <h1 className="text-3xl font-black uppercase tracking-tighter">System Error</h1>
              <p className="text-muted-foreground font-medium">
                A critical error occurred while rendering this page. Our team has been notified.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <Button 
                onClick={() => reset()} 
                className="w-full sm:w-auto rounded-xl font-black uppercase tracking-widest gap-2"
              >
                <RefreshCcw className="size-4" /> Try Again
              </Button>
              <Button 
                asChild
                variant="outline"
                className="w-full sm:w-auto rounded-xl font-black uppercase tracking-widest gap-2"
              >
                <Link href="/">
                  <Home className="size-4" /> Return Home
                </Link>
              </Button>
            </div>
          </motion.div>
        </main>
      </body>
    </html>
  );
}

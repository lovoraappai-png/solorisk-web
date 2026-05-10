'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Home, RefreshCcw } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function ErrorPage({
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
    <main className="min-h-[80vh] flex items-center justify-center p-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full space-y-6"
      >
        <div className="size-20 mx-auto rounded-3xl bg-secondary/30 flex items-center justify-center border border-border/50">
          <AlertCircle className="size-10 text-destructive" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-3xl font-black uppercase tracking-tighter">Something went wrong</h1>
          <p className="text-muted-foreground font-medium">
            We encountered an unexpected error while processing your request.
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
              <Home className="size-4" /> Go Home
            </Link>
          </Button>
        </div>
      </motion.div>
    </main>
  );
}

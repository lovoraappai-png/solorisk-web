import { MapPinOff, Home } from 'lucide-react';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function NotFound() {
  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="size-24 mb-8 rounded-3xl bg-secondary/30 flex items-center justify-center border border-border/50 shadow-inner">
        <MapPinOff className="size-12 text-muted-foreground" />
      </div>
      
      <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4 text-primary/10 select-none">
        404
      </h1>
      
      <div className="space-y-3 relative z-10 -mt-10 mb-8">
        <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">
          Page Not Found
        </h2>
        <p className="text-muted-foreground font-medium max-w-sm mx-auto">
          The asset or page you are looking for has been moved or no longer exists.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link href="/" className={cn(buttonVariants(), "w-full sm:w-auto rounded-xl font-black uppercase tracking-widest gap-2")}>
          <Home className="size-4" /> Return Home
        </Link>
      </div>
    </main>
  );
}

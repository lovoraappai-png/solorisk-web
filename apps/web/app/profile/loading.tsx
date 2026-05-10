import { motion } from 'framer-motion';

export default function ProfileLoading() {
  return (
    <main className="min-h-screen bg-background pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="w-40 h-4 bg-secondary/50 rounded-full mb-8 animate-pulse" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Skeleton */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 shadow-xl">
              <div className="flex flex-col items-center text-center mb-8">
                <div className="size-24 rounded-3xl bg-secondary/50 animate-pulse mb-4" />
                <div className="w-32 h-6 bg-secondary/50 rounded-full animate-pulse mb-2" />
                <div className="w-48 h-4 bg-secondary/50 rounded-full animate-pulse" />
              </div>
              <div className="space-y-3">
                <div className="w-full h-12 bg-secondary/30 rounded-xl animate-pulse" />
                <div className="w-full h-12 bg-secondary/30 rounded-xl animate-pulse" />
                <div className="w-full h-12 bg-secondary/30 rounded-xl animate-pulse" />
              </div>
            </div>
          </div>

          {/* Main Content Skeleton */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
              <div className="w-48 h-8 bg-secondary/50 rounded-full animate-pulse mb-8" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="h-24 rounded-2xl bg-secondary/20 border border-border/20 animate-pulse" />
                <div className="h-24 rounded-2xl bg-secondary/20 border border-border/20 animate-pulse" />
              </div>
            </div>
            
            <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 md:p-10 shadow-xl">
              <div className="w-48 h-8 bg-secondary/50 rounded-full animate-pulse mb-8" />
              <div className="space-y-4">
                <div className="w-full h-20 rounded-2xl bg-secondary/20 animate-pulse" />
                <div className="w-full h-20 rounded-2xl bg-secondary/20 animate-pulse" />
                <div className="w-full h-20 rounded-2xl bg-secondary/20 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

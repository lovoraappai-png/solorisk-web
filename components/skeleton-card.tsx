import React from 'react';

export const SkeletonCard = () => (
  <div className="border border-border/40 bg-card rounded-[2rem] overflow-hidden flex flex-col h-full animate-pulse">
    <div className="aspect-[4/3] bg-secondary/20" />
    <div className="p-8 space-y-4">
      <div className="flex justify-between">
        <div className="h-6 w-1/2 bg-secondary/20 rounded-md" />
        <div className="h-6 w-1/4 bg-secondary/20 rounded-md" />
      </div>
      <div className="h-4 w-full bg-secondary/10 rounded-md" />
      <div className="h-4 w-2/3 bg-secondary/10 rounded-md" />
      <div className="pt-4 flex gap-2">
        <div className="h-12 flex-1 bg-secondary/20 rounded-2xl" />
        <div className="h-12 w-12 bg-secondary/20 rounded-2xl" />
      </div>
    </div>
  </div>
);

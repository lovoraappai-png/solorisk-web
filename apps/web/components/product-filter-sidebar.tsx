'use client';

import React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FiCheck, FiChevronDown } from 'react-icons/fi';
import { CATEGORIES } from '@/lib/data';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export function ProductFilterSidebar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const selectedCategory = searchParams.get('category') || 'All';
  const selectedSubcategory = searchParams.get('subcategory') || 'All';

  const updateFilters = (category: string, subcategory: string = 'All') => {
    const params = new URLSearchParams(searchParams.toString());
    if (category === 'All') {
      params.delete('category');
      params.delete('subcategory');
    } else {
      params.set('category', category);
      if (subcategory === 'All') {
        params.delete('subcategory');
      } else {
        params.set('subcategory', subcategory);
      }
    }
    params.set('page', '1');
    router.push(`/product?${params.toString()}`, { scroll: false });
  };

  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="sticky top-28 space-y-8">
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Categories</h3>
            {selectedCategory !== "All" && (
              <span className="size-2 rounded-full bg-primary animate-pulse" />
            )}
          </div>
          <ul className="space-y-1">
            <li>
              <button
                onClick={() => updateFilters("All")}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all text-sm font-bold flex items-center justify-between ${selectedCategory === "All" ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' : 'hover:bg-secondary text-muted-foreground hover:text-foreground'}`}
              >
                All Products
                {selectedCategory === "All" && <FiCheck className="size-4" />}
              </button>
            </li>
            {CATEGORIES.map((cat) => (
              <li key={`category-nav-${cat.name}`} className="space-y-1">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger
                      onClick={() => updateFilters(cat.name)}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-all text-sm font-bold flex items-center justify-between ${selectedCategory === cat.name ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' : 'hover:bg-secondary text-muted-foreground hover:text-foreground'}`}
                    >
                      {cat.name}
                      {selectedCategory === cat.name && <FiCheck className="size-4" />}
                    </TooltipTrigger>
                    <TooltipContent side="right" className="bg-foreground text-background font-bold text-[10px] uppercase tracking-widest p-3">
                      <p>{cat.description}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
                
                <AnimatePresence>
                  {selectedCategory === cat.name && cat.subcategories && (
                    <motion.ul
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-4 space-y-1 overflow-hidden"
                    >
                      {cat.subcategories.map((sub) => (
                        <li key={`sub-${sub}`}>
                          <button
                            onClick={() => updateFilters(cat.name, sub)}
                            className={cn(
                              "w-full text-left px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                              selectedSubcategory === sub 
                                ? "text-primary bg-primary/5" 
                                : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                            )}
                          >
                            {sub}
                          </button>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}

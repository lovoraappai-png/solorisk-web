'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FiSearch, FiChevronDown, FiXCircle } from 'react-icons/fi';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'motion/react';
import { CATEGORIES } from '@/lib/data';

const SORT_OPTIONS = [
  { label: "Newest First", value: "newest" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Most Popular", value: "popularity" },
];

export function ProductSearchSort() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isCategoryMobileOpen, setIsCategoryMobileOpen] = useState(false);

  const selectedCategory = searchParams.get('category') || 'All';
  const sortBy = searchParams.get('sort') || 'newest';

  useEffect(() => {
    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (searchQuery) params.set('q', searchQuery);
      else params.delete('q');
      params.set('page', '1');
      router.push(`/product?${params.toString()}`, { scroll: false });
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery, router, searchParams]);

  const updateSort = (val: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('sort', val);
    router.push(`/product?${params.toString()}`, { scroll: false });
    setIsSortOpen(false);
  };

  const clearFilters = () => {
    setSearchQuery('');
    router.push('/product');
  };

  const isFiltered = searchParams.has('category') || searchParams.has('subcategory') || searchParams.has('q');

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="flex w-full mb-12 border-b border-border/40 pb-8"
    >
      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6 lg:gap-4 w-full">
        {/* Search */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
          <div className="relative group w-full lg:w-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="text-muted-foreground group-focus-within:text-foreground transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-80 lg:w-96 pl-10 pr-4 py-2.5 bg-background/80 backdrop-blur-xl border border-border/40 rounded-full focus:outline-none focus:border-foreground/30 focus:ring-1 focus:ring-foreground/30 transition-all text-sm text-foreground placeholder:text-muted-foreground"
            />
          </div>
          {isFiltered && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={clearFilters}
              className="rounded-full text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground h-10 px-4 w-full sm:w-auto"
            >
              <FiXCircle className="mr-2" /> Clear All
            </Button>
          )}
        </div>
        
        {/* Mobile Category & Sort */}
        <div className="flex flex-row gap-3 w-full lg:w-auto justify-end">
          {/* Category Dropdown (Mobile/Tablet Only) */}
          <div className="relative flex-1 lg:hidden">
            <button
              onClick={() => setIsCategoryMobileOpen(!isCategoryMobileOpen)}
              className="w-full px-4 py-2.5 bg-background/80 backdrop-blur-xl border border-border/40 rounded-full flex items-center justify-center gap-2 hover:bg-primary/5 transition-colors text-sm group"
            >
              <span className="text-foreground font-medium truncate">
                Cat: {selectedCategory}
              </span>
              <FiChevronDown className={`shrink-0 text-muted-foreground group-hover:text-foreground transition-transform duration-300 ${isCategoryMobileOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {isCategoryMobileOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute left-0 mt-2 w-56 bg-background/90 border border-border/40 rounded-2xl shadow-2xl z-20 backdrop-blur-xl p-1"
                >
                  <button
                    onClick={() => { router.push('/product'); setIsCategoryMobileOpen(false); }}
                    className={`w-full text-left px-4 py-3 text-sm rounded-xl transition-colors ${selectedCategory === "All" ? 'bg-primary/10 text-primary font-bold' : 'text-muted-foreground hover:bg-secondary'}`}
                  >
                    All Products
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={`mobile-cat-${cat.name}`}
                      onClick={() => { 
                        const params = new URLSearchParams(searchParams.toString());
                        params.set('category', cat.name);
                        params.delete('subcategory');
                        router.push(`/product?${params.toString()}`);
                        setIsCategoryMobileOpen(false); 
                      }}
                      className={`w-full text-left px-4 py-3 text-sm rounded-xl transition-colors ${selectedCategory === cat.name ? 'bg-primary/10 text-primary font-bold' : 'text-muted-foreground hover:bg-secondary'}`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sort Dropdown */}
          <div className="relative flex-1 md:w-56 md:flex-none">
            <button
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="w-full px-4 py-2.5 bg-background/80 backdrop-blur-xl border border-border/40 rounded-full flex items-center justify-center md:justify-between gap-2 hover:bg-primary/5 transition-colors text-sm group"
            >
              <span className="text-foreground md:text-muted-foreground truncate group-hover:text-foreground transition-colors font-medium">
                Sort: {SORT_OPTIONS.find(o => o.value === sortBy)?.label}
              </span>
              <FiChevronDown className={`shrink-0 text-muted-foreground group-hover:text-foreground transition-transform duration-300 ${isSortOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {isSortOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-56 bg-background/90 border border-border/40 rounded-2xl shadow-2xl z-20 backdrop-blur-xl p-1"
                >
                  {SORT_OPTIONS.map((option) => (
                    <button
                      key={`sort-option-${option.value}`}
                      onClick={() => updateSort(option.value)}
                      className={`w-full text-left px-4 py-3 text-sm rounded-xl transition-colors ${sortBy === option.value ? 'bg-primary/10 text-primary font-bold' : 'text-muted-foreground hover:bg-secondary'}`}
                    >
                      {option.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

import React, { Suspense } from "react";
import { MOCK_PRODUCTS } from "@/lib/data";
import { ProductFilterSidebar } from "@/components/product-filter-sidebar";
import { ProductSearchSort } from "@/components/product-search-sort";
import { ProductList } from "@/components/product-list";
import { RecentlyViewedList } from "@/components/recently-viewed-list";
import { SkeletonCard } from "@/components/skeleton-card";

const ITEMS_PER_PAGE = 6;

export default async function ProductPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const selectedCategory = (params.category as string) || "All";
  const selectedSubcategory = (params.subcategory as string) || "All";
  const sortBy = (params.sort as string) || "newest";
  const searchQuery = (params.q as string) || "";
  const currentPage = parseInt((params.page as string) || "1");

  // Filtering Logic
  const filteredProducts = MOCK_PRODUCTS.filter((product) => {
    if (selectedCategory !== "All" && product.category !== selectedCategory) return false;
    if (selectedCategory === "Website" && selectedSubcategory !== "All" && product.subcategory !== selectedSubcategory) return false;
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (!product.title.toLowerCase().includes(query) && 
          !product.description.toLowerCase().includes(query) &&
          !product.tags?.some(tag => tag.toLowerCase().includes(query))) {
        return false;
      }
    }
    return true;
  });

  // Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price_asc") return a.price - b.price;
    if (sortBy === "price_desc") return b.price - a.price;
    if (sortBy === "popularity") return (b as any).popularity - (a as any).popularity;
    if (sortBy === "newest") return new Date(b.date).getTime() - new Date(a.date).getTime();
    return 0;
  });

  const totalPages = Math.ceil(sortedProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <main className="relative w-full min-h-screen bg-background flex flex-col pt-24 px-4 sm:px-6 lg:px-8 pb-20 selection:bg-foreground selection:text-background overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        <Suspense fallback={<div className="h-20 w-full bg-secondary/10 animate-pulse rounded-full mb-12" />}>
          <ProductSearchSort />
        </Suspense>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
          <Suspense fallback={<div className="w-64 h-[500px] bg-secondary/5 animate-pulse rounded-[2rem]" />}>
            <ProductFilterSidebar />
          </Suspense>

          <Suspense fallback={
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          }>
            <ProductList 
              products={paginatedProducts} 
              currentPage={currentPage} 
              totalPages={totalPages} 
            />
          </Suspense>
        </div>

        <RecentlyViewedList />
      </div>
    </main>
  );
}

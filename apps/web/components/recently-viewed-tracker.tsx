'use client';

import { useEffect } from 'react';
import { useStore } from '@/lib/store-context';

export function RecentlyViewedTracker({ productId }: { productId: string }) {
  const { addToRecentlyViewed } = useStore();

  useEffect(() => {
    addToRecentlyViewed(productId);
  }, [productId, addToRecentlyViewed]);

  return null;
}

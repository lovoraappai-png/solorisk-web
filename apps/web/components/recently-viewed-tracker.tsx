'use client';

import { useEffect } from 'react';
import { useUser } from '@/lib/user-context';

export function RecentlyViewedTracker({ productId }: { productId: number }) {
  const { addToRecentlyViewed } = useUser();

  useEffect(() => {
    addToRecentlyViewed(productId);
  }, [productId, addToRecentlyViewed]);

  return null;
}

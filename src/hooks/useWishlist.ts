import { useState, useEffect } from 'react';
import type { WishlistItem } from '../types';
import { wishlistService } from '../services/wishlistService';

export const useWishlist = (activityId: string | undefined) => {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadWishlist = async () => {
    if (!activityId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const data = await wishlistService.getByActivityId(activityId);
    setWishlistItems(data);
    setLoading(false);
  };

  useEffect(() => {
    loadWishlist();
  }, [activityId]);

  return { wishlistItems, loading, reload: loadWishlist };
};

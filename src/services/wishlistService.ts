import { db } from '../db/database';
import type { WishlistItem } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const wishlistService = {
  async getByActivityId(activityId: string): Promise<WishlistItem[]> {
    return await db.wishlistItems
      .where('activityId')
      .equals(activityId)
      .reverse()
      .sortBy('createdAt');
  },

  async getById(id: string): Promise<WishlistItem | undefined> {
    return await db.wishlistItems.get(id);
  },

  async create(data: Omit<WishlistItem, 'id' | 'createdAt'>): Promise<WishlistItem> {
    const wishlistItem: WishlistItem = {
      id: uuidv4(),
      ...data,
      createdAt: new Date(),
    };
    await db.wishlistItems.add(wishlistItem);
    return wishlistItem;
  },

  async update(id: string, data: Partial<Omit<WishlistItem, 'id' | 'createdAt' | 'activityId'>>): Promise<void> {
    await db.wishlistItems.update(id, data);
  },

  async delete(id: string): Promise<void> {
    await db.wishlistItems.delete(id);
  },
};

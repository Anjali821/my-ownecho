import { db } from '../db/database';
import type { Activity } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const activityService = {
  async getAll(): Promise<Activity[]> {
    return await db.activities.orderBy('createdAt').reverse().toArray();
  },

  async getById(id: string): Promise<Activity | undefined> {
    return await db.activities.get(id);
  },

  async create(data: Omit<Activity, 'id' | 'createdAt'>): Promise<Activity> {
    const activity: Activity = {
      id: uuidv4(),
      ...data,
      createdAt: new Date(),
    };
    await db.activities.add(activity);
    return activity;
  },

  async update(id: string, data: Partial<Omit<Activity, 'id' | 'createdAt'>>): Promise<void> {
    await db.activities.update(id, data);
  },

  async delete(id: string): Promise<void> {
    await db.activities.delete(id);
    // Also delete related journey logs and wishlist items
    await db.journeyLogs.where('activityId').equals(id).delete();
    await db.wishlistItems.where('activityId').equals(id).delete();
  },
};

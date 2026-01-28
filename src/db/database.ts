import Dexie, { type Table } from 'dexie';
import type { Activity, JourneyLog, WishlistItem } from '../types';

export class AppDatabase extends Dexie {
  activities!: Table<Activity, string>;
  journeyLogs!: Table<JourneyLog, string>;
  wishlistItems!: Table<WishlistItem, string>;

  constructor() {
    super('PersonalActivitiesDB');
    
    this.version(1).stores({
      activities: 'id, createdAt',
      journeyLogs: 'id, activityId, createdAt',
      wishlistItems: 'id, activityId, createdAt',
    });
  }
}

export const db = new AppDatabase();

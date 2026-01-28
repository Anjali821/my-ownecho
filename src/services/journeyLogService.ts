import { db } from '../db/database';
import type { JourneyLog } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const journeyLogService = {
  async getByActivityId(activityId: string): Promise<JourneyLog[]> {
    return await db.journeyLogs
      .where('activityId')
      .equals(activityId)
      .reverse()
      .sortBy('createdAt');
  },

  async getById(id: string): Promise<JourneyLog | undefined> {
    return await db.journeyLogs.get(id);
  },

  async create(data: Omit<JourneyLog, 'id' | 'createdAt'>): Promise<JourneyLog> {
    const journeyLog: JourneyLog = {
      id: uuidv4(),
      ...data,
      createdAt: new Date(),
    };
    await db.journeyLogs.add(journeyLog);
    return journeyLog;
  },

  async update(id: string, data: Partial<Omit<JourneyLog, 'id' | 'createdAt' | 'activityId'>>): Promise<void> {
    await db.journeyLogs.update(id, data);
  },

  async delete(id: string): Promise<void> {
    await db.journeyLogs.delete(id);
  },
};

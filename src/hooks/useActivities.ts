import { useState, useEffect } from 'react';
import type { Activity } from '../types';
import { activityService } from '../services/activityService';

export const useActivities = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  const loadActivities = async () => {
    setLoading(true);
    const data = await activityService.getAll();
    setActivities(data);
    setLoading(false);
  };

  useEffect(() => {
    loadActivities();
  }, []);

  return { activities, loading, reload: loadActivities };
};

export const useActivity = (id: string | undefined) => {
  const [activity, setActivity] = useState<Activity | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    const loadActivity = async () => {
      setLoading(true);
      const data = await activityService.getById(id);
      setActivity(data || null);
      setLoading(false);
    };

    loadActivity();
  }, [id]);

  return { activity, loading };
};

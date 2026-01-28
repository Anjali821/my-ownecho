import { useState, useEffect } from 'react';
import type { JourneyLog } from '../types';
import { journeyLogService } from '../services/journeyLogService';

export const useJourneyLogs = (activityId: string | undefined) => {
  const [journeyLogs, setJourneyLogs] = useState<JourneyLog[]>([]);
  const [loading, setLoading] = useState(true);

  const loadJourneyLogs = async () => {
    if (!activityId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const data = await journeyLogService.getByActivityId(activityId);
    setJourneyLogs(data);
    setLoading(false);
  };

  useEffect(() => {
    loadJourneyLogs();
  }, [activityId]);

  return { journeyLogs, loading, reload: loadJourneyLogs };
};

export const useJourneyLog = (id: string | undefined) => {
  const [journeyLog, setJourneyLog] = useState<JourneyLog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    const loadJourneyLog = async () => {
      setLoading(true);
      const data = await journeyLogService.getById(id);
      setJourneyLog(data || null);
      setLoading(false);
    };

    loadJourneyLog();
  }, [id]);

  return { journeyLog, loading };
};

import { useState } from 'react';
import type { JourneyLog } from '../types';
import JourneyLogCard from './JourneyLogCard';
import AddJourneyLogModal from './AddJourneyLogModal';
import JourneyLogDetailModal from './JourneyLogDetailModal';
import { journeyLogService } from '../services/journeyLogService';

interface JourneySectionProps {
    activityId: string;
    journeyLogs: JourneyLog[];
    loading: boolean;
    onReload: () => void;
}

const JourneySection = ({ activityId, journeyLogs, loading, onReload }: JourneySectionProps) => {
    const [showAddModal, setShowAddModal] = useState(false);
    const [selectedLogId, setSelectedLogId] = useState<string | null>(null);

    const handleAddLog = async (data: Omit<JourneyLog, 'id' | 'createdAt' | 'activityId'>) => {
        await journeyLogService.create({ ...data, activityId });
        await onReload();
        setShowAddModal(false);
    };

    const selectedLog = journeyLogs.find(log => log.id === selectedLogId);

    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium text-calm-900">Journey Logs</h2>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="px-4 py-2 bg-calm-900 text-white text-sm rounded-lg hover:bg-calm-800 transition-colors"
                >
                    + Add Log
                </button>
            </div>

            {loading ? (
                <div className="text-center py-8 text-calm-500">Loading...</div>
            ) : journeyLogs.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg border border-calm-200">
                    <p className="text-calm-600">No journey logs yet. Start documenting your experiences!</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {journeyLogs.map((log) => (
                        <JourneyLogCard
                            key={log.id}
                            log={log}
                            onClick={() => setSelectedLogId(log.id)}
                        />
                    ))}
                </div>
            )}

            {showAddModal && (
                <AddJourneyLogModal
                    onClose={() => setShowAddModal(false)}
                    onAdd={handleAddLog}
                />
            )}

            {selectedLog && (
                <JourneyLogDetailModal
                    log={selectedLog}
                    onClose={() => setSelectedLogId(null)}
                />
            )}
        </div>
    );
};

export default JourneySection;

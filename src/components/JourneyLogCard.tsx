import type { JourneyLog } from '../types';

interface JourneyLogCardProps {
    log: JourneyLog;
    onClick: () => void;
}

const JourneyLogCard = ({ log, onClick }: JourneyLogCardProps) => {
    return (
        <button
            onClick={onClick}
            className="w-full bg-white border border-calm-200 rounded-lg p-4 text-left hover:border-calm-400 hover:shadow-sm transition-all active:scale-[0.98]"
        >
            <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="text-base font-medium text-calm-900 flex-1">
                    {log.title}
                </h3>
                <div className="flex items-center gap-1 text-sm text-calm-600 flex-shrink-0">
                    <span>⭐</span>
                    <span>{log.satisfactionLevel}/10</span>
                </div>
            </div>
            <p className="text-sm text-calm-500">
                {new Date(log.createdAt).toLocaleDateString()}
            </p>
            {log.media.length > 0 && (
                <div className="mt-2 flex items-center gap-1 text-xs text-calm-500">
                    <span>📎</span>
                    <span>{log.media.length} {log.media.length === 1 ? 'file' : 'files'}</span>
                </div>
            )}
        </button>
    );
};

export default JourneyLogCard;

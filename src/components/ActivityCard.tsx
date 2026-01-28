import type { Activity } from '../types';

interface ActivityCardProps {
    activity: Activity;
    onClick: () => void;
}

const ActivityCard = ({ activity, onClick }: ActivityCardProps) => {
    return (
        <button
            onClick={onClick}
            className="w-full bg-white border border-calm-200 rounded-lg p-5 text-left hover:border-calm-400 hover:shadow-sm transition-all active:scale-[0.98]"
        >
            <div className="flex items-center gap-3">
                {activity.emoji && (
                    <span className="text-3xl flex-shrink-0">{activity.emoji}</span>
                )}
                <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-medium text-calm-900 truncate">
                        {activity.title}
                    </h3>
                    <p className="text-sm text-calm-500 mt-1">
                        {new Date(activity.createdAt).toLocaleDateString()}
                    </p>
                </div>
                <span className="text-calm-400 text-xl flex-shrink-0">→</span>
            </div>
        </button>
    );
};

export default ActivityCard;

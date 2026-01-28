import { useState } from 'react';
import { useActivity } from '../hooks/useActivities';
import { useJourneyLogs } from '../hooks/useJourneyLogs';
import { useWishlist } from '../hooks/useWishlist';
import JourneySection from '../components/JourneySection';
import WishlistSection from '../components/WishlistSection';

interface ActivityDetailProps {
    activityId: string;
    onBack: () => void;
}

type TabType = 'journey' | 'wishlist';

const ActivityDetail = ({ activityId, onBack }: ActivityDetailProps) => {
    const { activity, loading: activityLoading } = useActivity(activityId);
    const { journeyLogs, loading: journeyLoading, reload: reloadJourney } = useJourneyLogs(activityId);
    const { wishlistItems, loading: wishlistLoading, reload: reloadWishlist } = useWishlist(activityId);
    const [activeTab, setActiveTab] = useState<TabType>('journey');

    if (activityLoading) {
        return (
            <div className="min-h-screen bg-calm-50 flex items-center justify-center">
                <div className="text-calm-500">Loading...</div>
            </div>
        );
    }

    if (!activity) {
        return (
            <div className="min-h-screen bg-calm-50 flex items-center justify-center">
                <div className="text-calm-600">Activity not found</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-calm-50 pb-6">
            <header className="bg-white border-b border-calm-200 sticky top-0 z-10">
                <div className="max-w-2xl mx-auto px-4 py-4">
                    <button
                        onClick={onBack}
                        className="text-calm-600 hover:text-calm-900 mb-3 flex items-center gap-2"
                    >
                        <span>←</span>
                        <span>Back</span>
                    </button>
                    <div className="flex items-center gap-3">
                        {activity.emoji && <span className="text-4xl">{activity.emoji}</span>}
                        <h1 className="text-2xl font-semibold text-calm-900">{activity.title}</h1>
                    </div>
                </div>

                <div className="max-w-2xl mx-auto px-4">
                    <div className="flex gap-1 border-b border-calm-200">
                        <button
                            onClick={() => setActiveTab('journey')}
                            className={`flex-1 py-3 text-center font-medium transition-colors ${activeTab === 'journey'
                                    ? 'text-calm-900 border-b-2 border-calm-900'
                                    : 'text-calm-500 hover:text-calm-700'
                                }`}
                        >
                            Journey
                        </button>
                        <button
                            onClick={() => setActiveTab('wishlist')}
                            className={`flex-1 py-3 text-center font-medium transition-colors ${activeTab === 'wishlist'
                                    ? 'text-calm-900 border-b-2 border-calm-900'
                                    : 'text-calm-500 hover:text-calm-700'
                                }`}
                        >
                            Wishlist
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-2xl mx-auto px-4 py-6">
                {activeTab === 'journey' ? (
                    <JourneySection
                        activityId={activityId}
                        journeyLogs={journeyLogs}
                        loading={journeyLoading}
                        onReload={reloadJourney}
                    />
                ) : (
                    <WishlistSection
                        activityId={activityId}
                        wishlistItems={wishlistItems}
                        loading={wishlistLoading}
                        onReload={reloadWishlist}
                    />
                )}
            </main>
        </div>
    );
};

export default ActivityDetail;

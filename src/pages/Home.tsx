import { useState } from 'react';
import { useActivities } from '../hooks/useActivities';
import { activityService } from '../services/activityService';
import ActivityCard from '../components/ActivityCard';
import AddActivityModal from '../components/AddActivityModal';
import ActivityDetail from './ActivityDetail';

const Home = () => {
    const { activities, loading, reload } = useActivities();
    const [showAddModal, setShowAddModal] = useState(false);
    const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);

    const handleAddActivity = async (title: string, emoji?: string) => {
        await activityService.create({ title, emoji });
        await reload();
        setShowAddModal(false);
    };

    const handleActivityClick = (id: string) => {
        setSelectedActivityId(id);
    };

    if (selectedActivityId) {
        return <ActivityDetail activityId={selectedActivityId} onBack={() => setSelectedActivityId(null)} />;
    }

    return (
        <div className="min-h-screen bg-calm-50 pb-20">
            <header className="bg-white border-b border-calm-200 sticky top-0 z-10">
                <div className="max-w-2xl mx-auto px-4 py-6">
                    <h1 className="text-2xl font-semibold text-calm-900">My Activities</h1>
                </div>
            </header>

            <main className="max-w-2xl mx-auto px-4 py-6">
                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="text-calm-500">Loading...</div>
                    </div>
                ) : activities.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-calm-600 mb-6">No activities yet. Start by adding your first activity.</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {activities.map((activity) => (
                            <ActivityCard
                                key={activity.id}
                                activity={activity}
                                onClick={() => handleActivityClick(activity.id)}
                            />
                        ))}
                    </div>
                )}
            </main>

            <button
                onClick={() => setShowAddModal(true)}
                className="fixed bottom-6 right-6 w-14 h-14 bg-calm-900 text-white rounded-full shadow-lg flex items-center justify-center text-2xl hover:bg-calm-800 transition-colors active:scale-95"
                aria-label="Add activity"
            >
                +
            </button>

            {showAddModal && (
                <AddActivityModal
                    onClose={() => setShowAddModal(false)}
                    onAdd={handleAddActivity}
                />
            )}
        </div>
    );
};

export default Home;

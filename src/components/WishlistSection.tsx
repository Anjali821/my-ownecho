import { useState } from 'react';
import type { WishlistItem } from '../types';
import WishlistItemCard from './WishlistItemCard';
import AddWishlistModal from './AddWishlistModal';
import { wishlistService } from '../services/wishlistService';

interface WishlistSectionProps {
    activityId: string;
    wishlistItems: WishlistItem[];
    loading: boolean;
    onReload: () => void;
}

const WishlistSection = ({ activityId, wishlistItems, loading, onReload }: WishlistSectionProps) => {
    const [showAddModal, setShowAddModal] = useState(false);
    const [editingItem, setEditingItem] = useState<WishlistItem | null>(null);

    const handleAddItem = async (data: { title: string; notes: string }) => {
        await wishlistService.create({ ...data, activityId });
        await onReload();
        setShowAddModal(false);
    };

    const handleEditItem = async (data: { title: string; notes: string }) => {
        if (editingItem) {
            await wishlistService.update(editingItem.id, data);
            await onReload();
            setEditingItem(null);
        }
    };

    const handleDeleteItem = async (id: string) => {
        if (confirm('Are you sure you want to delete this item?')) {
            await wishlistService.delete(id);
            await onReload();
        }
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium text-calm-900">Wishlist</h2>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="px-4 py-2 bg-calm-900 text-white text-sm rounded-lg hover:bg-calm-800 transition-colors"
                >
                    + Add Item
                </button>
            </div>

            {loading ? (
                <div className="text-center py-8 text-calm-500">Loading...</div>
            ) : wishlistItems.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg border border-calm-200">
                    <p className="text-calm-600">No wishlist items yet. Add things you want to try!</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {wishlistItems.map((item) => (
                        <WishlistItemCard
                            key={item.id}
                            item={item}
                            onEdit={() => setEditingItem(item)}
                            onDelete={() => handleDeleteItem(item.id)}
                        />
                    ))}
                </div>
            )}

            {showAddModal && (
                <AddWishlistModal
                    onClose={() => setShowAddModal(false)}
                    onSave={handleAddItem}
                />
            )}

            {editingItem && (
                <AddWishlistModal
                    onClose={() => setEditingItem(null)}
                    onSave={handleEditItem}
                    initialData={editingItem}
                />
            )}
        </div>
    );
};

export default WishlistSection;

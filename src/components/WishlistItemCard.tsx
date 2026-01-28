import type { WishlistItem } from '../types';

interface WishlistItemCardProps {
    item: WishlistItem;
    onEdit: () => void;
    onDelete: () => void;
}

const WishlistItemCard = ({ item, onEdit, onDelete }: WishlistItemCardProps) => {
    return (
        <div className="bg-white border border-calm-200 rounded-lg p-4">
            <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="text-base font-medium text-calm-900 flex-1">
                    {item.title}
                </h3>
                <div className="flex gap-2 flex-shrink-0">
                    <button
                        onClick={onEdit}
                        className="text-calm-600 hover:text-calm-900 text-sm"
                    >
                        Edit
                    </button>
                    <button
                        onClick={onDelete}
                        className="text-red-600 hover:text-red-700 text-sm"
                    >
                        Delete
                    </button>
                </div>
            </div>
            {item.notes && (
                <p className="text-sm text-calm-600 whitespace-pre-wrap">
                    {item.notes}
                </p>
            )}
            <p className="text-xs text-calm-400 mt-2">
                {new Date(item.createdAt).toLocaleDateString()}
            </p>
        </div>
    );
};

export default WishlistItemCard;

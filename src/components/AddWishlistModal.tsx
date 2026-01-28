import { useState, useEffect } from 'react';

interface AddWishlistModalProps {
    onClose: () => void;
    onSave: (data: { title: string; notes: string }) => void;
    initialData?: { title: string; notes: string };
}

const AddWishlistModal = ({ onClose, onSave, initialData }: AddWishlistModalProps) => {
    const [title, setTitle] = useState(initialData?.title || '');
    const [notes, setNotes] = useState(initialData?.notes || '');

    useEffect(() => {
        if (initialData) {
            setTitle(initialData.title);
            setNotes(initialData.notes);
        }
    }, [initialData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (title.trim()) {
            onSave({
                title: title.trim(),
                notes: notes.trim(),
            });
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end sm:items-center justify-center z-50">
            <div className="bg-white w-full sm:max-w-md sm:rounded-lg rounded-t-2xl p-6">
                <h2 className="text-xl font-semibold text-calm-900 mb-4">
                    {initialData ? 'Edit' : 'Add'} Wishlist Item
                </h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="title" className="block text-sm font-medium text-calm-700 mb-2">
                            Title *
                        </label>
                        <input
                            type="text"
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full px-4 py-3 border border-calm-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-calm-500"
                            placeholder="e.g., Visit the Grand Canyon"
                            required
                            autoFocus
                        />
                    </div>

                    <div className="mb-6">
                        <label htmlFor="notes" className="block text-sm font-medium text-calm-700 mb-2">
                            Notes
                        </label>
                        <textarea
                            id="notes"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            className="w-full px-4 py-3 border border-calm-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-calm-500 min-h-[100px]"
                            placeholder="Any additional details or ideas..."
                        />
                    </div>

                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-3 border border-calm-300 text-calm-700 rounded-lg hover:bg-calm-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-3 bg-calm-900 text-white rounded-lg hover:bg-calm-800 transition-colors disabled:opacity-50"
                            disabled={!title.trim()}
                        >
                            {initialData ? 'Save' : 'Add'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddWishlistModal;

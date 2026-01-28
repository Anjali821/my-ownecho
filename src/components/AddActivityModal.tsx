import { useState } from 'react';

interface AddActivityModalProps {
    onClose: () => void;
    onAdd: (title: string, emoji?: string) => void;
}

const AddActivityModal = ({ onClose, onAdd }: AddActivityModalProps) => {
    const [title, setTitle] = useState('');
    const [emoji, setEmoji] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (title.trim()) {
            onAdd(title.trim(), emoji.trim() || undefined);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end sm:items-center justify-center z-50">
            <div className="bg-white w-full sm:max-w-md sm:rounded-lg rounded-t-2xl p-6 animate-slide-up">
                <h2 className="text-xl font-semibold text-calm-900 mb-4">Add Activity</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="emoji" className="block text-sm font-medium text-calm-700 mb-2">
                            Emoji (optional)
                        </label>
                        <input
                            type="text"
                            id="emoji"
                            value={emoji}
                            onChange={(e) => setEmoji(e.target.value)}
                            className="w-full px-4 py-3 border border-calm-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-calm-500 text-2xl text-center"
                            placeholder="😊"
                            maxLength={2}
                        />
                    </div>
                    <div className="mb-6">
                        <label htmlFor="title" className="block text-sm font-medium text-calm-700 mb-2">
                            Title *
                        </label>
                        <input
                            type="text"
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full px-4 py-3 border border-calm-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-calm-500"
                            placeholder="e.g., Reading, Hiking, Cooking"
                            required
                            autoFocus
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
                            Add
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddActivityModal;

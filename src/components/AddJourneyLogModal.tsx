import { useState } from 'react';
import type { MediaItem } from '../types';

interface AddJourneyLogModalProps {
    onClose: () => void;
    onAdd: (data: { title: string; reflection: string; satisfactionLevel: number; media: MediaItem[] }) => void;
}

const AddJourneyLogModal = ({ onClose, onAdd }: AddJourneyLogModalProps) => {
    const [title, setTitle] = useState('');
    const [reflection, setReflection] = useState('');
    const [satisfactionLevel, setSatisfactionLevel] = useState(5);
    const [media, setMedia] = useState<MediaItem[]>([]);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) return;

        const newMedia: MediaItem[] = [];
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const reader = new FileReader();

            await new Promise<void>((resolve) => {
                reader.onload = (event) => {
                    const data = event.target?.result as string;
                    const type = file.type.startsWith('video/') ? 'video' : 'image';
                    newMedia.push({ type, data });
                    resolve();
                };
                reader.readAsDataURL(file);
            });
        }

        setMedia([...media, ...newMedia]);
    };

    const removeMedia = (index: number) => {
        setMedia(media.filter((_, i) => i !== index));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (title.trim()) {
            onAdd({
                title: title.trim(),
                reflection: reflection.trim(),
                satisfactionLevel,
                media,
            });
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end sm:items-center justify-center z-50 overflow-y-auto">
            <div className="bg-white w-full sm:max-w-md sm:rounded-lg rounded-t-2xl p-6 max-h-[90vh] overflow-y-auto">
                <h2 className="text-xl font-semibold text-calm-900 mb-4">Add Journey Log</h2>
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
                            placeholder="e.g., Morning hike at sunrise"
                            required
                            autoFocus
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="reflection" className="block text-sm font-medium text-calm-700 mb-2">
                            Reflection
                        </label>
                        <textarea
                            id="reflection"
                            value={reflection}
                            onChange={(e) => setReflection(e.target.value)}
                            className="w-full px-4 py-3 border border-calm-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-calm-500 min-h-[120px]"
                            placeholder="How did it go? What did you learn?"
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="satisfaction" className="block text-sm font-medium text-calm-700 mb-2">
                            Satisfaction Level: {satisfactionLevel}/10
                        </label>
                        <input
                            type="range"
                            id="satisfaction"
                            min="1"
                            max="10"
                            value={satisfactionLevel}
                            onChange={(e) => setSatisfactionLevel(Number(e.target.value))}
                            className="w-full h-2 bg-calm-200 rounded-lg appearance-none cursor-pointer accent-calm-900"
                        />
                        <div className="flex justify-between text-xs text-calm-500 mt-1">
                            <span>1</span>
                            <span>10</span>
                        </div>
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-calm-700 mb-2">
                            Media (optional)
                        </label>
                        <input
                            type="file"
                            accept="image/*,video/*"
                            multiple
                            onChange={handleFileChange}
                            className="w-full px-4 py-3 border border-calm-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-calm-500 text-sm"
                        />
                        {media.length > 0 && (
                            <div className="mt-3 grid grid-cols-3 gap-2">
                                {media.map((item, index) => (
                                    <div key={index} className="relative">
                                        {item.type === 'image' ? (
                                            <img src={item.data} alt="" className="w-full h-20 object-cover rounded" />
                                        ) : (
                                            <video src={item.data} className="w-full h-20 object-cover rounded" />
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => removeMedia(index)}
                                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs"
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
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

export default AddJourneyLogModal;

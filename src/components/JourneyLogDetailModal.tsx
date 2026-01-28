import type { JourneyLog } from '../types';

interface JourneyLogDetailModalProps {
    log: JourneyLog;
    onClose: () => void;
}

const JourneyLogDetailModal = ({ log, onClose }: JourneyLogDetailModalProps) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end sm:items-center justify-center z-50 overflow-y-auto">
            <div className="bg-white w-full sm:max-w-2xl sm:rounded-lg rounded-t-2xl p-6 max-h-[90vh] overflow-y-auto">
                <div className="flex items-start justify-between mb-4">
                    <h2 className="text-xl font-semibold text-calm-900 flex-1">{log.title}</h2>
                    <button
                        onClick={onClose}
                        className="text-calm-500 hover:text-calm-900 text-2xl leading-none ml-4"
                    >
                        ×
                    </button>
                </div>

                <div className="mb-4 flex items-center gap-4 text-sm text-calm-600">
                    <div className="flex items-center gap-1">
                        <span>⭐</span>
                        <span className="font-medium">{log.satisfactionLevel}/10</span>
                    </div>
                    <div>{new Date(log.createdAt).toLocaleDateString()}</div>
                </div>

                {log.reflection && (
                    <div className="mb-6">
                        <h3 className="text-sm font-medium text-calm-700 mb-2">Reflection</h3>
                        <p className="text-calm-900 whitespace-pre-wrap leading-relaxed">
                            {log.reflection}
                        </p>
                    </div>
                )}

                {log.media.length > 0 && (
                    <div>
                        <h3 className="text-sm font-medium text-calm-700 mb-3">Media</h3>
                        <div className="grid grid-cols-1 gap-3">
                            {log.media.map((item, index) => (
                                <div key={index} className="rounded-lg overflow-hidden bg-calm-100">
                                    {item.type === 'image' ? (
                                        <img
                                            src={item.data}
                                            alt={`Media ${index + 1}`}
                                            className="w-full h-auto"
                                        />
                                    ) : (
                                        <video
                                            src={item.data}
                                            controls
                                            className="w-full h-auto"
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default JourneyLogDetailModal;

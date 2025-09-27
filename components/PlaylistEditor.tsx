import React, { useState } from 'react';

interface PlaylistEditorProps {
    content: string;
    setContent: (content: string) => void;
    onClose: () => void;
}

export const PlaylistEditor: React.FC<PlaylistEditorProps> = ({ content, setContent, onClose }) => {
    const [localContent, setLocalContent] = useState(content);

    const handleSave = () => {
        setContent(localContent);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl h-full max-h-[90vh] flex flex-col">
                <div className="flex justify-between items-center p-4 border-b border-gray-700">
                    <h2 className="text-lg font-semibold text-white">M3U Playlist Editor</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <div className="flex-1 p-4 overflow-hidden">
                    <textarea
                        value={localContent}
                        onChange={(e) => setLocalContent(e.target.value)}
                        className="w-full h-full bg-gray-900 text-gray-300 border border-gray-600 rounded-md p-3 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-sm"
                        placeholder="Paste your M3U playlist content here..."
                    />
                </div>
                <div className="flex justify-end p-4 border-t border-gray-700">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-600 text-white rounded-md mr-2 hover:bg-gray-500 transition-colors">
                        Cancel
                    </button>
                    <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-500 transition-colors">
                        Save & Reload
                    </button>
                </div>
            </div>
        </div>
    );
};

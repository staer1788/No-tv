import React from 'react';

interface HeaderProps {
    onToggleSidebar: () => void;
    onToggleEditor: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleSidebar, onToggleEditor }) => {
    return (
        <header className="bg-gray-800 shadow-md p-3 flex justify-between items-center z-20 flex-shrink-0">
            <div className="flex items-center space-x-4">
                <button onClick={onToggleSidebar} className="p-2 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500" aria-label="Toggle channel list">
                    <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
                <h1 className="text-xl font-bold text-white">Zen IPTV Player</h1>
            </div>
            <div className="flex items-center space-x-4">
                 <button onClick={onToggleEditor} className="p-2 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500" aria-label="Open playlist editor">
                    <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" />
                    </svg>
                </button>
            </div>
        </header>
    );
};

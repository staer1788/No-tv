import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-800 text-center text-xs p-2 text-gray-500 border-t border-gray-700 flex-shrink-0">
            <p>&copy; {new Date().getFullYear()} Zen IPTV Player. All Rights Reserved.</p>
        </footer>
    );
};

import React, { useState } from 'react';
import { Channel } from '../types';

interface ChannelListProps {
    isOpen: boolean;
    groupedChannels: Record<string, Channel[]>;
    selectedChannel: Channel | null;
    onSelectChannel: (channel: Channel) => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
}

interface AccordionItemProps {
    groupName: string;
    channels: Channel[];
    selectedChannel: Channel | null;
    onSelectChannel: (channel: Channel) => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ groupName, channels, selectedChannel, onSelectChannel }) => {
    const [isExpanded, setIsExpanded] = useState(true);

    return (
        <div className="border-b border-gray-700">
            <button
                className="w-full flex justify-between items-center p-3 text-left font-semibold text-gray-300 hover:bg-gray-700 transition-colors"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <span>{groupName} ({channels.length})</span>
                <svg
                    className={`w-5 h-5 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            {isExpanded && (
                <div className="bg-gray-800">
                    {channels.map((channel, index) => (
                        <button
                            key={`${channel.url}-${index}`}
                            onClick={() => onSelectChannel(channel)}
                            className={`w-full text-left p-3 flex items-center space-x-3 transition-colors ${
                                selectedChannel?.url === channel.url
                                    ? 'bg-indigo-600 text-white'
                                    : 'hover:bg-gray-600/50'
                            }`}
                        >
                            <img
                                src={channel.logo}
                                alt={`${channel.name} logo`}
                                className="w-10 h-10 object-contain flex-shrink-0 bg-gray-700 rounded-md p-1"
                                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                            />
                            <span className="flex-1 truncate text-sm">{channel.name}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export const ChannelList: React.FC<ChannelListProps> = ({ isOpen, groupedChannels, selectedChannel, onSelectChannel, searchQuery, setSearchQuery }) => {
    return (
        <aside className={`flex-shrink-0 bg-gray-800 shadow-lg overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'w-full md:w-80' : 'w-0'}`}>
            <div className="flex flex-col h-full">
                <div className="p-4 border-b border-gray-700">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search channels..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-gray-700 text-white placeholder-gray-400 border border-gray-600 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        </div>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {Object.keys(groupedChannels).length > 0 ? (
                        Object.keys(groupedChannels).sort().map(groupName => (
                            <AccordionItem
                                key={groupName}
                                groupName={groupName}
                                channels={groupedChannels[groupName]}
                                selectedChannel={selectedChannel}
                                onSelectChannel={onSelectChannel}
                            />
                        ))
                    ) : (
                        <div className="p-4 text-center text-gray-500">
                            <p>No channels found.</p>
                        </div>
                    )}
                </div>
            </div>
        </aside>
    );
};

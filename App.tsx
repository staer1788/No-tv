
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Channel } from './types';
import { parseM3U } from './services/m3uParser';
import { INITIAL_M3U_DATA } from './constants';
import { ChannelList } from './components/ChannelList';
import { VideoPlayer } from './components/VideoPlayer';
import { PlaylistEditor } from './components/PlaylistEditor';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

const App: React.FC = () => {
    const [m3uContent, setM3uContent] = useState<string>(INITIAL_M3U_DATA);
    const [channels, setChannels] = useState<Channel[]>([]);
    const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isEditorOpen, setIsEditorOpen] = useState(false);

    useEffect(() => {
        try {
            const parsedChannels = parseM3U(m3uContent);
            setChannels(parsedChannels);
            if (parsedChannels.length > 0 && !selectedChannel) {
                setSelectedChannel(parsedChannels[0]);
            }
        } catch (error) {
            console.error("Failed to parse M3U content:", error);
            setChannels([]);
        }
    }, [m3uContent]);

    const handleSelectChannel = useCallback((channel: Channel) => {
        setSelectedChannel(channel);
        if (window.innerWidth < 768) { // On mobile, close sidebar on selection
            setIsSidebarOpen(false);
        }
    }, []);

    const filteredChannels = useMemo(() => {
        if (!searchQuery) return channels;
        return channels.filter(channel =>
            channel.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [channels, searchQuery]);

    const groupedChannels = useMemo(() => {
        return filteredChannels.reduce((acc, channel) => {
            const group = channel.group || 'Uncategorized';
            if (!acc[group]) {
                acc[group] = [];
            }
            acc[group].push(channel);
            return acc;
        }, {} as Record<string, Channel[]>);
    }, [filteredChannels]);

    return (
        <div className="flex flex-col h-screen bg-gray-900 text-gray-200 font-sans">
            <Header 
                onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
                onToggleEditor={() => setIsEditorOpen(!isEditorOpen)}
            />
            <div className="flex flex-1 overflow-hidden">
                <ChannelList
                    isOpen={isSidebarOpen}
                    groupedChannels={groupedChannels}
                    selectedChannel={selectedChannel}
                    onSelectChannel={handleSelectChannel}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                />
                <main className="flex-1 flex flex-col transition-all duration-300">
                    <VideoPlayer channel={selectedChannel} />
                </main>
            </div>
            <Footer />
            {isEditorOpen && (
                <PlaylistEditor
                    content={m3uContent}
                    setContent={setM3uContent}
                    onClose={() => setIsEditorOpen(false)}
                />
            )}
        </div>
    );
};

export default App;


import { Channel } from '../types';

export const parseM3U = (m3uContent: string): Channel[] => {
    const channels: Channel[] = [];
    const lines = m3uContent.split('\n');
    let currentChannel: Partial<Channel> = {};

    for (const line of lines) {
        const trimmedLine = line.trim();
        if (trimmedLine.startsWith('#EXTINF:')) {
            currentChannel = {}; // Reset for new channel
            const infoMatch = trimmedLine.match(/#EXTINF:-1(.*),(.*)/);
            if (infoMatch) {
                const attributes = infoMatch[1];
                currentChannel.name = infoMatch[2] ? infoMatch[2].trim() : 'Unnamed Channel';
                
                const logoMatch = attributes.match(/tvg-logo="([^"]*)"/);
                currentChannel.logo = logoMatch ? logoMatch[1] : '';

                const groupMatch = attributes.match(/group-title="([^"]*)"/);
                currentChannel.group = groupMatch ? groupMatch[1] : 'Uncategorized';
            }
        } else if (trimmedLine.length > 0 && !trimmedLine.startsWith('#')) {
            if (currentChannel.name) {
                currentChannel.url = trimmedLine;
                channels.push(currentChannel as Channel);
                currentChannel = {}; // Clear after pushing
            }
        }
    }
    return channels;
};

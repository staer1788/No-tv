
import React, { useRef, useEffect, useState } from 'react';
import type Hls from 'hls.js';
import { Channel } from '../types';

declare global {
    interface Window {
        Hls: typeof Hls;
    }
}

interface VideoPlayerProps {
    channel: Channel | null;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ channel }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const hlsRef = useRef<Hls | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (hlsRef.current) {
            hlsRef.current.destroy();
            hlsRef.current = null;
        }

        if (videoRef.current && channel && channel.url) {
            setError(null);
            const video = videoRef.current;
            const url = channel.url;

            if (url.endsWith('.m3u8')) {
                if (window.Hls.isSupported()) {
                    const hls = new window.Hls();
                    hlsRef.current = hls;
                    hls.loadSource(url);
                    hls.attachMedia(video);
                    hls.on(window.Hls.Events.MANIFEST_PARSED, () => {
                        video.play().catch(() => console.log("User interaction needed to play."));
                    });
                    hls.on(window.Hls.Events.ERROR, (event, data) => {
                        if (data.fatal) {
                             if (data.type === window.Hls.ErrorTypes.NETWORK_ERROR) {
                                console.error('A network error occurred:', data);
                                setError('Stream failed to load. This might be due to a CORS issue or the stream being offline. A browser extension to handle CORS might be required.');
                            } else {
                                console.error('An HLS error occurred:', data);
                                setError('An error occurred while trying to play the stream.');
                            }
                        }
                    });
                } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
                    video.src = url;
                    video.addEventListener('loadedmetadata', () => {
                        video.play().catch(() => console.log("User interaction needed to play."));
                    });
                }
            } else {
                video.src = url;
                 video.addEventListener('loadedmetadata', () => {
                        video.play().catch(() => console.log("User interaction needed to play."));
                    });
            }
        }

        return () => {
            if (hlsRef.current) {
                hlsRef.current.destroy();
                hlsRef.current = null;
            }
        };
    }, [channel]);

    return (
        <div className="flex flex-col flex-1 bg-black p-4">
            {channel ? (
                <div className="w-full h-full flex flex-col">
                     <div className="mb-3">
                        <h2 className="text-xl font-bold truncate">{channel.name}</h2>
                        <p className="text-sm text-gray-400">{channel.group}</p>
                    </div>
                    <div className="relative w-full flex-1 bg-black rounded-lg overflow-hidden shadow-2xl">
                        {error && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-80 z-10 p-8">
                                <div className="text-red-500 mb-4">
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-2">Playback Error</h3>
                                <p className="text-gray-300 text-center max-w-md">{error}</p>
                            </div>
                        )}
                        <video ref={videoRef} className="w-full h-full object-contain" controls autoPlay />
                    </div>
                </div>
            ) : (
                <div className="flex items-center justify-center w-full h-full bg-gray-800 rounded-lg">
                    <div className="text-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h3 className="mt-2 text-lg font-medium text-gray-300">Select a channel to start watching</h3>
                        <p className="mt-1 text-sm text-gray-500">Use the sidebar to browse available channels.</p>
                    </div>
                </div>
            )}
        </div>
    );
};

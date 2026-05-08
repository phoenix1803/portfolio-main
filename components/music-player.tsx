"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward, Music2, Volume2, Radio } from "lucide-react";

const PLAYLIST = [
    {
        title: "Let's Get Lost (Rework)",
        artist: "Devon Baldwin",
        url: "/audio/lets-get-lost.mp3"
    }
];

export function MusicPlayer() {
    const [isOpen, setIsOpen] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [trackIdx, setTrackIdx] = useState(0);
    const [volume, setVolume] = useState(0.5);
    const [played, setPlayed] = useState(0);
    const [duration, setDuration] = useState(0);
    const [seeking, setSeeking] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;
        audio.volume = volume;
    }, [volume]);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;
        audio.currentTime = 0;
        setPlayed(0);
        setDuration(0);
        setSeeking(false);
    }, [trackIdx]);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const playAudio = async () => {
            try {
                await audio.play();
            } catch {
                setIsPlaying(false);
            }
        };

        if (isPlaying) {
            void playAudio();
        } else {
            audio.pause();
        }
    }, [isPlaying]);

    const togglePlay = (e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        setIsPlaying(!isPlaying);
    };

    const nextTrack = (e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        setTrackIdx((prev) => (prev + 1) % PLAYLIST.length);
        setIsPlaying(true);
    };

    const prevTrack = (e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        setTrackIdx((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
        setIsPlaying(true);
    };

    const formatTime = (seconds: number) => {
        if (isNaN(seconds)) return "0:00";
        const mm = Math.floor(seconds / 60);
        const ss = Math.floor(seconds % 60).toString().padStart(2, "0");
        return `${mm}:${ss}`;
    };

    const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const nextFraction = parseFloat(e.target.value);
        const audio = audioRef.current;
        setPlayed(nextFraction);
        if (audio && duration > 0) {
            audio.currentTime = nextFraction * duration;
        }
    };

    const handleTimeUpdate = () => {
        const audio = audioRef.current;
        if (!audio || seeking) return;
        setPlayed(audio.duration > 0 ? audio.currentTime / audio.duration : 0);
    };

    const handleLoadedMetadata = () => {
        const audio = audioRef.current;
        if (!audio) return;
        setDuration(audio.duration || 0);
    };

    const handleEnded = () => {
        setIsPlaying(false);
        setPlayed(0);
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-[100] w-16 h-16 bg-stone-100 border-[3px] border-stone-900 rounded-full flex items-center justify-center shadow-[4px_4px_0_#1a1a1a] hover:shadow-[6px_6px_0_#ff4d00] hover:-translate-y-1 transition-all group"
            >
                <Music2 className="w-8 h-8 text-stone-900 group-hover:scale-110 transition-transform" />
            </button>

            <audio
                ref={audioRef}
                src={PLAYLIST[trackIdx].url}
                preload="auto"
                onLoadedMetadata={handleLoadedMetadata}
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleEnded}
                style={{ position: "absolute", width: 0, height: 0, overflow: "hidden", pointerEvents: "none" }}
            />

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 40, scale: 0.9 }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        drag
                        dragConstraints={{ left: -1000, right: 1000, top: -1000, bottom: 1000 }}
                        className="fixed bottom-24 right-6 z-[90] w-64 bg-stone-100 border-[3px] border-stone-900 shadow-[8px_8px_0_#1a1a1a] p-5 cursor-grab active:cursor-grabbing"
                    >
                        <div className="flex justify-between items-center mb-4 border-b-2 border-stone-900/10 pb-3">
                            <div className="flex items-center gap-1.5">
                                <Radio className="w-3 h-3 text-accent animate-pulse" />
                                <span className="text-[8px] font-black uppercase tracking-widest text-stone-900">Radio</span>
                            </div>
                            <div className="flex gap-[1px] items-end h-3 transition-opacity">
                                {[1, 2, 3, 4].map((i) => (
                                    <motion.div
                                        key={i}
                                        animate={{ height: isPlaying ? [3, 12, 3] : 3 }}
                                        transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                                        className="w-0.5 bg-accent"
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="mb-6 text-center">
                            <h4 className="text-xl font-display font-black uppercase tracking-tighter text-stone-900 leading-none mb-1">
                                {PLAYLIST[trackIdx].title}
                            </h4>
                            <p className="text-[8px] font-mono font-bold text-stone-400 uppercase tracking-widest">
                                320kbps Signal
                            </p>
                        </div>

                        <div className="mb-6">
                            <div className="flex justify-between text-[8px] font-mono font-bold text-stone-900 mb-1.5">
                                <span>{formatTime(played * duration)}</span>
                                <span>{formatTime(duration)}</span>
                            </div>
                            <div className="relative h-3 flex items-center">
                                <input
                                    type="range"
                                    min={0}
                                    max={0.999999}
                                    step="any"
                                    value={played}
                                    onMouseDown={() => setSeeking(true)}
                                    onChange={handleSeekChange}
                                    onMouseUp={() => setSeeking(false)}
                                    className="absolute w-full h-1.5 bg-stone-200 border-[2px] border-stone-900 appearance-none outline-none cursor-pointer z-10"
                                />
                                <div
                                    className="absolute h-1.5 bg-accent border-y-[2px] border-stone-900 pointer-events-none"
                                    style={{ width: `${played * 100}%` }}
                                />
                            </div>
                            {/* Artist Name Placement */}
                            <div className="flex justify-end mt-2">
                                <span className="text-[8px] font-mono font-black uppercase tracking-[0.2em] text-accent/80 italic">
                                    {PLAYLIST[trackIdx].artist}
                                </span>
                            </div>
                        </div>

                        <div className="flex justify-center items-center gap-6 mb-6">
                            <button onClick={prevTrack} className="text-stone-900 hover:text-accent transition-colors">
                                <SkipBack className="w-6 h-6 fill-current" />
                            </button>
                            <button
                                onClick={togglePlay}
                                className="w-18 h-18 bg-stone-900 text-stone-100 border-[4px] border-stone-900 rounded-full flex items-center justify-center hover:bg-accent hover:scale-105 transition-all shadow-[6px_6px_0_#1a1a1a] active:translate-y-1 active:shadow-none"
                            >
                                {isPlaying ? <Pause className="w-10 h-10 fill-current" /> : <Play className="w-10 h-10 fill-current ml-1" />}
                            </button>
                            <button onClick={nextTrack} className="text-stone-900 hover:text-accent transition-colors">
                                <SkipForward className="w-6 h-6 fill-current" />
                            </button>
                        </div>

                        <div className="flex items-center gap-3 border-t-[2px] border-stone-900/10 pt-4">
                            <Volume2 className="w-4 h-4 text-stone-900" />
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.01"
                                value={volume}
                                onChange={(e) => setVolume(Number(e.target.value))}
                                className="w-full h-1 bg-stone-200 border border-stone-900 appearance-none outline-none cursor-pointer"
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

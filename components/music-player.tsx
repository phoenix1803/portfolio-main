"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward, Music2, Volume2 } from "lucide-react";

const PLAYLIST = [
    "Verge of Dying (Melancholic Valentine)",
    "The Stolen Sandwich Rap",
    "LEGO Bricks & Tetris Beats",
    "Journey Label - Quiet Luxury Mix"
];

export function MusicPlayer() {
    const [isOpen, setIsOpen] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [trackIdx, setTrackIdx] = useState(0);
    const [volume, setVolume] = useState(50);

    const togglePlay = () => setIsPlaying(!isPlaying);
    const nextTrack = () => {
        setTrackIdx((prev) => (prev + 1) % PLAYLIST.length);
        setIsPlaying(true);
    };
    const prevTrack = () => {
        setTrackIdx((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
        setIsPlaying(true);
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-[100] w-14 h-14 bg-background border-2 border-foreground rounded-full flex items-center justify-center shadow-[4px_4px_0_var(--text-primary)] hover:shadow-[6px_6px_0_var(--accent-brand)] hover:-translate-y-1 transition-all group"
            >
                <Music2 className="w-6 h-6 text-foreground group-hover:animate-bounce" />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 40, scale: 0.9 }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        drag
                        dragConstraints={{ left: -1000, right: 0, top: -1000, bottom: 0 }}
                        className="fixed bottom-24 right-6 z-[90] w-72 bg-background border-2 border-foreground shadow-[8px_8px_0_var(--text-primary)] p-5 cursor-grab active:cursor-grabbing"
                    >
                        <div className="flex justify-between items-center mb-4 border-b-2 border-foreground/10 pb-2">
                            <span className="text-xs font-mono font-bold uppercase tracking-widest text-muted">Now Playing</span>
                            <div className={`flex gap-[2px] items-end h-3 transition-opacity ${isPlaying ? 'opacity-100' : 'opacity-30'}`}>
                                <div className="w-1 bg-accent h-full animate-wave origin-bottom" style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}></div>
                                <div className="w-1 bg-accent h-2/3 animate-wave origin-bottom" style={{ animationDelay: "0.2s", animationPlayState: isPlaying ? 'running' : 'paused' }}></div>
                                <div className="w-1 bg-accent h-full animate-wave origin-bottom" style={{ animationDelay: "0.4s", animationPlayState: isPlaying ? 'running' : 'paused' }}></div>
                            </div>
                        </div>

                        <div className="mb-6 text-center">
                            <AnimatePresence mode="wait">
                                <motion.h4
                                    key={trackIdx}
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -5 }}
                                    className="text-playful text-2xl tracking-wide text-foreground line-clamp-2 leading-tight"
                                >
                                    {PLAYLIST[trackIdx]}
                                </motion.h4>
                            </AnimatePresence>
                        </div>

                        <div className="flex justify-center items-center gap-6 mb-4">
                            <button onClick={prevTrack} className="text-foreground hover:text-accent hover:-translate-x-1 transition-transform">
                                <SkipBack className="w-6 h-6 fill-current" />
                            </button>
                            <button
                                onClick={togglePlay}
                                className="w-14 h-14 bg-foreground text-background rounded-full flex items-center justify-center hover:bg-accent hover:scale-105 transition-all shadow-[4px_4px_0_var(--accent-brand)]"
                            >
                                {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
                            </button>
                            <button onClick={nextTrack} className="text-foreground hover:text-accent hover:translate-x-1 transition-transform">
                                <SkipForward className="w-6 h-6 fill-current" />
                            </button>
                        </div>

                        <div className="flex items-center gap-3 mt-2 border-t border-foreground/10 pt-4">
                            <Volume2 className="w-3 h-3 grayscale text-muted" />
                            <input
                                type="range"
                                min="0"
                                max="100"
                                value={volume}
                                onChange={(e) => setVolume(Number(e.target.value))}
                                className="w-full h-1 bg-foreground/20 rounded-full appearance-none outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-foreground cursor-pointer"
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

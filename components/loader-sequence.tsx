"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ImagePlayer } from "@/components/ui/image-player";
import { galleryImages } from "@/data/site";
import Image from "next/image";

const SEQUENCE = [
    "Hi, I'm Prakhar.",
    "First and foremost, I am an artist.",
    "And I try to take this skill into all the work I do."
];

export function LoaderSequence({ onComplete }: { onComplete: () => void }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const runSequence = async () => {
            for (let i = 0; i < SEQUENCE.length; i++) {
                if (!isMounted) return;
                setCurrentIndex(i);
                
                // Wait for the text to be visible (2.2s for a more cinematic feel with images)
                await new Promise(resolve => setTimeout(resolve, 2200));
                
                // If it's not the last item, wait for the fade out/in gap (0.8s)
                if (i < SEQUENCE.length - 1) {
                    setCurrentIndex(-1); // trigger exit animation
                    await new Promise(resolve => setTimeout(resolve, 800));
                }
            }
            
            if (isMounted) {
                setIsVisible(false);
                setTimeout(() => {
                    if (isMounted) onComplete();
                }, 1200); // Wait for the main loader background fade out
            }
        };

        runSequence();

        return () => {
            isMounted = false;
        };
    }, [onComplete]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2, ease: [0.8, 0, 0.2, 1] }}
                    className="fixed inset-0 bg-[#1c1917] text-[#f5f5f4] z-[100] flex items-center justify-center p-6 overflow-hidden"
                >
                    {/* Fast Cinematic Slideshow Background */}
                    <motion.div 
                        initial={{ scale: 1.1, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="absolute inset-0 z-0 overflow-hidden"
                    >
                        <div className="relative w-full h-full opacity-40 grayscale contrast-125 brightness-50">
                            <ImagePlayer
                                images={galleryImages}
                                interval={150} // Very fast for cinematic strobe effect
                                renderImage={(src) => (
                                    <div className="relative w-full h-full">
                                        <Image
                                            src={src}
                                            alt="Art Background"
                                            fill
                                            className="object-cover"
                                            priority
                                        />
                                    </div>
                                )}
                            />
                        </div>
                    </motion.div>

                    {/* Central Cinematic Frame */}
                    <div className="relative z-10 w-full max-w-4xl aspect-[16/9] md:aspect-[21/9] flex items-center justify-center">
                        {/* Frame Border/Shadow (Brutalist style) */}
                        <motion.div 
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                            className="absolute inset-0 border-4 border-[#f5f5f4] shadow-[30px_30px_0_rgba(255,77,0,0.6)] backdrop-blur-[2px]"
                        />

                        {/* Text Overlay */}
                        <AnimatePresence mode="wait">
                            {currentIndex >= 0 && (
                                <motion.div
                                    key={currentIndex}
                                    initial={{ opacity: 0, y: 30, letterSpacing: "-0.05em" }}
                                    animate={{ opacity: 1, y: 0, letterSpacing: "0em" }}
                                    exit={{ opacity: 0, y: -30, letterSpacing: "0.05em" }}
                                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                    className="relative px-8 text-center"
                                >
                                    <h2 className="text-3xl md:text-6xl lg:text-7xl font-display font-black uppercase tracking-tighter text-[#f5f5f4] drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] leading-[0.9]">
                                        {SEQUENCE[currentIndex]}
                                    </h2>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Ambient Noise Layer */}
                    <div className="absolute inset-0 z-20 pointer-events-none opacity-20 mix-blend-overlay">
                        <div className="w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat opacity-50" />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
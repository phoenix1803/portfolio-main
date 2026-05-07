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
                
                await new Promise(resolve => setTimeout(resolve, 2200));
                
                if (i < SEQUENCE.length - 1) {
                    setCurrentIndex(-1);
                    await new Promise(resolve => setTimeout(resolve, 800));
                }
            }
            
            if (isMounted) {
                setIsVisible(false);
                setTimeout(() => {
                    if (isMounted) onComplete();
                }, 1200);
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
                        <div className="relative w-full h-full opacity-30 grayscale contrast-125 brightness-50">
                            <ImagePlayer
                                images={galleryImages}
                                interval={120} // Even faster for a more aggressive strobe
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

                    {/* Cinematic Letterbox Reveal */}
                    <div className="relative z-10 w-full flex flex-col items-center justify-center">
                        {/* Upper Scanner Line */}
                        <motion.div 
                            initial={{ scaleX: 0, opacity: 0 }}
                            animate={{ scaleX: 1, opacity: 1 }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                            className="w-full max-w-2xl h-[1px] bg-accent mb-12 origin-center"
                        />

                        {/* Text Overlay */}
                        <AnimatePresence mode="wait">
                            {currentIndex >= 0 && (
                                <motion.div
                                    key={currentIndex}
                                    initial={{ opacity: 0, letterSpacing: "-0.05em", filter: "blur(10px)" }}
                                    animate={{ opacity: 1, letterSpacing: "0.02em", filter: "blur(0px)" }}
                                    exit={{ opacity: 0, letterSpacing: "0.05em", filter: "blur(10px)" }}
                                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                    className="relative px-8 text-center"
                                >
                                    <h2 className="text-3xl md:text-6xl lg:text-8xl font-display font-black uppercase tracking-tighter text-[#f5f5f4] leading-[0.9]">
                                        {SEQUENCE[currentIndex]}
                                    </h2>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Lower Scanner Line */}
                        <motion.div 
                            initial={{ scaleX: 0, opacity: 0 }}
                            animate={{ scaleX: 1, opacity: 1 }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                            className="w-full max-w-2xl h-[1px] bg-accent mt-12 origin-center"
                        />

                        {/* Minimal Metadata Corner (God-Level touch) */}
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.4 }}
                            transition={{ delay: 1 }}
                            className="absolute -bottom-32 text-[10px] font-mono uppercase tracking-[0.5em] text-stone-500"
                        >
                            Sequence Initializing...
                        </motion.div>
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
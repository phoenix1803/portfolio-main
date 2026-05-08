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
                
                await new Promise(resolve => setTimeout(resolve, 2000));
                
                if (i < SEQUENCE.length - 1) {
                    setCurrentIndex(-1);
                    await new Promise(resolve => setTimeout(resolve, 600));
                }
            }
            
            if (isMounted) {
                setIsVisible(false);
                setTimeout(() => {
                    if (isMounted) onComplete();
                }, 1000);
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
                    transition={{ duration: 1, ease: "easeInOut" }}
                    className="fixed inset-0 bg-stone-100 text-stone-900 z-[100] flex flex-col items-center justify-center overflow-hidden"
                >
                    {/* High-Visibility Image Strobe */}
                    <div className="absolute inset-0 z-0 opacity-40 grayscale contrast-125">
                        <ImagePlayer
                            images={galleryImages}
                            interval={400}
                            renderImage={(src) => (
                                <div className="relative w-full h-full">
                                    <Image
                                        src={src}
                                        alt="Archive Background"
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                </div>
                            )}
                        />
                    </div>

                    {/* Premium Minimalist Container (STAYS IN PLACE) */}
                    <div className="relative z-10 w-full max-w-4xl px-8 md:px-12">
                        {/* Persistent Anchor Line */}
                        <motion.div 
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                            className="w-full h-[3px] bg-stone-900 mb-8 origin-left"
                        />

                        {/* Sequence Text (Refined Size) */}
                        <div className="min-h-[80px] md:min-h-[120px]">
                            <AnimatePresence mode="wait">
                                {currentIndex >= 0 && (
                                    <motion.div
                                        key={currentIndex}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 10 }}
                                        transition={{ duration: 0.5, ease: "easeOut" }}
                                    >
                                        <h2 className="text-xl md:text-3xl lg:text-4xl font-display font-black uppercase tracking-widest text-stone-900 leading-tight">
                                            {SEQUENCE[currentIndex]}
                                        </h2>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Secondary Anchor (Minimal metadata) */}
                        <div className="flex justify-between items-center mt-8 border-t border-stone-900/10 pt-4">
                            <span className="text-[10px] font-mono font-black uppercase tracking-[0.4em] text-stone-400">
                                P.C Archive // Initialization
                            </span>
                            <span className="text-[10px] font-mono font-black uppercase tracking-[0.4em] text-accent">
                                0{currentIndex + 1}
                            </span>
                        </div>
                    </div>

                    {/* Subtle Overlay Vignette */}
                    <div className="absolute inset-0 z-20 pointer-events-none bg-radial-gradient from-transparent to-stone-100/30" />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
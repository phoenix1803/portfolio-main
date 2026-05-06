'use client';

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ImagePlayer } from "@/components/ui/image-player";
import { sketchImages } from "@/data/site";
import { useAppState } from "@/app/providers";
import { cn } from "@/components/utils";

const messages = [
    "Hi, I'm Prakhar.",
    "First and foremost, I'm an artist.",
    "That outlook shapes every interface I build and every model I ship.",
];

export function LoaderSequence() {
    const { introComplete, setIntroComplete } = useAppState();
    const [index, setIndex] = React.useState(0);
    const [hidden, setHidden] = React.useState(false);

    React.useEffect(() => {
        if (introComplete) {
            setHidden(true);
            return;
        }

        const timers = [
            window.setTimeout(() => setIndex(1), 2000),
            window.setTimeout(() => setIndex(2), 4500),
            window.setTimeout(() => {
                setHidden(true);
                setIntroComplete(true);
            }, 8500),
        ];

        return () => timers.forEach(window.clearTimeout);
    }, [introComplete, setIntroComplete]);

    return (
        <AnimatePresence>
            {!hidden ? (
                <motion.div
                    initial={{ opacity: 1, scale: 1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
                    transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-background"
                >
                    <div className="noise-overlay z-0" />
                    
                    {/* 80% screen image container */}
                    <div className="relative z-10 w-[90vw] h-[70vh] sm:w-[80vw] sm:h-[80vh] overflow-hidden rounded-[2rem] sm:rounded-[3rem] shadow-glow">
                        <div className="absolute inset-0 bg-black/40 z-10 mix-blend-multiply" /> {/* Darken image for text contrast */}
                        <ImagePlayer
                            images={sketchImages}
                            interval={250}
                            renderImage={(src) => (
                                <motion.img 
                                    key={src}
                                    initial={{ opacity: 0, scale: 1.05 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.8 }}
                                    src={src} 
                                    alt="Loader showcase" 
                                    className="absolute inset-0 h-full w-full object-cover" 
                                />
                            )}
                        />
                        
                        {/* Text floating on top of the image */}
                        <div className="absolute inset-0 z-20 flex items-center justify-center px-6 text-center">
                            <motion.div
                                key={messages[index]}
                                initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
                                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                exit={{ opacity: 0, y: -20, filter: "blur(5px)" }}
                                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                className={cn("max-w-4xl text-balance text-4xl font-semibold tracking-tighter text-white sm:text-6xl md:text-8xl drop-shadow-2xl", "text-display")}
                            >
                                {messages[index]}
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            ) : null}
        </AnimatePresence>
    );
}
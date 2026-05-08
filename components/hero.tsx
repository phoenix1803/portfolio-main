"use client";

import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="relative h-screen h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden bg-stone-100">
            {/* Architectural Frame (Optional, but adds to the "in screen" feel) */}
            <div className="absolute inset-4 md:inset-8 border-[1px] border-stone-200 pointer-events-none" />

            <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-4 md:px-12 flex flex-col items-start">
                <div className="overflow-hidden mb-6">
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="h-[2px] bg-accent w-16 md:w-24 origin-left"
                    />
                </div>

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                    className="text-[clamp(2.5rem,10vw,8rem)] leading-[0.85] font-display font-black uppercase tracking-tighter text-stone-900 mb-8"
                >
                    <div className="flex flex-col">
                        <span>Web Dev</span>
                        <span className="text-transparent" style={{ WebkitTextStroke: "1px #1c1917", fontStyle: "italic" }}>
                            Gen AI Eng.
                        </span>
                        <span className="flex items-center gap-4">
                            Artist <span className="text-accent">✦</span>
                        </span>
                    </div>
                </motion.h1>

                <div className="w-full flex flex-col md:flex-row justify-between items-end gap-8 mt-4">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                        className="max-w-md text-base md:text-xl font-light text-stone-600 leading-tight"
                    >
                        Bridging the gap between deeply technical architectures and intentful design. I build systems that think, and interfaces that feel.
                    </motion.p>
                    
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="flex flex-col items-end gap-1 text-[10px] font-mono font-black uppercase tracking-[0.3em] text-stone-400"
                    >
                        <span>Based in New Delhi</span>
                        <span>Available for Select Projects</span>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator (Refined) */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-[8px] font-mono uppercase tracking-[0.4em] text-stone-500">Scroll</span>
                <div className="w-[1px] h-8 bg-stone-300" />
            </motion.div>
        </section>
    );
}
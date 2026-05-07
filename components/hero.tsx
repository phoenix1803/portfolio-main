"use client";

import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="max-w-screen-2xl mx-auto px-4 md:px-8 min-h-[85vh] flex flex-col justify-center">
            <div className="overflow-hidden mb-8">
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="h-[2px] bg-accent w-24 origin-left"
                />
            </div>

            <motion.h1
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                className="text-[12vw] md:text-[8rem] lg:text-[10rem] leading-[0.8] font-display font-black uppercase tracking-tighter mb-12 text-stone-900"
            >
                Web Dev<br />
                <span className="text-transparent" style={{ WebkitTextStroke: "1px #1c1917", fontStyle: "italic" }}>
                    Gen AI Eng.
                </span><br />
                Artist <span className="text-accent">✦</span>
            </motion.h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
                <motion.p
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                    className="max-w-xl text-xl md:text-3xl font-light text-stone-600 leading-tight"
                >
                    Bridging the gap between deeply technical architectures and intentful, visceral design. I build systems that think, and interfaces that feel.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="flex flex-col items-end gap-2 text-[10px] font-mono font-black uppercase tracking-[0.4em] text-stone-400"
                >
                    <span>Based in New Delhi</span>
                    <span>Available for Select Projects</span>
                </motion.div>
            </div>
        </section>
    );
}
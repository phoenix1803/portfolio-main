"use client";

import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="max-w-screen-2xl mx-auto px-4 md:px-8 min-h-[75vh] flex flex-col justify-center">
            <div className="overflow-hidden mb-4">
                <motion.p
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="text-muted uppercase tracking-widest text-sm font-bold"
                >
                    Welcome to my digital space
                </motion.p>
            </div>

            <motion.h1
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                className="text-[12vw] md:text-[8rem] leading-[0.85] font-display font-black uppercase tracking-tighter mb-8 text-foreground"
            >
                Web Dev<br />
                <span className="text-transparent" style={{ WebkitTextStroke: "1px var(--text-primary)", fontStyle: "italic" }}>
                    Gen AI Eng.
                </span><br />
                Artist <span className="text-accent">✦</span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="max-w-xl text-lg md:text-2xl font-light text-muted"
            >
                Bridging the gap between deeply technical architectures and intentful, visceral design. I build systems that think, and interfaces that feel.
            </motion.p>
        </section>
    );
}
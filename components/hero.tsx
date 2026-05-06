'use client';

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export function Hero() {
    const ref = React.useRef<HTMLDivElement | null>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    
    // Smooth, subtle 3D tilt
    const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { stiffness: 150, damping: 20 });
    const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { stiffness: 150, damping: 20 });

    function handleMove(event: React.PointerEvent<HTMLDivElement>) {
        if (!ref.current) return;
        const bounds = ref.current.getBoundingClientRect();
        const nextX = (event.clientX - bounds.left) / bounds.width - 0.5;
        const nextY = (event.clientY - bounds.top) / bounds.height - 0.5;
        x.set(nextX);
        y.set(nextY);
    }

    return (
        <section className="relative isolate min-h-screen overflow-hidden border-b border-border flex items-center justify-center pt-20 pb-20">
            {/* Deep Purple Glow Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.15)_0%,transparent_60%)] blur-3xl pointer-events-none" />
                <div className="noise-overlay" />
            </div>

            <div className="relative z-10 w-full max-w-7xl px-6 sm:px-8 lg:px-12 flex flex-col items-center text-center">
                
                {/* Minimal Header */}
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="mb-12 flex items-center justify-between rounded-full border border-accent/20 bg-accent/[0.03] px-6 py-3 text-xs uppercase tracking-[0.3em] text-accent backdrop-blur-xl"
                >
                    <span className="font-medium">Prakhar Studio</span>
                    <span className="mx-4 h-1 w-1 rounded-full bg-accent/50" />
                    <span className="font-medium">Web Dev + Gen AI</span>
                </motion.div>

                {/* Massive Godly Typography */}
                <motion.div
                    ref={ref}
                    onPointerMove={handleMove}
                    onPointerLeave={() => { x.set(0); y.set(0); }}
                    style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                    className="relative w-full perspective-1000"
                >
                    <h1 
                        className="text-display text-[clamp(4rem,18vw,14rem)] font-bold leading-[0.85] tracking-[-0.04em] text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40 drop-shadow-sm"
                        style={{ transform: "translateZ(50px)" }}
                    >
                        PRAKHAR
                        <br />
                        CHANDRA
                    </h1>
                </motion.div>

                {/* Subtitle & Intent */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="mt-12 flex flex-col items-center gap-6 max-w-2xl"
                >
                    <p className="text-lg leading-relaxed text-muted sm:text-xl font-body">
                        I build expressive web interfaces, shipping polished products, generative AI prototypes, and interactive experiences that feel intentional.
                    </p>
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent mt-4">
                        Art first. Engineering second.
                    </p>
                </motion.div>

                {/* Floating Draggable Element */}
                <motion.div
                    drag
                    dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
                    dragElastic={0.2}
                    dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
                    whileDrag={{ scale: 1.1, cursor: "grabbing" }}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="absolute bottom-20 right-10 lg:bottom-32 lg:right-24 glass-panel cursor-grab rounded-full px-8 py-4 shadow-glow flex flex-col items-center justify-center border-accent/30 bg-background/40 backdrop-blur-2xl"
                >
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent mb-1">Interactive</span>
                    <span className="text-xs uppercase tracking-[0.2em] text-white/50">Drag Me</span>
                </motion.div>
            </div>
        </section>
    );
}
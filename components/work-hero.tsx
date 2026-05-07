"use client";

import { motion } from "framer-motion";

export function WorkHero() {
    return (
        <section className="max-w-screen-2xl mx-auto px-4 md:px-8 pt-32 pb-40 relative">
            {/* Minimalist Grid Background */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none -z-10" style={{ backgroundImage: 'linear-gradient(to right, #1c1917 1px, transparent 1px), linear-gradient(to bottom, #1c1917 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-16">
                <div className="flex-1">
                    <div className="flex items-center gap-4 mb-12">
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: 40 }}
                            transition={{ duration: 0.8 }}
                            className="h-[1px] bg-accent"
                        />
                        <motion.p
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-stone-400 uppercase tracking-[0.4em] text-[10px] font-black"
                        >
                            Repository / Selected Works
                        </motion.p>
                    </div>
                    
                    <motion.h1
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[15vw] md:text-[10rem] lg:text-[12rem] leading-[0.75] font-display font-black uppercase tracking-tighter text-stone-900"
                    >
                        THE<br />
                        <span className="text-transparent" style={{ WebkitTextStroke: "1px #1c1917" }}>ARCHIVE</span><span className="text-accent">.</span>
                    </motion.h1>
                </div>

                <div className="max-w-md">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                        className="border-l-2 border-stone-200 pl-8"
                    >
                        <p className="text-xl md:text-2xl font-light text-stone-600 leading-tight mb-12">
                            A focused index of technical systems and visual explorations developed between 2023 and 2025.
                        </p>
                        
                        <div className="flex flex-wrap gap-x-8 gap-y-4">
                            <div className="flex flex-col">
                                <span className="text-[9px] font-mono font-black uppercase tracking-widest text-stone-400 mb-1">Status</span>
                                <span className="text-[11px] font-black uppercase tracking-widest text-stone-900">Active Selection</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[9px] font-mono font-black uppercase tracking-widest text-stone-400 mb-1">Scale</span>
                                <span className="text-[11px] font-black uppercase tracking-widest text-stone-900">Institutional</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

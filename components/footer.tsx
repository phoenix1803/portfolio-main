"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const CONNECT_LINKS = [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/prakharchandra/" },
    { label: "GitHub", href: "https://github.com/phoenix1803" },
    { label: "Kaggle", href: "https://www.kaggle.com/prakhar1803" },
    { label: "LeetCode", href: "https://leetcode.com/u/prakhar1803" },
    { label: "Instagram", href: "https://www.instagram.com/prakhar_1803_" },
];

const NAV_LINKS = [
    { label: "Work", href: "/work" },
    { label: "Gallery", href: "/gallery" },
    { label: "Links", href: "/links" },
];

export function Footer() {
    const [mood, setMood] = useState("Architectural");
    const line1 = "Let's";
    const line2 = "Talk.";

    return (
        <footer
            id="footer"
            className="bg-[#1a1a1a] text-[#f7f5f0] pt-40 pb-0 px-4 md:px-8 border-t-[30px] border-accent relative overflow-hidden"
        >
            <div className="max-w-screen-2xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-end mb-32">
                    {/* Two-Line Title */}
                    <div className="lg:col-span-8 overflow-hidden">
                        <motion.h2
                            className="text-[18vw] md:text-[14rem] leading-[0.75] font-display font-black uppercase tracking-tighter hover:text-accent transition-colors duration-500 cursor-pointer text-center md:text-left"
                        >
                            <div className="overflow-hidden">
                                {line1.split("").map((char, i) => (
                                    <motion.span
                                        key={i}
                                        initial={{ y: "100%" }}
                                        whileInView={{ y: 0 }}
                                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.04 }}
                                        viewport={{ once: true }}
                                        className="inline-block"
                                    >
                                        {char}
                                    </motion.span>
                                ))}
                            </div>
                            <div className="overflow-hidden">
                                {line2.split("").map((char, i) => (
                                    <motion.span
                                        key={i}
                                        initial={{ y: "100%" }}
                                        whileInView={{ y: 0 }}
                                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: (line1.length + i) * 0.04 }}
                                        viewport={{ once: true }}
                                        className="inline-block"
                                    >
                                        {char}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.h2>
                    </div>

                    {/* Contact Box */}
                    <div className="lg:col-span-4 w-full">
                        <motion.div 
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                            viewport={{ once: true }}
                            className="bg-[#f7f5f0] p-8 border-4 border-stone-100 shadow-[15px_15px_0_rgba(255,77,0,0.8)] text-stone-900"
                        >
                            <h3 className="text-sm font-black uppercase tracking-widest mb-8 border-b-2 border-stone-900/10 pb-4">
                                Direct Line
                            </h3>
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-stone-500 mb-2">Email</label>
                                    <input 
                                        type="email" 
                                        placeholder="prakharchandra1803@gmail.com" 
                                        className="w-full bg-stone-100 border-2 border-stone-900 p-4 text-sm font-bold focus:bg-white focus:outline-none focus:shadow-[4px_4px_0_#ff4d00] transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-stone-500 mb-2">Message</label>
                                    <textarea 
                                        rows={4}
                                        placeholder="Drop a line about a project, an idea, or just say hi..." 
                                        className="w-full bg-stone-100 border-2 border-stone-900 p-4 text-sm font-bold focus:bg-white focus:outline-none focus:shadow-[4px_4px_0_#ff4d00] transition-all resize-none"
                                    />
                                </div>
                                <button className="w-full bg-stone-900 text-stone-100 py-4 font-black uppercase tracking-[0.2em] text-xs hover:bg-[#ff4d00] transition-colors shadow-[4px_4px_0_rgba(0,0,0,0.2)] active:translate-y-1 active:shadow-none">
                                    Send Message
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-y-16 gap-x-8 border-t border-stone-700 pt-16">
                    <div className="col-span-1">
                        <h4 className="text-sm font-mono text-stone-500 font-bold uppercase mb-8 tracking-widest">Connect</h4>
                        <ul className="space-y-4 text-2xl font-display uppercase font-bold">
                            {CONNECT_LINKS.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        target="_blank"
                                        className="hover:text-accent hover:translate-x-2 transition-all flex items-center gap-2 group"
                                    >
                                        {link.label}
                                        <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="col-span-1">
                        <h4 className="text-sm font-mono text-stone-500 font-bold uppercase mb-8 tracking-widest">Navigation</h4>
                        <ul className="space-y-4 text-lg font-bold uppercase">
                            {NAV_LINKS.map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href} className="hover:text-accent transition-colors">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="col-span-1">
                        <h4 className="text-sm font-mono text-stone-500 font-bold uppercase mb-8 tracking-widest">The Lab</h4>
                        <p className="text-stone-400 font-light max-w-xs mb-6">
                            Exploring the intersection of generative systems and artistic intent. Current research: "The Latent Canvas".
                        </p>
                        <Link href="#" className="text-accent font-bold uppercase tracking-widest text-xs hover:underline">
                            View Research →
                        </Link>
                    </div>

                    <div className="col-span-1 md:text-right">
                        <h4 className="text-sm font-mono text-stone-500 font-bold uppercase mb-8 tracking-widest">Credit</h4>
                        <p className="text-xs font-mono uppercase tracking-widest text-stone-500 leading-relaxed">
                            Designed & Built by<br />
                            <span className="text-[#f7f5f0] font-bold">Prakhar Chandra</span><br />
                            © 2025 ALL RIGHTS RESERVED
                        </p>
                    </div>
                </div>

                {/* Fun & Playful Section: The Mood Switcher */}
                <div className="mt-40 pt-12 border-t border-stone-800 flex flex-col items-center justify-center">
                    <div className="flex flex-wrap justify-center gap-6 md:gap-12">
                        {["Institutional", "Experimental", "Archival", "Visceral"].map((m) => (
                            <motion.button
                                key={m}
                                onClick={() => setMood(m)}
                                whileHover={{ scale: 1.1, rotate: 2 }}
                                whileTap={{ scale: 0.9 }}
                                className={`text-2xl md:text-4xl font-playful tracking-wide transition-all ${
                                    mood === m ? "text-accent underline underline-offset-8" : "text-stone-600 hover:text-stone-300"
                                }`}
                            >
                                {m}
                            </motion.button>
                        ))}
                    </div>
                    <motion.div 
                        key={mood}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-8 text-[10px] font-mono uppercase tracking-[0.5em] text-stone-700"
                    >
                        Current Frequency: {mood.toUpperCase()} MODE ACTIVE
                    </motion.div>
                </div>
            </div>

            {/* Decorative Grid */}
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: "radial-gradient(#f7f5f0 1px, transparent 1px)", backgroundSize: "40px 40px" }}
            />
        </footer>
    );
}
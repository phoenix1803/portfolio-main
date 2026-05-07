"use client";

import React from "react";
import { motion } from "framer-motion";
import { projects } from "@/data/site";

export function ProjectGrid() {
    return (
        <div className="space-y-16">
            {projects.map((p, i) => (
                <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="group border-2 border-stone-900 p-8 md:p-10 bg-white hover:bg-[#1a1a1a] hover:text-[#f7f5f0] transition-colors duration-500 shadow-[8px_8px_0_#1a1a1a] hover:shadow-[12px_12px_0_#ff4d00] -translate-x-1 -translate-y-1 hover:-translate-x-2 hover:-translate-y-2 cursor-pointer"
                >
                    <div className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-4">
                        <h3 className="text-3xl font-display font-black uppercase tracking-tight group-hover:text-accent transition-colors">
                            {p.title}
                        </h3>
                        <span className="text-xs font-mono font-bold uppercase bg-stone-200 text-stone-900 px-3 py-2 group-hover:bg-accent group-hover:text-white transition-colors self-start md:self-auto">
                            {p.category}
                        </span>
                    </div>
                    <p className="font-medium text-lg text-stone-600 group-hover:text-stone-300 transition-colors">
                        {p.summary}
                    </p>
                    <div className="mt-8 flex gap-4 text-xs font-mono font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-accent">View Project ↗</span>
                        <span className="text-stone-500">2025</span>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
"use client";

import React from "react";
import { motion } from "framer-motion";
import { achievements } from "@/data/site";
import { ChartRadar } from "@/components/chart-radar";

export function AchievementsGrid() {
    return (
        <div>
            <ul className="list-none space-y-6 mb-16 text-lg">
                {achievements.map((a, i) => (
                    <motion.li
                        key={a.platform}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: i * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-start gap-4 font-bold text-stone-700"
                    >
                        <span className="text-accent mt-1 animate-pulse">✦</span>
                        <span>
                            {a.platform}: <span className="text-stone-900">{a.value}</span> · {a.metric}
                        </span>
                    </motion.li>
                ))}
            </ul>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="bg-white p-8 border-2 border-stone-900 shadow-[8px_8px_0_#1a1a1a]"
            >
                <h3 className="text-sm font-black uppercase tracking-widest mb-6 text-center">Skill Taxonomy</h3>
                <div className="h-[350px]">
                    <ChartRadar />
                </div>
                <p className="text-xs font-bold text-stone-500 mt-6 text-center tracking-wide uppercase">
                    Visualizing the balance between engineering logic and artistic intuition.
                </p>
            </motion.div>
        </div>
    );
}
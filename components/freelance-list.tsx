"use client";

import React from "react";
import { motion } from "framer-motion";
import { freelanceWork } from "@/data/site";

export function FreelanceList() {
    return (
        <div className="space-y-12">
            {freelanceWork.map((f, i) => (
                <motion.div
                    key={f.client}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 + 0.2 }}
                    viewport={{ once: true }}
                    className="border-b-2 border-stone-900/10 pb-6 group cursor-crosshair"
                >
                    <div className="flex justify-between items-baseline mb-3">
                        <h4 className="text-2xl font-display font-black uppercase group-hover:text-accent transition-all group-hover:translate-x-6 duration-700 ease-[0.16,1,0.3,1]">
                            {f.client}
                        </h4>
                        <span className="text-xs font-mono font-bold text-stone-400">2024-25</span>
                    </div>
                    <p className="text-xs font-black uppercase tracking-widest text-stone-500 mb-3">
                        {f.role}
                    </p>
                    <p className="font-medium text-stone-700 group-hover:text-stone-900 transition-colors">
                        {f.impact}
                    </p>
                </motion.div>
            ))}
        </div>
    );
}
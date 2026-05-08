"use client";

import { motion } from "framer-motion";
import { education } from "@/data/site";

export function EducationSection() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {education.map((edu, idx) => (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
                    viewport={{ once: true }}
                >
                    <div className="mb-6 flex justify-between items-baseline border-b-2 border-stone-900 pb-4">
                        <h3 className="text-2xl md:text-4xl font-display font-black uppercase tracking-tighter">
                            {edu.degree}
                        </h3>
                        <span className="text-sm font-mono font-black text-stone-500">
                            {edu.period}
                        </span>
                    </div>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <h4 className="text-xl font-bold uppercase tracking-widest text-stone-900">
                                {edu.institution}
                            </h4>
                            <span className="px-3 py-1 bg-accent text-stone-100 text-xs font-mono font-black">
                                {edu.metrics}
                            </span>
                        </div>
                        <p className="text-lg md:text-xl font-light text-stone-600 leading-snug">
                            {edu.description}
                        </p>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}

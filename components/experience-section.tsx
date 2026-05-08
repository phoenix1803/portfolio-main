"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/site";

export function ExperienceSection() {
    return (
        <div className="space-y-12">
            {experience.map((exp, idx) => (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                    className="group border-l-4 border-accent pl-8"
                >
                    <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4">
                        <h3 className="text-3xl md:text-5xl font-display font-black uppercase tracking-tighter">
                            {exp.role}
                        </h3>
                        <span className="text-xl font-mono font-black text-stone-500">
                            {exp.period}
                        </span>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h4 className="text-xl font-bold uppercase text-accent tracking-widest">
                            {exp.company}
                        </h4>
                        <p className="max-w-3xl text-xl md:text-2xl font-light text-stone-600 leading-tight">
                            {exp.description}
                        </p>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}

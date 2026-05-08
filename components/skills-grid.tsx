"use client";

import { motion } from "framer-motion";
import { technicalSkills } from "@/data/site";

export function SkillsGrid() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {technicalSkills.map((category, idx) => (
                <motion.div
                    key={category.category}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="group"
                >
                    <div className="relative p-8 bg-white border-4 border-stone-900 shadow-[10px_10px_0_#1a1a1a] transition-all duration-300 h-full">
                        <div className="absolute top-0 right-0 p-4">
                            <span className="text-4xl font-display font-black text-stone-100 opacity-50 group-hover:opacity-100 transition-opacity">
                                0{idx + 1}
                            </span>
                        </div>
                        
                        <h3 className="text-2xl font-display font-black uppercase tracking-tighter mb-8 border-b-4 border-stone-900 pb-4">
                            {category.category}
                        </h3>
                        
                        <div className="flex flex-wrap gap-2">
                            {category.skills.map((skill) => (
                                <span 
                                    key={skill}
                                    className="px-3 py-1 bg-stone-100 border-2 border-stone-900 text-[10px] font-mono font-black uppercase tracking-widest hover:bg-accent hover:text-stone-100 transition-colors cursor-plus"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}

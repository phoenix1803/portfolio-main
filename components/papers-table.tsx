"use client";

import React from "react";
import { motion } from "framer-motion";
import { conferencePapers } from "@/data/site";
import Link from "next/link";

export function PapersTable() {
    return (
        <div className="space-y-8">
            {conferencePapers.map((p, i) => (
                <motion.div
                    key={p.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
                    viewport={{ once: true }}
                >
                    <Link href={p.link} className="block group">
                        <h4 className="text-xl md:text-2xl font-display font-black uppercase group-hover:text-accent transition-colors group-hover:translate-x-2 duration-300">
                            {p.title} <span className="opacity-0 group-hover:opacity-100 transition-opacity text-accent inline-block -translate-x-2 group-hover:translate-x-0">↗</span>
                        </h4>
                        <p className="text-xs font-mono font-bold text-stone-500 mt-2 uppercase tracking-widest">
                            {p.venue} · {p.year}
                        </p>
                    </Link>
                </motion.div>
            ))}
        </div>
    );
}
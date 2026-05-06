'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import { quickLinks } from "@/data/site";

export default function LinksPage() {
    return (
        <main className="px-6 pt-28 pb-24 sm:px-8 lg:px-12">
            <div className="mx-auto flex max-w-md flex-col items-center gap-8">
                <div className="text-center">
                    <p className="text-xs uppercase tracking-[0.35em] text-muted">Quick Links</p>
                    <h1 className="mt-3 text-display text-5xl font-semibold tracking-tight">Connect</h1>
                </div>

                <div className="w-full space-y-3">
                    {quickLinks.map((link) => {
                        return (
                            <motion.div key={link.label} whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                                <Link href={link.href} className="glass-panel flex items-center justify-between gap-4 rounded-[1.5rem] px-5 py-4 text-base text-foreground focus-ring hover:bg-accent hover:text-background transition-colors">
                                    <span className="font-medium tracking-[0.05em]">{link.label}</span>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </main>
    );
}
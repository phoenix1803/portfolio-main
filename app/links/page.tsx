"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { quickLinks } from "@/data/site";

export default function LinksPage() {
    return (
        <main className="pt-40 pb-20 min-h-screen bg-stone-100 text-stone-900">
            <section className="max-w-4xl mx-auto px-4 md:px-8 mb-24 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block border-2 border-stone-900 px-4 py-2 mb-8 bg-stone-900 text-stone-100 text-[10px] font-black uppercase tracking-[0.4em]"
                >
                    Connect with me
                </motion.div>
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                    className="text-6xl md:text-9xl font-display font-black uppercase tracking-tighter mb-12"
                >
                    Quick<br />
                    <span className="text-accent italic">Links.</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                    className="text-lg md:text-xl font-medium text-stone-500 max-w-xl mx-auto"
                >
                    Direct access to my code, research, and social signals.
                </motion.p>
            </section>

            <section className="max-w-screen-xl mx-auto px-4 md:px-8 pb-40">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {quickLinks.map((link, i) => (
                        <motion.div
                            key={link.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
                            viewport={{ once: true }}
                        >
                            <Link 
                                href={link.href}
                                target="_blank"
                                className="block group p-8 bg-white border-2 border-stone-900 hover:bg-stone-900 hover:text-white transition-all duration-500 shadow-[8px_8px_0_#1a1a1a] hover:shadow-[12px_12px_0_#ff4d00] -translate-x-1 -translate-y-1 hover:-translate-x-2 hover:-translate-y-2 h-full"
                            >
                                <div className="flex justify-between items-start mb-12">
                                    <span className="text-xs font-mono font-black text-stone-300 group-hover:text-stone-700 transition-colors">[{String(i + 1).padStart(2, '0')}]</span>
                                    <span className="text-2xl group-hover:rotate-45 transition-transform">↗</span>
                                </div>
                                <h3 className="text-3xl font-display font-black uppercase tracking-tight">{link.label}</h3>
                                <p className="mt-4 text-xs font-mono font-bold uppercase tracking-widest text-stone-400 group-hover:text-stone-500">
                                    {link.href.includes('mailto') ? 'Direct Contact' : 'External Source'}
                                </p>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>

            <Footer />
        </main>
    );
}
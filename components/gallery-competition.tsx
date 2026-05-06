'use client';

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { galleryImages } from "@/data/site";

const competitions = [
    { title: "Hackathon Finalist", award: "Built a working AI product in 48 hours", image: galleryImages[0] },
    { title: "Competitive Programming", award: "Solved the hard stuff, consistently", image: galleryImages[1] },
    { title: "ML Challenge", award: "Explored data-driven model iteration", image: galleryImages[2] },
    { title: "Design Sprint", award: "Shipped a polished prototype under pressure", image: galleryImages[3] },
];

export function GalleryCompetition() {
    const ref = React.useRef<HTMLDivElement | null>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const x = useTransform(scrollYProgress, [0, 1], ["4%", `-${(competitions.length - 1) * 84}%`]);
    const headingX = useTransform(scrollYProgress, [0, 1], ["8%", "-18%"]);

    return (
        <section ref={ref} className="relative h-[360vh] px-6 sm:px-8 lg:px-12">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <motion.p
                    style={{ x: headingX }}
                    className="pointer-events-none absolute top-10 left-0 z-20 whitespace-nowrap text-display text-[clamp(3.5rem,10vw,11rem)] font-extrabold uppercase tracking-[-0.05em] text-white/10"
                >
                    Competitions moving sideways
                </motion.p>
                <motion.div style={{ x }} className="relative z-10 flex gap-6 pr-[14vw] pt-20">
                    {competitions.map((competition) => (
                        <article key={competition.title} className="glass-panel relative h-[72vh] min-w-[84vw] overflow-hidden rounded-[2rem] sm:min-w-[68vw] lg:min-w-[52vw]">
                            <img src={competition.image} alt={competition.title} className="absolute inset-0 h-full w-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                                <p className="text-xs uppercase tracking-[0.35em] text-accent">Competitions</p>
                                <h3 className="mt-3 text-display text-3xl font-semibold sm:text-5xl">{competition.title}</h3>
                                <p className="mt-3 max-w-xl text-sm leading-7 text-white/75 sm:text-base">{competition.award}</p>
                            </div>
                        </article>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
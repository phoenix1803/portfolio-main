"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Footer } from "@/components/footer";
import { ImagePlayer } from "@/components/ui/image-player";
import { galleryImages } from "@/data/site";

const SHOWCASE_DATA = [
    { title: "Neuro-Sync AI", desc: "Real-time data synthesis engine", img: galleryImages[0] },
    { title: "Artisan Framework", desc: "High-performance rendering", img: galleryImages[1] },
    { title: "Quant-Trade", desc: "Sub-millisecond state architecture", img: galleryImages[2] },
    { title: "Project Phoenix", desc: "Gen AI orchestration layer", img: galleryImages[3] },
];

export default function GalleryPage() {
    const sliderRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);
    const [scrollPosition, setScrollPosition] = useState(0);

    useEffect(() => {
        let animationFrameId: number;
        const speed = 1.5;

        const animate = () => {
            if (!isHovered && sliderRef.current) {
                setScrollPosition((prev) => {
                    const newPos = prev + speed;
                    if (newPos > sliderRef.current!.scrollWidth / 2) {
                        return 0;
                    }
                    return newPos;
                });
            }
            animationFrameId = requestAnimationFrame(animate);
        };

        animationFrameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrameId);
    }, [isHovered]);

    return (
        <main id="view-gallery" className="pt-32 pb-20 min-h-screen bg-[#1c1917] text-[#f5f5f4] selection:bg-accent selection:text-white transition-colors duration-500">
            <section className="max-w-screen-2xl mx-auto px-4 md:px-8 mb-24 text-center md:text-left">
                <div className="overflow-hidden">
                    <motion.h1
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="text-6xl md:text-[8rem] leading-[0.85] font-display font-black uppercase tracking-tighter mb-8 text-transparent text-outline"
                        style={{ WebkitTextStroke: "1px #f5f5f4" }}
                    >
                        The Gallery
                    </motion.h1>
                </div>
                <motion.p
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                    className="max-w-2xl text-xl font-light text-stone-400 md:ml-auto"
                >
                    Curated technical executions and aesthetic experiments.
                </motion.p>
            </section>

            <section className="mb-40">
                <div className="max-w-screen-2xl mx-auto px-4 md:px-8 border-b border-stone-700 pb-4 mb-12 flex justify-between items-baseline">
                    <h2 className="text-3xl font-display uppercase font-bold">Showcases</h2>
                </div>

                <div 
                    className="w-full overflow-hidden relative cursor-crosshair" 
                    ref={sliderRef}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    <motion.div
                        className="flex gap-8 px-4 md:px-8 pb-12 w-max"
                        style={{ x: -scrollPosition }}
                    >
                        {[...SHOWCASE_DATA, ...SHOWCASE_DATA].map((item, i) => (
                            <motion.div
                                key={i}
                                className="w-[85vw] md:w-[45vw] lg:w-[35vw] flex-shrink-0 group"
                            >
                                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-900 border-2 border-transparent group-hover:border-accent transition-colors duration-500">
                                    <Image
                                        src={item.img}
                                        alt={item.title}
                                        fill
                                        className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>
                                <div className="mt-6 flex justify-between items-baseline">
                                    <h3 className="text-2xl font-display font-black uppercase tracking-tight">{item.title}</h3>
                                    <span className="text-xs font-mono text-stone-500">[{String((i % SHOWCASE_DATA.length) + 1).padStart(2, "0")}]</span>
                                </div>
                                <p className="text-stone-400 font-light mt-2">{item.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            <section className="max-w-screen-2xl mx-auto px-4 md:px-8 pb-20">
                <div className="border-b border-stone-700 pb-4 mb-12 flex justify-between items-baseline">
                    <h2 className="text-3xl font-display uppercase font-bold">Sketches</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                    <div className="md:col-span-8 relative w-full aspect-[16/9] md:aspect-[4/3] bg-stone-950 overflow-hidden border-2 border-stone-800">
                        <ImagePlayer
                            images={galleryImages}
                            interval={3500}
                            renderImage={(src) => (
                                <Image
                                    src={src}
                                    fill
                                    className="object-cover"
                                    alt="Sketch"
                                    priority
                                />
                            )}
                        />
                    </div>
                    <div className="md:col-span-4">
                        <h3 className="text-4xl md:text-6xl font-display uppercase font-black tracking-tighter mb-6">Visual Research</h3>
                        <p className="text-stone-400 font-light mb-8 text-lg">
                            Motion studies and conceptual loops.
                        </p>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
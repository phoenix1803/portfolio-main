'use client';

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function HorizontalScrollWrapper({ children }: { children: React.ReactNode }) {
    const ref = React.useRef<HTMLDivElement | null>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    
    // We assume 4 sections, each taking 100vw.
    // The wrapper needs to be tall enough to allow scrolling.
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

    return (
        <section ref={ref} className="relative h-[400vh]">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden bg-background">
                <motion.div style={{ x }} className="flex w-[400vw]">
                    {children}
                </motion.div>
            </div>
        </section>
    );
}

export function HorizontalSection({ children }: { children: React.ReactNode }) {
    return (
        <div className="w-screen h-screen flex-shrink-0 flex items-center justify-center p-6 sm:p-8 lg:p-12 overflow-y-auto">
            <div className="w-full max-w-7xl h-full flex flex-col justify-center">
                {children}
            </div>
        </div>
    );
}

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Navigation() {
    const [isHidden, setIsHidden] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > lastScrollY && currentScrollY > 80) {
                setIsHidden(true);
            } else {
                setIsHidden(false);
            }
            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    const isGallery = pathname === "/gallery";

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] backdrop-blur-xl border-b ${
                isHidden ? "-translate-y-full" : "translate-y-0"
            } ${
                isGallery
                    ? "bg-stone-900/80 border-stone-100/10 text-stone-100"
                    : "bg-stone-100/80 border-stone-900/10 text-stone-900 mix-blend-difference"
            }`}
        >
            <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-5 flex justify-between items-center">
                <Link href="/" className="font-display font-black text-2xl uppercase tracking-tighter cursor-pointer group">
                    Prakhar<span className="text-accent inline-block transition-transform group-hover:rotate-45">.</span>
                </Link>
                
                <div className="flex gap-6 md:gap-12 text-xs md:text-sm font-bold uppercase tracking-widest">
                    <Link href="/" className="hover:text-accent transition-colors relative overflow-hidden group">
                        <span className="block transition-transform duration-300 group-hover:-translate-y-full">Work</span>
                        <span className="block absolute top-0 left-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0 text-accent">Work</span>
                    </Link>
                    <Link href="/gallery" className="hover:text-accent transition-colors relative overflow-hidden group">
                        <span className="block transition-transform duration-300 group-hover:-translate-y-full">Gallery</span>
                        <span className="block absolute top-0 left-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0 text-accent">Gallery</span>
                    </Link>
                </div>
            </div>
        </nav>
    );
}

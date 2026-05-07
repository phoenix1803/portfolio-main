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

    const isDark = pathname === "/gallery" || pathname === "/links";

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] border-b ${
                isHidden ? "-translate-y-full" : "translate-y-0"
            } ${
                isDark
                    ? "bg-stone-900/80 border-stone-100/10 text-stone-100 backdrop-blur-xl"
                    : "bg-stone-100/80 border-stone-900/10 text-stone-900 mix-blend-difference"
            }`}
        >
            <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-5 flex justify-between items-center">
                {/* Premium Typographic Logo */}
                <Link href="/" className="flex items-center gap-2 group cursor-pointer">
                    <div className="relative">
                        <span className="font-display font-black text-3xl uppercase tracking-tighter leading-none">
                            P<span className="text-accent">.</span>C
                        </span>
                        <div className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-500" />
                    </div>
                </Link>
                
                <div className="flex items-center gap-6 md:gap-12 text-xs md:text-sm font-bold uppercase tracking-widest">
                    <Link href="/work" className="hover:text-accent transition-colors relative overflow-hidden group">
                        <span className="block transition-transform duration-300 group-hover:-translate-y-full">Work</span>
                        <span className="block absolute top-0 left-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0 text-accent">Work</span>
                    </Link>
                    <Link href="/gallery" className="hover:text-accent transition-colors relative overflow-hidden group">
                        <span className="block transition-transform duration-300 group-hover:-translate-y-full">Gallery</span>
                        <span className="block absolute top-0 left-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0 text-accent">Gallery</span>
                    </Link>
                    <Link 
                        href="/links" 
                        className="px-5 py-2 border-2 border-current hover:bg-stone-900 hover:text-stone-100 dark:hover:bg-stone-100 dark:hover:text-stone-900 transition-all text-[10px] font-black uppercase tracking-widest"
                    >
                        Quick Links
                    </Link>
                </div>
            </div>
        </nav>
    );
}

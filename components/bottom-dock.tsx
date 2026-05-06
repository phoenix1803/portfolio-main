'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { navItems } from "@/data/site";
import { cn } from "@/components/utils";

export function BottomDock() {
    const pathname = usePathname();

    return (
        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
            <nav className="pointer-events-auto glass-panel flex items-center gap-2 rounded-full px-2 py-2 text-sm text-muted shadow-glow">
                {navItems.map((item) => {
                    const active = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "relative rounded-full px-4 py-2 transition-colors focus-ring",
                                active ? "text-background" : "text-muted hover:text-foreground",
                            )}
                        >
                            {active ? (
                                <motion.span
                                    layoutId="dock-active-pill"
                                    className="absolute inset-0 rounded-full bg-accent"
                                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                />
                            ) : null}
                            <span className="relative z-10">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
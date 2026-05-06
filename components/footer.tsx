import Link from "next/link";
import { quickLinks } from "@/data/site";

export function Footer() {
    return (
        <footer className="relative border-t border-border px-6 py-12 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-7xl space-y-10">
                <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] px-5 py-8 sm:px-8">
                    <div className="animate-marquee whitespace-nowrap text-display text-[clamp(3.6rem,12vw,12rem)] font-extrabold uppercase tracking-[-0.08em] text-foreground/90">
                        Let&apos;s collaborate. Let&apos;s collaborate. Let&apos;s collaborate.
                    </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
                    {quickLinks.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="group rounded-2xl border border-white/10 bg-transparent px-4 py-5 text-sm transition-colors hover:bg-accent hover:text-background"
                        >
                            <span className="block text-base font-medium tracking-[0.1em] text-muted group-hover:text-background/90">{link.label}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </footer>
    );
}
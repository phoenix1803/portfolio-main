'use client';

import * as React from "react";
import { LoaderSequence } from "@/components/loader-sequence";
import { Navigation } from "@/components/navigation";
import { MusicPlayer } from "@/components/music-player";
import { useAppState } from "@/app/providers";
import { LenisProvider } from "@/components/lenis-provider";
import { CustomCursor } from "@/components/custom-cursor";

export function SiteFrame({ children }: { children: React.ReactNode }) {
    const { introComplete, setIntroComplete } = useAppState();

    React.useEffect(() => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px",
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in-view");
                }
            });
        }, observerOptions);

        const elements = document.querySelectorAll(".reveal-up, .reveal-scale");
        elements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, [introComplete]);

    return (
        <LenisProvider>
            <CustomCursor />
            <div className="relative min-h-screen overflow-x-clip">
                {!introComplete ? <LoaderSequence onComplete={() => setIntroComplete(true)} /> : null}
                {introComplete && <Navigation />}
                <div className="relative z-10">{children}</div>
                {introComplete && <MusicPlayer />}
            </div>
        </LenisProvider>
    );
}
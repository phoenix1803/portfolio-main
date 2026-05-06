'use client';

import * as React from "react";
import { LoaderSequence } from "@/components/loader-sequence";
import { BottomDock } from "@/components/bottom-dock";
import { useAppState } from "@/app/providers";
import { LenisProvider } from "@/components/lenis-provider";

export function SiteFrame({ children }: { children: React.ReactNode }) {
    const { introComplete } = useAppState();

    return (
        <LenisProvider>
            <div className="relative min-h-screen overflow-x-clip">
                {!introComplete ? <LoaderSequence /> : null}
                <div className="relative z-10">{children}</div>
                <BottomDock />
            </div>
        </LenisProvider>
    );
}
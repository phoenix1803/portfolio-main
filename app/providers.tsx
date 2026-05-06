'use client';

import * as React from "react";

type AppState = {
    hydrated: boolean;
    setHydrated: (value: boolean) => void;
    introComplete: boolean;
    setIntroComplete: (value: boolean) => void;
};

const AppContext = React.createContext<AppState | null>(null);

export function AppProviders({ children }: { children: React.ReactNode }) {
    const [hydrated, setHydrated] = React.useState(false);
    const [introComplete, setIntroComplete] = React.useState(false);

    React.useEffect(() => {
        // Always play intro on full page reload for a stronger first impression.
        setIntroComplete(false);
        setHydrated(true);
    }, []);

    const value = React.useMemo(
        () => ({ hydrated, setHydrated, introComplete, setIntroComplete }),
        [hydrated, introComplete],
    );

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppState() {
    const context = React.useContext(AppContext);

    if (!context) {
        throw new Error("useAppState must be used within AppProviders");
    }

    return context;
}
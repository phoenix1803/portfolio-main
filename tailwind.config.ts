import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: ["class"],
    content: [
        "./app/**/*.{ts,tsx}",
        "./components/**/*.{ts,tsx}",
        "./data/**/*.{ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--bg-primary)",
                surface: "var(--bg-surface)",
                foreground: "var(--text-primary)",
                muted: "var(--text-muted)",
                accent: "var(--accent-brand)",
                border: "var(--border-subtle)"
            },
            fontFamily: {
                display: ["var(--font-display)", "serif"],
                body: ["var(--font-body)", "sans-serif"]
            },
            boxShadow: {
                glow: "0 0 0 1px rgba(168,85,247,0.35), 0 20px 80px rgba(0,0,0,0.45)"
            },
            keyframes: {
                marquee: {
                    from: { transform: "translateX(0)" },
                    to: { transform: "translateX(-50%)" }
                },
                floatIn: {
                    "0%": { opacity: "0", transform: "translateY(16px) scale(0.98)" },
                    "100%": { opacity: "1", transform: "translateY(0) scale(1)" }
                },
                grain: {
                    "0%, 100%": { transform: "translate3d(0,0,0)" },
                    "10%": { transform: "translate3d(-1%, -2%, 0)" },
                    "20%": { transform: "translate3d(-3%, 1%, 0)" },
                    "30%": { transform: "translate3d(2%, -1%, 0)" },
                    "40%": { transform: "translate3d(1%, 2%, 0)" },
                    "50%": { transform: "translate3d(-2%, 1%, 0)" },
                    "60%": { transform: "translate3d(3%, 0%, 0)" },
                    "70%": { transform: "translate3d(0%, -2%, 0)" },
                    "80%": { transform: "translate3d(-1%, 1%, 0)" },
                    "90%": { transform: "translate3d(2%, -1%, 0)" }
                }
            },
            animation: {
                marquee: "marquee 22s linear infinite",
                floatIn: "floatIn 900ms cubic-bezier(0.16, 1, 0.3, 1) both",
                grain: "grain 8s steps(10) infinite"
            },
            backdropBlur: {
                xl: "24px"
            }
        }
    },
    plugins: []
};

export default config;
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
                body: ["var(--font-body)", "sans-serif"],
                playful: ["var(--font-playful)", "serif"]
            },
            boxShadow: {
                glow: "0 0 0 1px rgba(255,77,0,0.35), 0 20px 80px rgba(0,0,0,0.15)"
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
                wave: {
                    "0%, 100%": { transform: "rotate(0deg)" },
                    "25%": { transform: "rotate(-10deg)" },
                    "50%": { transform: "rotate(10deg)" },
                    "75%": { transform: "rotate(-10deg)" }
                }
            },
            animation: {
                marquee: "marquee 22s linear infinite",
                floatIn: "floatIn 900ms cubic-bezier(0.16, 1, 0.3, 1) both",
                wave: "wave 2s infinite"
            },
            backdropBlur: {
                xl: "24px"
            }
        }
    },
    plugins: []
};

export default config;
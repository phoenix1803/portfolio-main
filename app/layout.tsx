import type { Metadata } from "next";
import { Syne, Space_Grotesk, Chewy } from "next/font/google";
import "./globals.css";
import { AppProviders } from "./providers";
import { SiteFrame } from "@/components/site-frame";

const display = Syne({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800"],
    variable: "--font-display",
});

const body = Space_Grotesk({
    subsets: ["latin"],
    weight: ["400", "500", "700"],
    variable: "--font-body",
});

const playful = Chewy({
    subsets: ["latin"],
    weight: ["400"],
    variable: "--font-playful",
});

export const metadata: Metadata = {
    title: "Prakhar Chandra | Web Developer and Gen AI Engineer",
    description: "A crafted portfolio for projects, freelance work, research, achievements, gallery, and quick links.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={`${display.variable} ${body.variable} ${playful.variable}`}>
            <body>
                <AppProviders>
                    <SiteFrame>{children}</SiteFrame>
                </AppProviders>
            </body>
        </html>
    );
}
'use client'
import { ImagePlayer } from "@/components/ui/image-player";
import { Footer } from "@/components/footer";
import Image from 'next/image';

const IMAGES = [
  'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1494&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://images.unsplash.com/photo-1617869763329-8e8160d32adb?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://images.unsplash.com/photo-1705675742522-b0bdc228f2ed?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://images.unsplash.com/photo-1705615791178-d32cc2cdcd9c?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
];

export default function GalleryPage() {
  return (
    <main>
        <section className="px-6 pt-28 pb-12 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-7xl space-y-4">
                <p className="text-xs uppercase tracking-[0.35em] text-muted text-accent">Gallery</p>
                <h1 className="text-display text-5xl font-semibold tracking-tight sm:text-7xl">Showcase</h1>
            </div>
        </section>
        
        <div className="h-[80vh] px-6 sm:px-8 lg:px-12 pb-20 flex items-center justify-center">
            <div className="w-full max-w-[80%] h-full rounded-3xl overflow-hidden glass-panel flex items-center justify-center relative shadow-glow">
                <ImagePlayer
                    images={IMAGES}
                    interval={400}
                    renderImage={(src) => (
                    <Image
                        src={src}
                        fill
                        className="object-cover transition-opacity duration-300"
                        alt="showcase"
                        priority
                    />
                    )}
                />
            </div>
        </div>
        
        <Footer />
    </main>
  );
}
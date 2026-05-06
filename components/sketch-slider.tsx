import { ImagePlayer } from "@/components/ui/image-player";
import { sketchImages } from "@/data/site";

export function SketchSlider() {
    return (
        <section className="px-6 py-20 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-7xl space-y-8">
                <div className="max-w-3xl space-y-4">
                    <p className="text-xs uppercase tracking-[0.35em] text-muted">Sketches</p>
                    <h2 className="text-display text-4xl font-semibold tracking-tight sm:text-5xl">Sketch stream</h2>
                    <p className="text-sm leading-7 text-muted sm:text-base">A focused loop for artwork and visual studies. No extra clutter, just motion and image cadence.</p>
                </div>
                <div className="rounded-[2rem] border border-white/10 bg-surface p-4 sm:p-6">
                    <div className="mx-auto flex max-w-5xl flex-col items-center gap-6">
                        <div className="w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/20 p-2">
                            <div className="aspect-[16/9] overflow-hidden rounded-[1rem]">
                                <ImagePlayer
                                    images={sketchImages}
                                    interval={350}
                                    renderImage={(src, index) => (
                                        <img
                                            src={src}
                                            alt={`Sketch frame ${index + 1}`}
                                            className="h-full w-full object-cover"
                                        />
                                    )}
                                />
                            </div>
                        </div>
                        <p className="text-center text-xs uppercase tracking-[0.24em] text-muted">Image player integrated from components/ui</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
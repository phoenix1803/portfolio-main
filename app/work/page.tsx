import { WorkHero } from "@/components/work-hero";
import { ProjectGrid } from "@/components/project-grid";
import { FreelanceList } from "@/components/freelance-list";
import { Footer } from "@/components/footer";

export default function WorkPage() {
    return (
        <main id="view-work" className="pt-32 pb-20 origin-top bg-stone-100 text-stone-900 transition-colors duration-500">
            <WorkHero />
            
            <section className="max-w-screen-2xl mx-auto px-4 md:px-8 mb-40">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
                    <div className="lg:col-span-8">
                        <div className="flex items-baseline justify-between border-b-4 border-stone-900 pb-6 mb-16 reveal-up">
                            <h2 className="text-5xl md:text-7xl font-display uppercase font-black tracking-tighter">Selected Projects</h2>
                            <span className="text-xl font-mono font-black text-stone-300">01</span>
                        </div>
                        <ProjectGrid />
                    </div>

                    <div className="lg:col-span-4 sticky top-32 h-fit">
                        <div className="flex items-baseline justify-between border-b-4 border-stone-900 pb-6 mb-16 reveal-up" style={{ transitionDelay: "200ms" }}>
                            <h2 className="text-5xl md:text-6xl font-display uppercase font-black tracking-tighter">Freelance</h2>
                            <span className="text-xl font-mono font-black text-stone-300">02</span>
                        </div>
                        <FreelanceList />
                        
                        <div className="mt-24 p-8 bg-accent text-white border-4 border-stone-900 shadow-[12px_12px_0_#1a1a1a]">
                            <h3 className="text-2xl font-display font-black uppercase mb-4">Direct Contact</h3>
                            <p className="text-sm font-medium leading-relaxed mb-8">
                                I specialize in high-stakes prototypes and production-ready systems.
                            </p>
                            <a href="#footer" className="inline-block border-2 border-white px-6 py-3 text-xs font-black uppercase tracking-widest hover:bg-white hover:text-accent transition-colors">
                                Start a project →
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

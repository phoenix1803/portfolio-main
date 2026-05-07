import { Hero } from "@/components/hero";
import { ProjectGrid } from "@/components/project-grid";
import { FreelanceList } from "@/components/freelance-list";
import { PapersTable } from "@/components/papers-table";
import { AchievementsGrid } from "@/components/achievements-grid";
import { Footer } from "@/components/footer";

export default function HomePage() {
    return (
        <main id="view-landing" className="pt-32 pb-20 bg-stone-100 text-stone-900 transition-colors duration-500">
            <Hero />
            
            <section className="max-w-screen-2xl mx-auto px-4 md:px-8 mb-40 mt-20">
                <div className="flex items-baseline justify-between border-b-4 border-stone-900 pb-6 mb-16 reveal-up">
                    <h2 className="text-5xl md:text-8xl font-display uppercase font-black tracking-tighter">Work</h2>
                    <span className="text-xl font-mono font-black text-stone-300">01</span>
                </div>
                <ProjectGrid />
            </section>

            <section className="max-w-screen-2xl mx-auto px-4 md:px-8 mb-40">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
                    <div className="lg:col-span-8 reveal-up">
                        <div className="flex items-baseline justify-between border-b-4 border-stone-900 pb-6 mb-16">
                            <h2 className="text-5xl md:text-7xl font-display uppercase font-black tracking-tighter">Freelance</h2>
                            <span className="text-xl font-mono font-black text-stone-300">02</span>
                        </div>
                        <FreelanceList />
                    </div>
                    <div className="lg:col-span-4 reveal-up" style={{ transitionDelay: "200ms" }}>
                        <div className="flex items-baseline justify-between border-b-4 border-stone-900 pb-6 mb-16">
                            <h2 className="text-5xl md:text-6xl font-display uppercase font-black tracking-tighter">Papers</h2>
                            <span className="text-xl font-mono font-black text-stone-300">03</span>
                        </div>
                        <PapersTable />
                    </div>
                </div>
            </section>

            <section className="max-w-screen-2xl mx-auto px-4 md:px-8 mb-40">
                <div className="flex items-baseline justify-between border-b-4 border-stone-900 pb-6 mb-16 reveal-up">
                    <h2 className="text-5xl md:text-8xl font-display uppercase font-black tracking-tighter">Achievements</h2>
                    <span className="text-xl font-mono font-black text-stone-300">04</span>
                </div>
                <AchievementsGrid />
            </section>

            <Footer />
        </main>
    );
}
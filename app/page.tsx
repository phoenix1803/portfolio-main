import { Hero } from "@/components/hero";
import { ProjectGrid } from "@/components/project-grid";
import { FreelanceList } from "@/components/freelance-list";
import { PapersTable } from "@/components/papers-table";
import { AchievementsGrid } from "@/components/achievements-grid";
import { Footer } from "@/components/footer";

export default function HomePage() {
    return (
        <main id="view-work" className="pt-32 pb-20 origin-top bg-background text-foreground transition-colors duration-500">
            <Hero />
            
            <div className="w-full overflow-hidden border-y border-foreground py-4 bg-foreground text-background whitespace-nowrap flex mt-12 mb-32 reveal-up">
                <div className="animate-marquee flex gap-8">
                    <span className="text-4xl md:text-6xl font-playful font-black uppercase tracking-widest">
                        Available for Freelance
                    </span>
                    <span className="text-4xl md:text-6xl font-playful font-black uppercase tracking-widest">
                        ✦ Let's Build Something God-Level
                    </span>
                    <span className="text-4xl md:text-6xl font-playful font-black uppercase tracking-widest">
                        Available for Freelance
                    </span>
                    <span className="text-4xl md:text-6xl font-playful font-black uppercase tracking-widest">
                        ✦ Let's Build Something God-Level
                    </span>
                    <span className="text-4xl md:text-6xl font-playful font-black uppercase tracking-widest">
                        Available for Freelance
                    </span>
                    <span className="text-4xl md:text-6xl font-playful font-black uppercase tracking-widest">
                        ✦ Let's Build Something God-Level
                    </span>
                </div>
            </div>
            
            <section className="max-w-screen-2xl mx-auto px-4 md:px-8 mb-32">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
                    <div className="lg:col-span-7">
                        <div className="flex items-baseline justify-between border-b-2 border-foreground pb-4 mb-12 reveal-up">
                            <h2 className="text-4xl md:text-5xl font-display uppercase font-black tracking-tighter">Selected Works</h2>
                            <span className="text-sm font-mono font-bold">[ 01 ]</span>
                        </div>
                        <ProjectGrid />
                    </div>

                    <div className="lg:col-span-5">
                        <div className="flex items-baseline justify-between border-b-2 border-foreground pb-4 mb-12 reveal-up" style={{ transitionDelay: "200ms" }}>
                            <h2 className="text-4xl md:text-5xl font-display uppercase font-black tracking-tighter">Freelance</h2>
                            <span className="text-sm font-mono font-bold">[ 02 ]</span>
                        </div>
                        <FreelanceList />
                    </div>
                </div>
            </section>

            <section className="max-w-screen-2xl mx-auto px-4 md:px-8 mb-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                    <div className="reveal-up">
                        <div className="flex items-baseline justify-between border-b-2 border-foreground pb-4 mb-12">
                            <h2 className="text-4xl md:text-5xl font-display uppercase font-black tracking-tighter">Conf. Papers</h2>
                            <span className="text-sm font-mono font-bold">[ 03 ]</span>
                        </div>
                        <PapersTable />
                    </div>

                    <div className="reveal-up" style={{ transitionDelay: "200ms" }}>
                        <div className="flex items-baseline justify-between border-b-2 border-foreground pb-4 mb-12">
                            <h2 className="text-4xl md:text-5xl font-display uppercase font-black tracking-tighter">Achievements</h2>
                            <span className="text-sm font-mono font-bold">[ 04 ]</span>
                        </div>
                        <AchievementsGrid />
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
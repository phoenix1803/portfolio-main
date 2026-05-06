import { Hero } from "@/components/hero";
import { ProjectGrid } from "@/components/project-grid";
import { FreelanceList } from "@/components/freelance-list";
import { PapersTable } from "@/components/papers-table";
import { AchievementsGrid } from "@/components/achievements-grid";
import { Footer } from "@/components/footer";
import { HorizontalScrollWrapper, HorizontalSection } from "@/components/horizontal-scroll-wrapper";

export default function HomePage() {
    return (
        <main>
            <Hero />
            
            <div className="hidden lg:block">
                <HorizontalScrollWrapper>
                    <HorizontalSection>
                        <ProjectGrid />
                    </HorizontalSection>
                    <HorizontalSection>
                        <FreelanceList />
                    </HorizontalSection>
                    <HorizontalSection>
                        <PapersTable />
                    </HorizontalSection>
                    <HorizontalSection>
                        <AchievementsGrid />
                    </HorizontalSection>
                </HorizontalScrollWrapper>
            </div>
            
            <div className="block lg:hidden">
                <ProjectGrid />
                <FreelanceList />
                <PapersTable />
                <AchievementsGrid />
            </div>

            <Footer />
        </main>
    );
}
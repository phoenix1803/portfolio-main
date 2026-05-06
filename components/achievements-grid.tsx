import { Code2, Sparkles, Trophy } from "lucide-react";
import { achievements } from "@/data/site";

const icons = {
    Code2,
    Sparkles,
    Trophy,
};

export function AchievementsGrid() {
    return (
        <section className="px-6 py-20 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-7xl space-y-8">
                <div className="max-w-3xl space-y-4">
                    <p className="text-xs uppercase tracking-[0.35em] text-muted">Achievements</p>
                    <h2 className="text-display text-4xl font-semibold tracking-tight sm:text-5xl">Signals that matter</h2>
                    <p className="text-sm leading-7 text-muted sm:text-base">Competitive programming, Kaggle, and hackathon outcomes become visual proof points instead of plain stats.</p>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                    {achievements.map((item) => {
                        const Icon = icons[item.icon as keyof typeof icons];

                        return (
                            <div key={item.platform} className="glass-panel rounded-[2rem] p-6">
                                <Icon className="size-6 text-accent" />
                                <p className="mt-6 text-xs uppercase tracking-[0.3em] text-muted">{item.platform}</p>
                                <p className="mt-3 text-2xl font-medium text-foreground text-display">{item.value}</p>
                                <p className="mt-3 text-sm leading-7 text-muted">{item.metric}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
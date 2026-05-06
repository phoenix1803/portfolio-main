import { freelanceWork } from "@/data/site";

export function FreelanceList() {
    return (
        <section className="px-6 py-20 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-7xl space-y-6">
                <div className="max-w-3xl space-y-4">
                    <p className="text-xs uppercase tracking-[0.35em] text-muted">Freelance</p>
                    <h2 className="text-display text-4xl font-semibold tracking-tight sm:text-5xl">Client work with real stakes</h2>
                    <p className="text-sm leading-7 text-muted sm:text-base">Rows that feel editorial and expansive, not tiny cards competing for attention.</p>
                </div>
                <div className="space-y-3">
                    {freelanceWork.map((item) => (
                        <details key={item.client} className="group glass-panel rounded-[1.75rem] p-5 open:p-6">
                            <summary className="cursor-pointer list-none text-2xl font-medium tracking-tight text-foreground text-display sm:text-3xl">
                                {item.client}
                            </summary>
                            <div className="mt-4 grid gap-2 border-t border-white/10 pt-4 text-sm leading-7 text-muted sm:grid-cols-2">
                                <p>{item.role}</p>
                                <p>{item.impact}</p>
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
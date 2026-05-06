import { conferencePapers } from "@/data/site";

export function PapersTable() {
    return (
        <section className="px-6 py-20 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-7xl space-y-8">
                <div className="max-w-3xl space-y-4">
                    <p className="text-xs uppercase tracking-[0.35em] text-muted">Conference Papers</p>
                    <h2 className="text-display text-4xl font-semibold tracking-tight sm:text-5xl">Academic work with a serious presentation</h2>
                    <p className="text-sm leading-7 text-muted sm:text-base">A minimal table keeps the focus on venue, year, and abstract while fitting the overall visual language.</p>
                </div>
                <div className="overflow-hidden rounded-[2rem] border border-white/10">
                    <table className="w-full border-collapse text-left">
                        <thead className="bg-white/5 text-xs uppercase tracking-[0.28em] text-muted">
                            <tr>
                                <th className="px-5 py-4">Year</th>
                                <th className="px-5 py-4">Title</th>
                                <th className="px-5 py-4">Venue</th>
                                <th className="px-5 py-4">Link</th>
                            </tr>
                        </thead>
                        <tbody>
                            {conferencePapers.map((paper) => (
                                <tr key={paper.title} className="border-t border-white/10 transition-colors hover:bg-white/5">
                                    <td className="px-5 py-5 text-sm text-foreground">{paper.year}</td>
                                    <td className="px-5 py-5 text-sm text-foreground">
                                        <div className="font-medium">{paper.title}</div>
                                        <div className="mt-2 max-w-2xl text-sm leading-7 text-muted">{paper.abstract}</div>
                                    </td>
                                    <td className="px-5 py-5 text-sm text-muted">{paper.venue}</td>
                                    <td className="px-5 py-5 text-sm text-accent">
                                        <a href={paper.link} className="focus-ring underline underline-offset-4">PDF</a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}
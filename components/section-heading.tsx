export function SectionHeading({ kicker, title, description }: { kicker: string; title: string; description: string }) {
    return (
        <div className="max-w-3xl space-y-4">
            <p className="text-xs uppercase tracking-[0.35em] text-muted">{kicker}</p>
            <h2 className="text-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">{title}</h2>
            <p className="max-w-2xl text-sm leading-7 text-muted sm:text-base">{description}</p>
        </div>
    );
}
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/site";

export function ProjectGrid() {
    return (
        <section className="px-6 py-20 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-7xl">
                <div className="grid gap-5 md:grid-cols-2">
                    {projects.map((project, index) => (
                        <article
                            key={project.id}
                            className={`group relative overflow-hidden rounded-[2rem] border border-white/10 bg-surface ${project.featured ? "md:col-span-2" : ""}`}
                        >
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.16),_transparent_44%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                            <div className="grid min-h-[24rem] gap-0 lg:grid-cols-[1.1fr_0.9fr]">
                                <div className="relative min-h-[18rem] overflow-hidden">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        priority={index < 2}
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
                                    <div>
                                        <p className="text-xs uppercase tracking-[0.3em] text-muted">{project.category}</p>
                                        <h3 className="mt-4 text-display text-3xl font-semibold tracking-tight sm:text-4xl">{project.title}</h3>
                                        <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">{project.summary}</p>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {project.techStack.map((tech) => (
                                            <span key={tech} className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-foreground/90">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="flex gap-3 text-sm">
                                        <Link className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-background transition-transform hover:-translate-y-0.5" href={project.liveUrl}>
                                            Live <ArrowUpRight className="size-4" />
                                        </Link>
                                        <Link className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-foreground transition-colors hover:border-accent hover:text-accent" href={project.repositoryUrl}>
                                            Code <ArrowUpRight className="size-4" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
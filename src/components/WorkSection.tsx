import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import {
  featuredProjects,
  moreProjects,
  type ProjectStatus,
} from "@/data/portfolio";

const statusStyles: Record<ProjectStatus, string> = {
  Shipped: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  Prototype: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  "In Build": "border-accent/30 bg-accent-soft text-accent-bright",
  Planned: "border-slate-400/20 bg-slate-400/10 text-ink-muted",
};

export function WorkSection() {
  return (
    <section id="work" className="px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="mb-4 block h-[2px] w-10 rounded-full bg-accent" aria-hidden="true" />
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-4xl">
              Featured Product Builds
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
              Four interactive prototypes with live charts, human-in-the-loop workflows, and full PM case studies—built on clearly labelled synthetic data.
            </p>
          </div>
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-accent-bright">
            <Sparkles className="h-3.5 w-3.5" />
            All 4 demos are live &amp; interactive
          </p>
        </div>

        {/* 2x2 Featured Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <article
              key={project.slug}
              className="surface-card surface-card-interactive group flex flex-col justify-between rounded-2xl p-7 sm:p-8"
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-medium tracking-[0.18em] text-accent">
                    {project.index}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="hidden rounded-full border border-border-subtle px-2.5 py-0.5 text-[11px] font-medium text-ink-muted sm:inline-flex">
                      {project.ownership}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusStyles[project.status]}`}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>

                <Link
                  href={`/work/${project.slug}`}
                  className="block focus-visible:outline-accent"
                >
                  <h3 className="text-xl font-semibold tracking-tight text-ink-primary transition-colors group-hover:text-white sm:text-[1.45rem]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.08em] text-accent-bright/85">
                    {project.tagline}
                  </p>
                  <p className="mt-3.5 text-sm leading-relaxed text-ink-secondary">
                    {project.summary}
                  </p>
                </Link>

                <ul className="mt-5 space-y-1.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-ink-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-accent/80"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-border-subtle pt-5 text-sm">
                {project.demoUrl && (
                  <Link
                    href={project.demoUrl}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-[#061021] transition-colors hover:bg-accent-bright"
                  >
                    Open Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}

                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-canvas/50 px-3.5 py-2 text-xs font-medium text-ink-primary transition-colors hover:border-accent/45 hover:text-white"
                >
                  Case Study &amp; Spec
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Real Shipped Work Highlights */}
        <div className="mt-16">
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-lg font-semibold tracking-tight text-ink-primary sm:text-xl">
              Selected Real-World Impact (Centific &amp; apna)
            </h3>
            <Link
              href="/work/centific-platform-impact"
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-accent-bright hover:text-white"
            >
              Read full career case study
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            {moreProjects.map((item) => {
              const inner = (
                <>
                  <div className="min-w-0 pr-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="truncate text-sm font-medium text-ink-primary">
                        {item.title}
                      </span>
                      <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-colors group-hover:text-accent-bright" />
                </>
              );

              if (item.href && item.internal) {
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="surface-card surface-card-interactive group flex items-center justify-between rounded-xl px-5 py-4"
                  >
                    {inner}
                  </Link>
                );
              }

              return (
                <div
                  key={item.title}
                  className="surface-card flex items-center justify-between rounded-xl px-5 py-4"
                >
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Briefcase } from "lucide-react";
import { experienceItems } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="px-6 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <span className="mb-4 block h-[2px] w-10 rounded-full bg-accent" aria-hidden="true" />
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-4xl">
            Experience
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            9+ years building reliability, leading teams, and shipping internal products across AI data platforms, consumer apps, and backend services.
          </p>
        </div>

        <div className="relative space-y-6 before:absolute before:bottom-6 before:left-[21px] before:top-6 before:hidden before:w-px before:bg-gradient-to-b before:from-accent/60 before:via-border-subtle before:to-transparent md:before:block">
          {experienceItems.map((item, index) => (
            <article
              key={`${item.role}-${item.company}-${item.period}`}
              className="surface-card rounded-2xl p-6 sm:p-8 md:ml-12"
            >
              {/* Timeline dot on md+ */}
              <span
                aria-hidden="true"
                className={`absolute left-[15px] mt-2 hidden h-3 w-3 rounded-full border-2 md:block ${
                  index === 0
                    ? "border-accent bg-accent shadow-[0_0_12px_rgba(110,155,255,0.85)]"
                    : "border-accent/60 bg-canvas"
                }`}
              />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent-bright">
                    <Briefcase className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg font-semibold text-ink-primary sm:text-xl">
                        {item.role}
                      </h3>
                      {index === 0 && (
                        <span className="rounded-full border border-accent/35 bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent-bright">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-medium text-accent-bright">
                      {item.company}
                      <span className="mx-2 text-ink-muted">·</span>
                      <span className="text-ink-muted">{item.location}</span>
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-ink-muted">
                      {item.context}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 font-mono text-xs uppercase tracking-[0.08em] text-ink-muted sm:pt-1">
                  {item.period}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                {item.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {item.highlights.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

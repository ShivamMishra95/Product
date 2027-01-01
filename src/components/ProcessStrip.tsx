import { processSteps } from "@/data/portfolio";

export function ProcessStrip() {
  return (
    <section aria-labelledby="how-i-work-heading" className="px-6 py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="surface-card rounded-2xl p-7 sm:p-10">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                Operating Rhythm
              </p>
              <h2
                id="how-i-work-heading"
                className="mt-2 text-2xl font-semibold tracking-tight text-ink-primary"
              >
                How I Work
              </h2>
            </div>
            <p className="text-sm text-ink-muted">
              From ambiguous problem to verifiable delivery
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="border-t border-border-subtle pt-4 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0 first:lg:border-l-0 first:lg:pl-0"
              >
                <span className="font-mono text-[11px] font-medium text-accent">
                  {item.step}
                </span>
                <h3 className="mt-1.5 text-sm font-semibold text-ink-primary">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

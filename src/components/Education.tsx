import { Award, Code2, GraduationCap } from "lucide-react";
import { educationItems } from "@/data/portfolio";

const iconMap = {
  graduation: GraduationCap,
  award: Award,
  code: Code2,
};

export function Education() {
  return (
    <section id="education" className="px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <span className="mb-4 block h-[2px] w-10 rounded-full bg-accent" aria-hidden="true" />
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-4xl">
            Education &amp; Recognition
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {educationItems.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <article key={item.degree} className="surface-card rounded-2xl p-7">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent-bright">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>

                <h3 className="text-base font-semibold text-ink-primary">
                  {item.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-accent-bright">
                  {item.institution}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  {item.period}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {item.note}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

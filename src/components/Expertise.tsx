import { Compass, Layers, Sparkles } from "lucide-react";
import { expertiseItems } from "@/data/portfolio";

const iconMap = {
  sparkles: Sparkles,
  layers: Layers,
  compass: Compass,
};

export function Expertise() {
  return (
    <section id="expertise" className="px-6 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <span className="mb-4 block h-[2px] w-10 rounded-full bg-accent" aria-hidden="true" />
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-4xl">
            Focus Areas
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Prioritised across AI Product Management, Technical Product Management, and core Product Management.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {expertiseItems.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <article
                key={item.title}
                className="surface-card surface-card-interactive rounded-2xl p-7"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent-bright">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-ink-primary">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

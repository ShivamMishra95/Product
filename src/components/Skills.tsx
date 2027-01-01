import { skillGroups } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <span className="mb-4 block h-[2px] w-10 rounded-full bg-accent" aria-hidden="true" />
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-4xl">
            Capabilities &amp; Tooling
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Focused on practical competencies demonstrated across product specs, AI prototypes, and technical delivery.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title} className="surface-card rounded-2xl p-7">
              <h3 className="text-lg font-semibold text-ink-primary">
                {group.title}
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted">{group.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border-subtle bg-canvas/70 px-3.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/40 hover:text-ink-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

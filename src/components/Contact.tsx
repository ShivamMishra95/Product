import { FileText, Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

interface ContactAction {
  label: string;
  href: string;
  icon: typeof Github;
  external?: boolean;
  primary?: boolean;
}

export function Contact() {
  const { github, linkedin, email, resumePath } = siteConfig.links;

  const actions: ContactAction[] = [];
  if (github) {
    actions.push({ label: "GitHub", href: github, icon: Github, external: true });
  }
  if (linkedin) {
    actions.push({
      label: "LinkedIn",
      href: linkedin,
      icon: Linkedin,
      external: true,
    });
  }
  if (email) {
    actions.push({
      label: "Email",
      href: `mailto:${email}`,
      icon: Mail,
      primary: true,
    });
  }
  if (resumePath) {
    actions.push({
      label: "Download Résumé",
      href: resumePath,
      icon: FileText,
      external: true,
    });
  }

  return (
    <section id="contact" className="px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-4xl">
        <div className="surface-card rounded-3xl px-7 py-12 text-center sm:px-12 sm:py-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            Get in touch
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-4xl">
            Let&apos;s Connect
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            {siteConfig.availabilityNote}
          </p>

          {actions.length > 0 ? (
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              {actions.map((action) => {
                const Icon = action.icon;
                return (
                  <a
                    key={action.label}
                    href={action.href}
                    target={action.external ? "_blank" : undefined}
                    rel={action.external ? "noopener noreferrer" : undefined}
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                      action.primary
                        ? "bg-accent text-[#061021] shadow-button hover:bg-accent-bright"
                        : "border border-border-subtle bg-canvas/70 text-ink-primary hover:border-accent/45 hover:bg-surface-hover"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {action.label}
                  </a>
                );
              })}
            </div>
          ) : (
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              {[
                { label: "GitHub", icon: Github },
                { label: "LinkedIn", icon: Linkedin },
                { label: "Email", icon: Mail },
                { label: "Download Résumé", icon: FileText },
              ].map((placeholder) => {
                const Icon = placeholder.icon;
                return (
                  <span
                    key={placeholder.label}
                    className="inline-flex items-center gap-2 rounded-xl border border-dashed border-border-subtle bg-canvas/50 px-5 py-3 text-sm font-medium text-ink-muted"
                  >
                    <Icon className="h-4 w-4 text-accent/65" />
                    {placeholder.label}
                  </span>
                );
              })}
              <p className="mt-3 w-full text-xs text-ink-muted">
                Ready for your real links — add them once in{" "}
                <code className="rounded bg-canvas px-1.5 py-0.5 font-mono text-[11px] text-accent-bright">
                  src/data/portfolio.ts
                </code>
                .
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

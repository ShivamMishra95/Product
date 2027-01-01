import Link from "next/link";
import { ArrowDownRight, FileText, ArrowRight } from "lucide-react";
import { proofStrip, siteConfig } from "@/data/portfolio";

export function Hero() {
  const hasResume = Boolean(siteConfig.links.resumePath);

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-5rem)] flex-col justify-center overflow-hidden px-6 pb-20 pt-14 lg:px-8"
    >
      {/* Subtle architectural background layers */}
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent-soft px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent-bright sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {siteConfig.eyebrow}
          </p>

          <h1 className="text-4xl font-semibold tracking-[-0.03em] text-ink-primary sm:text-6xl lg:text-[4.25rem] lg:leading-[1.08]">
            {siteConfig.roleHeadline}
          </h1>

          <div className="mt-5 flex items-center gap-4">
            <span
              aria-hidden="true"
              className="h-8 w-[3px] rounded-full bg-accent shadow-[0_0_16px_rgba(110,155,255,0.75)] sm:h-10"
            />
            <p className="text-xl font-medium tracking-[-0.015em] text-accent-bright sm:text-2xl lg:text-[1.85rem]">
              {siteConfig.roleSubheadline}
            </p>
          </div>

          <p className="mt-7 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {siteConfig.valueProposition}
          </p>

          <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Link
              href="#work"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-[#061021] shadow-button transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-bright"
            >
              Explore My Work
              <ArrowDownRight className="h-4 w-4" />
            </Link>

            {hasResume ? (
              <a
                href={siteConfig.links.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface/80 px-6 py-3.5 text-sm font-medium text-ink-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/45 hover:bg-surface-hover"
              >
                <FileText className="h-4 w-4 text-accent-bright" />
                Download Résumé
              </a>
            ) : (
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface/80 px-6 py-3.5 text-sm font-medium text-ink-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/45 hover:bg-surface-hover"
              >
                View Profile & Contact
                <ArrowRight className="h-4 w-4 text-accent-bright" />
              </Link>
            )}
          </div>
        </div>

        {/* High-signal proof strip */}
        <div className="mt-16 grid grid-cols-2 gap-4 border-t border-border-subtle pt-8 sm:grid-cols-4 sm:gap-6 lg:mt-24">
          {proofStrip.map((item) => (
            <div key={item.label}>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                {item.label}
              </p>
              <p className="mt-1.5 text-sm font-medium text-ink-primary sm:text-[15px]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { ArrowLeft, FileText, Info, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

interface DemoShellProps {
  index: string;
  title: string;
  subtitle: string;
  caseStudyHref: string;
  disclaimer: string;
  badge?: string;
  children: ReactNode;
}

export function DemoShell({
  index,
  title,
  subtitle,
  caseStudyHref,
  disclaimer,
  badge = "Interactive Prototype",
  children,
}: DemoShellProps) {
  return (
    <div className="min-h-screen bg-canvas text-ink-primary">
      {/* Compact demo topbar */}
      <header className="sticky top-0 z-40 border-b border-border-subtle bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/#work"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/45 hover:text-ink-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Portfolio</span>
            </Link>
            <div className="hidden h-5 w-px bg-border-subtle sm:block" />
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="hidden font-mono text-xs font-medium text-accent sm:inline">
                {index}
              </span>
              <span className="truncate text-sm font-semibold text-ink-primary">
                {title}
              </span>
              <span className="hidden items-center gap-1 rounded-full border border-accent/30 bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent-bright md:inline-flex">
                <Sparkles className="h-2.5 w-2.5" />
                {badge}
              </span>
            </div>
          </div>

          <Link
            href={caseStudyHref}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-accent-bright transition-colors hover:border-accent/45 hover:bg-surface-hover hover:text-white"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Case Study</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 pb-20 pt-7 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              {index} · Self-Initiated Live Demo
            </p>
            <h1 className="mt-1.5 text-2xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-3xl">
              {title}
            </h1>
            <p className="mt-1.5 max-w-3xl text-sm text-ink-secondary">
              {subtitle}
            </p>
          </div>
          <div className="flex max-w-md items-start gap-2.5 rounded-xl border border-accent/20 bg-accent-soft/60 px-3.5 py-2.5 text-[11px] leading-relaxed text-ink-secondary">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-bright" />
            <span>{disclaimer}</span>
          </div>
        </div>

        {children}
      </main>
    </div>
  );
}

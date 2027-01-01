import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Info,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getAllProjectSlugs, getProjectBySlug } from "@/lib/projects";
import type { ProjectStatus } from "@/data/portfolio";

const statusStyles: Record<ProjectStatus, string> = {
  Shipped: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  Prototype: "border-sky-400/25 bg-sky-400/10 text-sky-300",
  "In Build": "border-accent/30 bg-accent-soft text-accent-bright",
  Planned: "border-slate-400/20 bg-slate-400/10 text-ink-muted",
};

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return { title: "Case Study Not Found" };
  }
  return {
    title: `${project.frontmatter.title} — Case Study`,
    description: project.frontmatter.summary,
  };
}

export default function CaseStudyPage({ params }: PageProps) {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    notFound();
  }

  const { frontmatter, content } = project;
  const hasGithub = Boolean(frontmatter.githubUrl);
  const hasDemo = Boolean(frontmatter.demoUrl);

  return (
    <>
      <Navbar isHome={false} />
      <main className="relative px-6 pb-24 pt-10 lg:px-8 lg:pt-14">
        <div
          aria-hidden="true"
          className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        />

        <div className="relative mx-auto max-w-4xl">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-accent-bright"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all projects
          </Link>

          {/* Header block */}
          <header className="mt-8 border-b border-border-subtle pb-10">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-medium tracking-[0.18em] text-accent">
                {frontmatter.index}
              </span>
              <span className="text-ink-muted">·</span>
              <span className="text-xs font-medium text-ink-secondary">
                {frontmatter.category}
              </span>
              <span className="rounded-full border border-border-subtle px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
                {frontmatter.ownership}
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusStyles[frontmatter.status]}`}
              >
                {frontmatter.status}
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-ink-primary sm:text-5xl">
              {frontmatter.title}
            </h1>
            <p className="mt-2.5 text-lg font-medium text-accent-bright sm:text-xl">
              {frontmatter.tagline}
            </p>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-secondary">
              {frontmatter.summary}
            </p>

            {/* Links */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {hasDemo ? (
                frontmatter.demoUrl?.startsWith("/") ? (
                  <Link
                    href={frontmatter.demoUrl}
                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-[#061021] shadow-button transition-colors hover:bg-accent-bright"
                  >
                    Open Live Demo
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <a
                    href={frontmatter.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-[#061021] shadow-button transition-colors hover:bg-accent-bright"
                  >
                    Open Live Demo
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-border-subtle bg-surface/60 px-5 py-2.5 text-sm font-medium text-ink-muted">
                  Live Demo — See interactive builds
                </span>
              )}

              {hasGithub ? (
                <a
                  href={frontmatter.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-5 py-2.5 text-sm font-medium text-ink-primary transition-colors hover:border-accent/45 hover:bg-surface-hover"
                >
                  <Github className="h-4 w-4" />
                  View GitHub Repo
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-border-subtle bg-surface/60 px-5 py-2.5 text-sm font-medium text-ink-muted">
                  <Github className="h-4 w-4" />
                  GitHub Repo — Planned
                </span>
              )}
            </div>
          </header>

          {/* Snapshot metadata card */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="surface-card rounded-xl p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Role
              </p>
              <p className="mt-1.5 text-sm font-medium text-ink-primary">
                {frontmatter.role}
              </p>
            </div>
            <div className="surface-card rounded-xl p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Timeframe
              </p>
              <p className="mt-1.5 text-sm font-medium text-ink-primary">
                {frontmatter.timeframe}
              </p>
            </div>
            <div className="surface-card rounded-xl p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Status
              </p>
              <p className="mt-1.5 text-sm font-medium text-ink-primary">
                {frontmatter.status} ({frontmatter.ownership})
              </p>
            </div>
          </div>

          {/* Data / Credibility notice */}
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-accent/20 bg-accent-soft/60 px-5 py-3.5 text-xs leading-relaxed text-ink-secondary">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-bright" />
            <span>{frontmatter.dataNote}</span>
          </div>

          {/* Planned deliverables */}
          {frontmatter.deliverables && frontmatter.deliverables.length > 0 && (
            <div className="surface-card mt-8 rounded-2xl p-6 sm:p-7">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                Key Deliverables
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {frontmatter.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink-secondary"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Markdown body */}
          <article className="case-study-prose mt-10">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
          </article>

          {/* Bottom nav */}
          <div className="mt-14 border-t border-border-subtle pt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent-bright hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Featured Projects
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center rounded-xl border border-border-subtle bg-surface px-5 py-2.5 text-sm font-medium text-ink-primary transition-colors hover:border-accent/45 hover:bg-surface-hover"
            >
              Discuss this project
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

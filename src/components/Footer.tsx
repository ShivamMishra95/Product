import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle px-6 py-8 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-ink-muted sm:flex-row">
        <p>
          © {year} {siteConfig.name}. Built with Next.js &amp; Git-backed case studies.
        </p>
        <Link
          href="#top"
          className="inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-accent-bright"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" />
        </Link>
      </div>
    </footer>
  );
}

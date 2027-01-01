import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-canvas">
      <div className="surface-card rounded-2xl p-10 max-w-md w-full text-center">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent mb-3">
          404
        </p>
        <h1 className="text-2xl font-semibold text-ink-primary mb-3">
          Page not found
        </h1>
        <p className="text-sm text-ink-secondary mb-7">
          The page or case study you requested does not exist or may have moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-[#071021] hover:bg-accent-bright transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to portfolio
        </Link>
      </div>
    </main>
  );
}

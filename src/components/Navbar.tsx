"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/data/portfolio";

interface NavbarProps {
  /** When rendered on subpages like /work/[slug], anchor links point back to /#section */
  isHome?: boolean;
}

export function Navbar({ isHome = true }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = navLinks.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        } else if (window.scrollY < 160) {
          setActiveId("");
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [isHome]);

  const getHref = (href: string) => (isHome ? href : `/${href}`);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-canvas/85 backdrop-blur-md border-b border-border-subtle shadow-[0_8px_30px_-16px_rgba(0,0,0,0.8)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 lg:px-8">
        <Link
          href={isHome ? "#top" : "/"}
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3.5 focus-visible:outline-accent"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/35 bg-accent-soft font-mono text-sm font-semibold tracking-wider text-accent-bright transition-all duration-200 group-hover:border-accent/60 group-hover:bg-accent/20">
            {siteConfig.monogram}
          </span>
          <span className="text-sm font-semibold tracking-tight text-ink-primary transition-colors group-hover:text-white sm:text-[15px]">
            {siteConfig.name}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => {
            const isActive = isHome
              ? activeId === item.id
              : item.id === "work";
            return (
              <Link
                key={item.id}
                href={getHref(item.href)}
                className={`relative py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-ink-primary"
                    : "text-ink-muted hover:text-ink-primary"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-accent transition-transform duration-200 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Mobile hamburger button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface/90 text-ink-primary transition-colors hover:border-accent/40 hover:text-accent-bright md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu panel */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-border-subtle bg-canvas/95 backdrop-blur-lg md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
            {navLinks.map((item) => {
              const isActive = isHome
                ? activeId === item.id
                : item.id === "work";
              return (
                <Link
                  key={item.id}
                  href={getHref(item.href)}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-accent-soft text-accent-bright"
                      : "text-ink-secondary hover:bg-surface hover:text-ink-primary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

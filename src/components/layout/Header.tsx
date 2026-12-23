"use client";

import { motion, useReducedMotion } from "motion/react";
import { Menu, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SHOW_INSIGHTS, SITE_CONTACT } from "@/config/site";
import { MagneticLink } from "@/components/interactive/Magnetic";
import { siteContent } from "@/data/siteContent";
import { cn } from "@/lib/utils";

const baseNavItems = [
  { id: "services", label: "Services", href: "#services" },
  { id: "sectors", label: "Sectors", href: "#sectors" },
  { id: "approach", label: "Approach", href: "#approach" },
  { id: "about", label: "About", href: "#about" },
  { id: "training", label: "Training", href: "#training" },
];

const navItems = SHOW_INSIGHTS
  ? [...baseNavItems, { id: "insights", label: "Insights", href: "#insights" }]
  : baseNavItems;

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const reducedMotion = Boolean(useReducedMotion());
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const headerContainerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const bookingUrl = SITE_CONTACT.bookingUrl;

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = !isHome || window.scrollY > 80;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));

      if (!isHome) {
        return;
      }

      const scrollMarker = window.scrollY + window.innerHeight * 0.35;
      let currentActive = "";

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (scrollMarker >= top && scrollMarker < bottom) {
          currentActive = item.id;
          break;
        }
      }

      if (!currentActive && window.scrollY < 280) {
        currentActive = "";
      }

      setActiveSection((prev) => (prev === currentActive ? prev : currentActive));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (
        headerContainerRef.current &&
        !headerContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  const resolveHref = (anchorHref: string) =>
    isHome ? anchorHref : `/${anchorHref}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-2.5 pt-3.5 sm:px-6 lg:px-10">
      <div ref={headerContainerRef} className="relative mx-auto w-full max-w-[1320px]">
        <div
          className={cn(
            "flex min-h-14 items-center justify-between gap-2 rounded-full px-2 py-1.5 transition-all duration-300 sm:min-h-16 sm:px-3",
            isScrolled
              ? "glass-nav-pill"
              : "bg-transparent"
          )}
        >
          {/* Left cluster: Hamburger drawer button + Brand wordmark */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors",
                isScrolled
                  ? "border-white/15 bg-white/10 text-white shadow-sm hover:border-white/30 hover:bg-white/15"
                  : "border-white/25 bg-white text-[#0f1736] shadow-md hover:bg-[#eef2ff]"
              )}
            >
              {menuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <Link
              href={resolveHref("#top")}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-11 items-center gap-2 rounded-full pr-1 text-[0.95rem] font-semibold tracking-tight text-white transition-colors hover:text-[#c7d6ff] sm:text-lg"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[0.62rem] font-bold tracking-[0.06em]",
                  isScrolled
                    ? "border-white/25 bg-white/10 text-white"
                    : "border-white/35 bg-white/15 text-white"
                )}
              >
                CB
              </span>
              <span className="whitespace-nowrap">CloudBridge</span>
            </Link>
          </div>

          {/* Center frosted navigation pill (desktop) */}
          <nav
            aria-label="Primary Navigation"
            className={cn(
              "hidden rounded-full px-5 py-1 transition-all duration-300 lg:block",
              isScrolled
                ? "border border-white/12 bg-white/[0.06]"
                : "glass-nav-hero-pill"
            )}
          >
            <ul className="flex items-center gap-6">
              {navItems.map((item) => {
                const isActive =
                  (isHome && activeSection === item.id) ||
                  (!isHome && pathname.startsWith(`/${item.id}`));

                return (
                  <li key={item.label} className="relative">
                    <Link
                      href={resolveHref(item.href)}
                      className={cn(
                        "relative inline-flex min-h-10 items-center rounded-sm px-1 text-sm font-medium transition-colors duration-200",
                        isScrolled
                          ? isActive
                            ? "text-white"
                            : "text-white/80 hover:text-white"
                          : isActive
                            ? "text-[#17469e]"
                            : "text-[#0f1736]/85 hover:text-[#17469e]"
                      )}
                    >
                      {item.label}
                      {isActive ? (
                        <motion.span
                          layoutId={reducedMotion ? undefined : "header-active-underline"}
                          aria-hidden="true"
                          transition={
                            reducedMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 380, damping: 32 }
                          }
                          className={cn(
                            "absolute bottom-1 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full",
                            isScrolled ? "bg-[#7d98ff]" : "bg-[#4b6eff]"
                          )}
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right dark obsidian CTA pill */}
          <div className="flex shrink-0 items-center">
            <MagneticLink
              href={bookingUrl || resolveHref("#contact")}
              target={bookingUrl ? "_blank" : undefined}
              rel={bookingUrl ? "noopener noreferrer" : undefined}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-[#111318] px-3 py-2 text-[0.68rem] font-semibold text-white shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1e263d] sm:px-5 sm:text-sm"
            >
              <Sparkles className="hidden h-3.5 w-3.5 text-[#7d98ff] sm:inline" aria-hidden="true" />
              <span>{siteContent.hero.primaryCta}</span>
            </MagneticLink>
          </div>
        </div>

        {/* Navigation drawer dropdown (works on mobile AND desktop hamburger) */}
        <div
          id="mobile-navigation"
          role="navigation"
          aria-label="Site Directory Menu"
          aria-hidden={!menuOpen}
          className={cn(
            "glass-nav-pill absolute left-0 top-[calc(100%+0.75rem)] w-full max-w-sm rounded-3xl p-4 transition-all duration-300",
            menuOpen
              ? "visible translate-y-0 opacity-100"
              : "pointer-events-none invisible -translate-y-2 opacity-0"
          )}
        >
          <p className="px-3 pb-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/60">
            Navigate CloudBridge
          </p>
          <ul className="grid gap-1">
            {navItems.map((item) => {
              const isActive =
                (isHome && activeSection === item.id) ||
                (!isHome && pathname.startsWith(`/${item.id}`));

              return (
                <li key={item.label}>
                  <Link
                    href={resolveHref(item.href)}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex min-h-11 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-white/15 text-white"
                        : "text-white/85 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-1.5 w-1.5 shrink-0 rounded-full",
                        isActive ? "bg-[#7d98ff]" : "bg-white/30"
                      )}
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href={resolveHref("#engagements")}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/30" />
                <span>Engagements</span>
              </Link>
            </li>
            <li>
              <Link
                href={resolveHref("#contact")}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/30" />
                <span>Contact</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}

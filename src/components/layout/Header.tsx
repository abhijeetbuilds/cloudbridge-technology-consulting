"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SHOW_INSIGHTS, SITE_CONTACT } from "@/config/site";
import { MagneticLink } from "@/components/interactive/Magnetic";
import { GlassSurface } from "@/components/ui/GlassSurface";
import { siteContent } from "@/data/siteContent";
import { cn } from "@/lib/utils";

const baseNavItems = [
  { id: "services", label: "Services", href: "#services" },
  { id: "sectors", label: "Sectors", href: "#sectors" },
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
  const [activeSection, setActiveSection] = useState<string>("");

  const headerContainerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const bookingUrl = SITE_CONTACT.bookingUrl;

  useEffect(() => {
    if (!isHome) {
      return;
    }

    const sectionIds = navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) {
      return;
    }

    const handleScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.35;
      let currentActive = "";

      for (const el of elements) {
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (scrollMarker >= top && scrollMarker < bottom) {
          currentActive = el.id;
          break;
        }
      }

      if (!currentActive && window.scrollY < 320) {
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
    <header className="fixed inset-x-0 top-0 z-50 px-2.5 pt-4 sm:px-6 lg:px-10">
      <div ref={headerContainerRef} className="relative mx-auto w-full max-w-[1160px]">
        <GlassSurface
          tone="dark"
          className="flex min-h-14 items-center justify-between gap-1.5 rounded-full border border-white/12 bg-[#090a0c]/85 px-2 text-[#f5f3ef] sm:min-h-16 sm:gap-4 sm:px-4"
        >
          <Link
            href={resolveHref("#top")}
            className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-full pl-0.5 text-[0.8125rem] font-semibold tracking-wide text-[#f5f3ef] transition-colors hover:text-[#d8c3a5] sm:gap-2.5 sm:pl-1 sm:text-base"
            onClick={() => setMenuOpen(false)}
          >
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#d8c3a5]/45 bg-[#14171b] text-[0.6rem] font-semibold tracking-[0.08em] text-[#d8c3a5] sm:h-9 sm:w-9 sm:text-[0.65rem]"
            >
              CB
            </span>
            <span className="whitespace-nowrap">CloudBridge</span>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navItems.map((item) => {
                const isActive =
                  (isHome && activeSection === item.id) ||
                  (!isHome && pathname.startsWith(`/${item.id}`));

                return (
                  <li key={item.label} className="relative py-1">
                    <Link
                      href={resolveHref(item.href)}
                      className={cn(
                        "relative inline-flex min-h-11 items-center rounded-sm px-1 text-sm font-medium transition-colors duration-300",
                        isActive
                          ? "text-[#d8c3a5]"
                          : "text-[#f5f3ef]/80 hover:text-[#f5f3ef]"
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
                              : { type: "spring", stiffness: 360, damping: 30 }
                          }
                          className="absolute bottom-1.5 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-[#d8c3a5]"
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <MagneticLink
              href={bookingUrl || resolveHref("#contact")}
              target={bookingUrl ? "_blank" : undefined}
              rel={bookingUrl ? "noopener noreferrer" : undefined}
              className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full border border-[#e5d2b5]/65 bg-[#d8c3a5] px-2.5 text-[0.625rem] font-semibold text-[#090a0c] shadow-[0_6px_20px_rgba(216,195,165,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e5d2b5] sm:px-5 sm:text-sm"
            >
              {siteContent.hero.primaryCta}
            </MagneticLink>
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#14171b]/80 text-[#f5f3ef] transition-colors hover:border-[#d8c3a5]/45 hover:text-[#d8c3a5] lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="relative block h-3.5 w-4" aria-hidden="true">
                <span
                  className={cn(
                    "absolute left-0 top-0 block h-[2px] w-4 bg-current transition-transform duration-300",
                    menuOpen && "translate-y-[6px] rotate-45"
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-[6px] block h-[2px] w-4 bg-current transition-opacity duration-300",
                    menuOpen ? "opacity-0" : "opacity-100"
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-3 block h-[2px] w-4 bg-current transition-transform duration-300",
                    menuOpen && "-translate-y-[6px] -rotate-45"
                  )}
                />
              </span>
            </button>
          </div>
        </GlassSurface>

        <GlassSurface
          tone="dark"
          id="mobile-navigation"
          role="navigation"
          aria-label="Mobile Navigation"
          aria-hidden={!menuOpen}
          className={cn(
            "absolute left-0 right-0 top-[calc(100%+0.75rem)] rounded-3xl border border-white/12 bg-[#090a0c]/92 p-3 transition-all duration-300 lg:hidden",
            menuOpen
              ? "visible translate-y-0 opacity-100"
              : "pointer-events-none invisible -translate-y-2 opacity-0"
          )}
        >
          <ul className="grid gap-1.5">
            {navItems.map((item) => {
              const isActive =
                (isHome && activeSection === item.id) ||
                (!isHome && pathname.startsWith(`/${item.id}`));

              return (
                <li key={item.label}>
                  <Link
                    href={resolveHref(item.href)}
                    tabIndex={menuOpen ? 0 : -1}
                    className={cn(
                      "flex min-h-12 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-[#d8c3a5]/14 text-[#d8c3a5]"
                        : "text-[#f5f3ef]/85 hover:bg-white/5 hover:text-[#d8c3a5]"
                    )}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-1.5 w-1.5 shrink-0 rounded-full transition-colors",
                        isActive ? "bg-[#d8c3a5]" : "bg-[#d8c3a5]/35"
                      )}
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </GlassSurface>
      </div>
    </header>
  );
}

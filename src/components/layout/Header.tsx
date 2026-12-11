"use client";

import { useState } from "react";
import { SHOW_INSIGHTS } from "@/config/site";
import { MagneticLink } from "@/components/interactive/Magnetic";
import { GlassSurface } from "@/components/ui/GlassSurface";
import { SITE_CONTACT } from "@/config/site";
import { siteContent } from "@/data/siteContent";

const baseNavItems = [
  { label: "Services", href: "#services" },
  { label: "Sectors", href: "#sectors" },
  { label: "About", href: "#about" },
  { label: "Training", href: "#training" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const bookingUrl = SITE_CONTACT.bookingUrl;
  const navItems = SHOW_INSIGHTS
    ? [...baseNavItems, { label: "Insights", href: "#insights" }]
    : baseNavItems;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-4 sm:px-6 lg:px-10">
      <div className="relative mx-auto w-full max-w-[1120px]">
        <GlassSurface
          tone="dark"
          className="flex min-h-16 items-center justify-between gap-2 rounded-full px-2.5 text-white sm:gap-4 sm:px-4"
        >
          <a
            href="#top"
            className="flex min-w-0 items-center gap-2.5 rounded-full pl-1 text-sm font-semibold tracking-wide text-white transition-colors hover:text-accent sm:text-base"
            onClick={() => setMenuOpen(false)}
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[0.65rem] text-accent sm:h-9 sm:w-9"
            >
              CB
            </span>
            <span className="truncate">CloudBridge</span>
          </a>

          <nav aria-label="Primary Navigation" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="rounded-sm text-sm font-medium text-white/85 transition-colors duration-300 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <MagneticLink
              href={bookingUrl || "#contact"}
              target={bookingUrl ? "_blank" : undefined}
              rel={bookingUrl ? "noopener noreferrer" : undefined}
              className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-full bg-white px-3 text-[0.68rem] font-semibold text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/95 sm:min-h-11 sm:px-4 sm:text-sm"
            >
              {siteContent.hero.primaryCta}
            </MagneticLink>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-white/30 hover:bg-white/10 lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="relative block h-3.5 w-4" aria-hidden="true">
                <span
                  className={`absolute left-0 top-0 block h-[2px] w-4 bg-current transition-transform ${
                    menuOpen ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[6px] block h-[2px] w-4 bg-current transition-opacity ${
                    menuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 top-3 block h-[2px] w-4 bg-current transition-transform ${
                    menuOpen ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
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
          className={`absolute left-0 right-0 top-[calc(100%+0.75rem)] rounded-3xl p-3 transition-all lg:hidden ${
            menuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
          }`}
        >
          <ul className="grid gap-1">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="block rounded-2xl px-4 py-3 text-sm font-medium text-white/85 transition-colors hover:bg-white/5 hover:text-accent"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </GlassSurface>
      </div>
    </header>
  );
}

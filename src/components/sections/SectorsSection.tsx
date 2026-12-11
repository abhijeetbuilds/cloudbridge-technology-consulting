"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Building2, HeartPulse, Landmark } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { HeadingReveal } from "@/components/sections/HeadingReveal";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
import { frameworksWeUse, sectors } from "@/data/sectors";

const sectorIcons = {
  landmark: Landmark,
  building: Building2,
  "heart-pulse": HeartPulse,
};

const panelGlows = [
  "bg-[radial-gradient(circle_at_22%_16%,rgba(216,195,165,0.2),rgba(216,195,165,0)_58%)]",
  "bg-[radial-gradient(circle_at_80%_22%,rgba(216,195,165,0.18),rgba(216,195,165,0)_58%)]",
  "bg-[radial-gradient(circle_at_44%_88%,rgba(216,195,165,0.18),rgba(216,195,165,0)_64%)]",
];

export function SectorsSection() {
  const reducedMotion = useReducedMotion();
  const [activeDesktopIndex, setActiveDesktopIndex] = useState(0);
  const [openMobileIndex, setOpenMobileIndex] = useState(0);

  return (
    <section
      id="sectors"
      aria-labelledby="sectors-heading"
      data-nav-theme="light"
      className="scroll-mt-28 border-y border-[rgba(20,17,13,0.10)] bg-bg-alt py-28 sm:py-32 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-12">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-accent">Sectors</p>
          <HeadingReveal>
            <h2 id="sectors-heading" className="text-4xl text-text sm:text-5xl lg:text-6xl">
              Sectors we serve
            </h2>
          </HeadingReveal>
        </div>

        <div className="mt-16 hidden gap-3 lg:flex">
          {sectors.map((sector, index) => {
            const Icon = sectorIcons[sector.icon];
            const isActive = index === activeDesktopIndex;

            return (
              <motion.article
                key={sector.name}
                data-spotlight
                className={`group relative flex h-[520px] min-w-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0d0c0a] p-7 text-white outline-offset-4 ${panelGlows[index % panelGlows.length]}`}
                animate={{ flexGrow: isActive ? 2 : 1 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 220, damping: 30, mass: 0.9 }
                }
                onMouseEnter={() => setActiveDesktopIndex(index)}
                onFocus={() => setActiveDesktopIndex(index)}
                tabIndex={0}
                role="button"
                aria-pressed={isActive}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActiveDesktopIndex(index);
                  }
                }}
              >
                <span aria-hidden="true" className="font-serif text-[4rem] leading-none text-accent/25">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Icon className="mt-6 h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-6 font-serif text-[clamp(1.7rem,2.4vw,2.7rem)] leading-[1.05]">
                  {sector.name}
                </h3>
                {sector.description ? (
                  <p className="mt-4 text-sm leading-7 text-white/75">{sector.description}</p>
                ) : null}

                <AnimatePresence initial={false}>
                  {isActive ? (
                    <motion.div
                      key={`${sector.name}-expanded`}
                      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                      transition={reducedMotion ? { duration: 0 } : { duration: 0.28, ease: "easeOut" }}
                      className="mt-5"
                    >
                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent/95">
                        What we help with
                      </p>
                      <ul className="mt-3 space-y-2">
                        {sector.helpWith.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm leading-6 text-white/78">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                    </motion.div>
                  ) : null}
                </AnimatePresence>

                <Link
                  href={`/sectors/${sector.id}`}
                  className="mt-auto inline-flex rounded-sm pt-8 text-sm font-medium text-accent transition-colors hover:text-white"
                >
                  Explore approach →
                </Link>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12 space-y-3 lg:hidden">
          {sectors.map((sector, index) => {
            const Icon = sectorIcons[sector.icon];
            const isOpen = openMobileIndex === index;

            return (
              <RevealOnScroll key={sector.name}>
                <article className={`overflow-hidden rounded-2xl border border-white/10 bg-[#0d0c0a] px-5 py-5 text-white ${panelGlows[index % panelGlows.length]}`}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`sector-mobile-panel-${index}`}
                      onClick={() => setOpenMobileIndex((current) => (current === index ? -1 : index))}
                      className="flex w-full items-center gap-3 text-left"
                    >
                      <span className="font-serif text-2xl text-accent/65">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <Icon className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden="true" />
                      <span className="font-serif text-[1.7rem] leading-tight">{sector.name}</span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={`sector-mobile-panel-${index}`}
                        key={`${sector.name}-mobile`}
                        initial={reducedMotion ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={reducedMotion ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
                        transition={reducedMotion ? { duration: 0 } : { duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        {sector.description ? (
                          <p className="mt-4 text-sm leading-7 text-white/75">{sector.description}</p>
                        ) : null}
                        <p className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-accent/95">
                          What we help with
                        </p>
                        <ul className="mt-3 space-y-2">
                          {sector.helpWith.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-sm leading-6 text-white/78">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <Link
                          href={`/sectors/${sector.id}`}
                          className="mt-5 inline-flex rounded-sm text-sm font-medium text-accent transition-colors hover:text-white"
                        >
                          Explore approach →
                        </Link>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>

        <p className="mt-10 border-t border-[rgba(20,17,13,0.10)] pt-5 text-sm leading-7 text-text-soft">
          <span className="font-medium text-text">Frameworks we use:</span>{" "}
          {frameworksWeUse.join(" · ")}
        </p>
      </div>
    </section>
  );
}

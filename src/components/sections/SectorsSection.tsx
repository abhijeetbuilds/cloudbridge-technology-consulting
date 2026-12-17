"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Building2, HeartPulse, Landmark } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { HeadingReveal } from "@/components/sections/HeadingReveal";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
import { MovingFrame } from "@/components/ui/MovingFrame";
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
  const reducedMotion = Boolean(useReducedMotion());
  const [activeDesktopIndex, setActiveDesktopIndex] = useState(0);
  const [openMobileIndex, setOpenMobileIndex] = useState(0);

  return (
    <section
      id="sectors"
      aria-labelledby="sectors-heading"
      data-nav-theme="light"
      className="scroll-mt-28 border-y border-[rgba(20,17,13,0.10)] bg-[#f2efe9] py-28 sm:py-32 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-12">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-[#7a5f2e]">
            Sectors
          </p>
          <HeadingReveal>
            <h2 id="sectors-heading" className="text-4xl text-[#14110d] [text-wrap:balance] sm:text-5xl lg:text-6xl">
              Sectors we serve
            </h2>
          </HeadingReveal>
        </div>

        <div className="mt-16 hidden gap-4 lg:flex">
          {sectors.map((sector, index) => {
            const Icon = sectorIcons[sector.icon];
            const isActive = index === activeDesktopIndex;

            return (
              <motion.article
                key={sector.name}
                className="min-w-0 flex-1"
                animate={{ flexGrow: isActive ? 2 : 1 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 220, damping: 30, mass: 0.9 }
                }
                onMouseEnter={() => setActiveDesktopIndex(index)}
              >
                <MovingFrame
                  tone="dark"
                  tilt3d
                  maxTilt={2.6}
                  showBeam={isActive}
                  showBrackets
                  spotlight
                  active={isActive}
                  frameLabel={`0${index + 1} // SECTOR`}
                  className="h-[530px]"
                  innerClassName={`flex flex-col bg-[#090a0c] p-7 text-[#f5f3ef] ${panelGlows[index % panelGlows.length]}`}
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveDesktopIndex(index)}
                    onFocus={() => setActiveDesktopIndex(index)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setActiveDesktopIndex(index);
                      }
                    }}
                    className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8c3a5]"
                  >
                    <span
                      aria-hidden="true"
                      className="block font-serif text-[4rem] leading-none text-[#d8c3a5]/25 transition-colors group-hover:text-[#d8c3a5]/45"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon className="mt-6 h-5 w-5 text-[#d8c3a5]" strokeWidth={1.5} aria-hidden="true" />
                    <h3 className="mt-5 font-serif text-[clamp(1.7rem,2.4vw,2.65rem)] leading-[1.05] text-[#f5f3ef]">
                      {sector.name}
                    </h3>
                  </button>

                  {sector.description ? (
                    <p className="mt-4 text-sm leading-7 text-[#f5f3ef]/75">{sector.description}</p>
                  ) : null}

                  <AnimatePresence initial={false}>
                    {isActive ? (
                      <motion.div
                        key={`${sector.name}-expanded`}
                        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                        transition={reducedMotion ? { duration: 0 } : { duration: 0.28, ease: "easeOut" }}
                        className="mt-5"
                      >
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#d8c3a5]">
                          What we help with
                        </p>
                        <ul className="mt-3 space-y-2">
                          {sector.helpWith.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-[#f5f3ef]/80">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d8c3a5]/75" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                    <Link
                      href={`/sectors/${sector.id}`}
                      className="inline-flex min-h-11 items-center whitespace-nowrap rounded-sm text-sm font-medium text-[#d8c3a5] transition-colors hover:text-[#f5f3ef]"
                    >
                      Explore approach →
                    </Link>
                    {isActive ? (
                      <span className="text-right text-[0.65rem] uppercase tracking-[0.16em] text-[#a6a6a6]">
                        {sector.startingPoint}
                      </span>
                    ) : null}
                  </div>
                </MovingFrame>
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
                <MovingFrame
                  tone="dark"
                  tilt3d={false}
                  showBeam={isOpen}
                  showBrackets
                  active={isOpen}
                  innerClassName={`bg-[#090a0c] px-5 py-5 text-[#f5f3ef] ${panelGlows[index % panelGlows.length]}`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`sector-mobile-panel-${index}`}
                      onClick={() => setOpenMobileIndex((current) => (current === index ? -1 : index))}
                      className="flex min-h-12 w-full items-center gap-3 text-left"
                    >
                      <span className="font-serif text-2xl text-[#d8c3a5]/70">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <Icon className="h-5 w-5 text-[#d8c3a5]" strokeWidth={1.5} aria-hidden="true" />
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
                          <p className="mt-4 text-sm leading-7 text-[#f5f3ef]/75">{sector.description}</p>
                        ) : null}
                        <p className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-[#d8c3a5]">
                          What we help with
                        </p>
                        <ul className="mt-3 space-y-2">
                          {sector.helpWith.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-sm leading-6 text-[#f5f3ef]/80">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d8c3a5]/75" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <Link
                          href={`/sectors/${sector.id}`}
                          className="mt-5 inline-flex min-h-11 items-center rounded-sm text-sm font-medium text-[#d8c3a5] transition-colors hover:text-[#f5f3ef]"
                        >
                          Explore approach →
                        </Link>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </MovingFrame>
              </RevealOnScroll>
            );
          })}
        </div>

        <p className="mt-10 border-t border-[rgba(20,17,13,0.10)] pt-5 text-sm leading-7 text-[#5a5249]">
          <span className="font-medium text-[#14110d]">Frameworks we use:</span>{" "}
          {frameworksWeUse.join(" · ")}
        </p>
      </div>
    </section>
  );
}

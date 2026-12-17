"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { BlurFade } from "@/components/effects/BlurFade";
import { HeadingReveal } from "@/components/sections/HeadingReveal";
import { SHOW_PLANNED } from "@/config/site";
import { trainingContent } from "@/data/training";

export function TrainingSection() {
  const reducedMotion = Boolean(useReducedMotion());
  const [hoveredTrack, setHoveredTrack] = useState<number>(0);

  return (
    <section
      id="training"
      aria-labelledby="training-heading"
      data-nav-theme="light"
      className="scroll-mt-28 border-y border-[rgba(20,17,13,0.10)] bg-[#faf9f7] py-28 sm:py-32 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.65fr)] lg:items-end">
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-[#7a5f2e]">
              Capability building
            </p>
            <HeadingReveal>
              <h2 id="training-heading" className="text-4xl text-[#14110d] [text-wrap:balance] sm:text-5xl lg:text-6xl">
                {trainingContent.heading}
              </h2>
            </HeadingReveal>
          </div>
          <p className="max-w-xl text-sm leading-7 text-[#5a5249] lg:pb-1">
            {trainingContent.intro}
          </p>
        </div>

        <div className="mt-16 border-t border-[rgba(20,17,13,0.12)]">
          {trainingContent.tracks.map((track, index) => {
            const isHighlighted = hoveredTrack === index;
            return (
              <BlurFade key={track.name} delay={index * 0.05}>
                <article
                  onMouseEnter={() => setHoveredTrack(index)}
                  onFocus={() => setHoveredTrack(index)}
                  className="relative grid grid-cols-1 gap-5 border-b border-[rgba(20,17,13,0.12)] px-4 py-8 lg:grid-cols-[3rem_minmax(0,0.8fr)_minmax(0,0.9fr)_minmax(0,1.2fr)] lg:px-5 lg:py-10"
                >
                  {isHighlighted ? (
                    <motion.span
                      layoutId={reducedMotion ? undefined : "training-active-rail"}
                      aria-hidden="true"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 300, damping: 30 }
                      }
                      className="pointer-events-none absolute inset-y-1.5 left-0 right-0 rounded-2xl border border-[rgba(122,95,46,0.22)] bg-white/80 shadow-[0_8px_28px_rgba(20,17,13,0.04)]"
                    />
                  ) : null}

                  <span className="relative z-10 font-serif text-xl text-[#7a5f2e]">0{index + 1}</span>
                  <h3 className="relative z-10 text-3xl leading-tight text-[#14110d]">{track.name}</h3>
                  <p className="relative z-10 text-xs leading-6 text-[#5a5249]">
                    <span className="block font-medium uppercase tracking-[0.12em] text-[#14110d]">
                      Audience
                    </span>
                    {track.audience}
                  </p>
                  <p className="relative z-10 text-sm leading-7 text-[#5a5249]">{track.outcome}</p>
                </article>
              </BlurFade>
            );
          })}
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)]">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7a5f2e]">Programs</p>
            <div className="mt-6 divide-y divide-[rgba(20,17,13,0.10)] border-y border-[rgba(20,17,13,0.10)]">
              {trainingContent.programs.map((program) => (
                <div key={program.name} className="grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:gap-8">
                  <h3 className="font-serif text-2xl text-[#14110d]">{program.name}</h3>
                  <p className="text-sm text-[#5a5249] sm:text-right">{program.format}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:border-l lg:border-[rgba(20,17,13,0.10)] lg:pl-12">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7a5f2e]">
              Delivered as
            </p>
            <ul className="mt-6 space-y-4">
              {trainingContent.deliveredAs.map((item) => (
                <li key={item} className="border-b border-[rgba(20,17,13,0.10)] pb-4 text-sm leading-7 text-[#5a5249]">
                  {item}
                </li>
              ))}
            </ul>

            {SHOW_PLANNED ? (
              <div className="mt-10">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7a5f2e]">
                  Planned
                </p>
                <ul className="mt-5 space-y-4">
                  {trainingContent.planned.map((item) => (
                    <li key={item.name} className="text-sm leading-7 text-[#5a5249]">
                      <span className="mr-2 rounded-full border border-[#7a5f2e]/35 px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.12em] text-[#7a5f2e]">
                        Planned
                      </span>
                      {item.name} — {item.target}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <a
              href="#contact"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent("contact:prefill-need", { detail: "training" })
                )
              }
              className="mt-10 inline-flex min-h-11 items-center rounded-sm text-sm font-medium text-[#7a5f2e] transition-colors hover:text-[#14110d]"
            >
              Book a free consultation →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

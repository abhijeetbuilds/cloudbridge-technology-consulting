"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import SplitText from "@/components/SplitText";
import { Badge } from "@/components/ui/Badge";
import { SHOW_PLANNED } from "@/config/site";
import { trainingContent } from "@/data/training";

export function TrainingSection() {
  const reducedMotion = Boolean(useReducedMotion());
  const [hoveredTrack, setHoveredTrack] = useState<number>(0);

  return (
    <section
      id="training"
      aria-labelledby="training-heading"
      className="scroll-mt-24 bg-[#eceff8] py-12 text-[#0f1736] sm:py-16"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Asymmetric Bento 2-Card Row: Tracks (Left) + Programs & Delivery (Right) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <div>
            <div className="h-full rounded-2xl border border-[#0f1736]/8 bg-white p-7 shadow-[0_14px_38px_rgba(15,23,54,0.06)] sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <Badge variant="indigo">Training Tracks</Badge>
                  <h2 id="training-heading" className="mt-4 text-3xl font-medium text-[#0f1736] sm:text-4xl">
                    <SplitText
                      tag="span"
                      text={trainingContent.heading}
                      splitType="words"
                      effect="rise"
                      mask
                      delay={45}
                      duration={0.68}
                    />
                  </h2>
                </div>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#4a5574]">
                {trainingContent.intro}
              </p>

              <div className="mt-7 divide-y divide-[#e7ebf4] border-y border-[#e7ebf4]">
                {trainingContent.tracks.map((track, index) => {
                  const isHighlighted = hoveredTrack === index;
                  return (
                    <article
                      key={track.name}
                      onMouseEnter={() => setHoveredTrack(index)}
                      onFocus={() => setHoveredTrack(index)}
                      className="relative grid grid-cols-1 gap-3 px-3 py-5 sm:grid-cols-[2.5rem_minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-5"
                    >
                      {isHighlighted ? (
                        <motion.span
                          layoutId={reducedMotion ? undefined : "training-active-rail"}
                          aria-hidden="true"
                          transition={
                            reducedMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 320, damping: 30 }
                          }
                          className="pointer-events-none absolute inset-y-1 left-0 right-0 rounded-xl border border-[#4b6eff]/25 bg-[#f6f8fe]"
                        />
                      ) : null}

                      <span className="relative z-10 font-display text-base font-semibold text-[#4b6eff]">
                        0{index + 1}
                      </span>
                      <div className="relative z-10">
                        <h3 className="text-lg font-semibold text-[#0f1736]">{track.name}</h3>
                        <p className="mt-1 text-xs text-[#4a5574]">{track.audience}</p>
                      </div>
                      <p className="relative z-10 text-sm leading-6 text-[#4a5574]">
                        {track.outcome}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#0f1736]/8 bg-white p-7 shadow-[0_14px_38px_rgba(15,23,54,0.06)] sm:p-9">
              <div>
                <Badge variant="indigo">Programs &amp; Formats</Badge>
                <div className="mt-6 divide-y divide-[#e7ebf4] border-y border-[#e7ebf4]">
                  {trainingContent.programs.map((program) => (
                    <div key={program.name} className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                      <h3 className="text-sm font-semibold text-[#0f1736]">{program.name}</h3>
                      <p className="text-xs text-[#4a5574] sm:text-right">{program.format}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1e185c]">
                    Delivered as
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {trainingContent.deliveredAs.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-[#4a5574]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4b6eff]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {SHOW_PLANNED ? (
                  <div className="mt-7 border-t border-[#e7ebf4] pt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1e185c]">
                      Planned
                    </p>
                    <ul className="mt-3 space-y-2">
                      {trainingContent.planned.map((item) => (
                        <li key={item.name} className="text-xs leading-6 text-[#4a5574]">
                          <span className="mr-2 rounded bg-[#eef2ff] px-1.5 py-0.5 font-semibold text-[#4b6eff]">
                            Planned
                          </span>
                          {item.name} — {item.target}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>

              <div className="mt-8 border-t border-[#e7ebf4] pt-5">
                <a
                  href="#contact"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("contact:prefill-need", { detail: "training" })
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e185c] underline decoration-[#1e185c]/40 underline-offset-4 transition-colors hover:text-[#4b6eff] hover:decoration-[#4b6eff]"
                >
                  <span>Book a free consultation</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

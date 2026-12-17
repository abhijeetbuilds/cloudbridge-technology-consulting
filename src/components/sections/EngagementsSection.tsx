"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { BlurFade } from "@/components/effects/BlurFade";
import { HeadingReveal } from "@/components/sections/HeadingReveal";
import { engagements } from "@/data/engagements";

function getNeedForEngagement(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes("cloud")) return "cloud-migration";
  if (lower.includes("ai")) return "ai-adoption";
  if (lower.includes("modernization")) return "modernization-assessment";
  return "other";
}

export function EngagementsSection() {
  const reducedMotion = Boolean(useReducedMotion());
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);

  const handleEngagementCta = (name: string) => {
    window.dispatchEvent(
      new CustomEvent("contact:prefill-context", {
        detail: {
          need: getNeedForEngagement(name),
          messageHint: `Interested in ${name}.`,
        },
      })
    );
  };

  return (
    <section
      id="engagements"
      aria-labelledby="engagements-heading"
      data-nav-theme="light"
      className="scroll-mt-28 bg-[#f2efe9] py-28 sm:py-32 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-12">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-[#7a5f2e]">
            Engagements
          </p>
          <HeadingReveal>
            <h2 id="engagements-heading" className="text-4xl text-[#14110d] [text-wrap:balance] sm:text-5xl lg:text-6xl">
              How we engage
            </h2>
          </HeadingReveal>
        </div>

        <div className="mt-16 border-t border-[rgba(20,17,13,0.12)]">
          {engagements.map((engagement, index) => {
            const isHighlighted = hoveredIndex === index;
            return (
              <BlurFade key={engagement.name} delay={index * 0.06}>
                <article
                  onMouseEnter={() => setHoveredIndex(index)}
                  onFocus={() => setHoveredIndex(index)}
                  className="group relative grid grid-cols-1 gap-8 border-b border-[rgba(20,17,13,0.12)] px-4 py-10 transition-colors md:grid-cols-[4rem_minmax(0,0.85fr)_minmax(0,1.15fr)] lg:px-6 lg:py-14"
                >
                  {isHighlighted ? (
                    <motion.span
                      layoutId={reducedMotion ? undefined : "engagement-active-rail"}
                      aria-hidden="true"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 280, damping: 30 }
                      }
                      className="pointer-events-none absolute inset-y-2 left-0 right-0 rounded-2xl border border-[rgba(122,95,46,0.22)] bg-white/65 shadow-[0_10px_32px_rgba(20,17,13,0.05)]"
                    />
                  ) : null}

                  <span className="relative z-10 font-serif text-3xl text-[#7a5f2e]">
                    0{index + 1}
                  </span>
                  <div className="relative z-10">
                    <h3 className="text-3xl leading-tight text-[#14110d] sm:text-4xl">
                      {engagement.name}
                    </h3>
                    <p className="mt-4 text-xs font-medium uppercase tracking-[0.16em] text-[#7a5f2e]">
                      {engagement.duration}
                    </p>
                  </div>
                  <div className="relative z-10">
                    <ul className="space-y-3">
                      {engagement.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 border-b border-[rgba(20,17,13,0.08)] pb-3 text-sm leading-6 text-[#5a5249]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7a5f2e]/75" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#contact"
                      onClick={() => handleEngagementCta(engagement.name)}
                      className="mt-6 inline-flex min-h-11 items-center rounded-sm text-sm font-medium text-[#7a5f2e] transition-colors hover:text-[#14110d]"
                    >
                      Talk to us →
                    </a>
                  </div>
                </article>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}

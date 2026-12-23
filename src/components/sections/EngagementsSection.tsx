"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import SplitText from "@/components/SplitText";
import { MovingFrame } from "@/components/ui/MovingFrame";
import {
  AiEngineeringVisual,
  CloudMigrationVisual,
  ModernizationVisual,
  QualityEngineeringVisual,
  SecurityIdentityVisual,
} from "@/components/visuals/ServiceVisuals";
import { engagements } from "@/data/engagements";
import { cn } from "@/lib/utils";

const engagementVisuals = [
  ModernizationVisual,
  CloudMigrationVisual,
  AiEngineeringVisual,
  QualityEngineeringVisual,
  SecurityIdentityVisual,
] as const;

const engagementLabels = [
  "DISCOVERY // 01",
  "CLOUD // 02",
  "AI PILOT // 03",
  "QUALITY // 04",
  "SECURITY // 05",
] as const;

const engagementImages: Record<string, { src: string; alt: string }> = {
  "Modernization Assessment": {
    src: "/images/engagements/modernization-assessment.jpg",
    alt: "Untangling frosted glass knot with glowing amber roadmap thread representing Modernization Assessment",
  },
  "Cloud Readiness Assessment": {
    src: "/images/engagements/cloud-readiness-assessment.jpg",
    alt: "Ascending crystalline glass spheres moving along a frosted wave into an elevated sphere with an amber node representing Cloud Readiness Assessment",
  },
  "AI Copilot Knowledge Base Pilot (RAG + MCP)": {
    src: "/images/engagements/ai-copilot-knowledge-base-pilot.jpg",
    alt: "Translucent layered glass core orbited by connected nodes and a glowing amber ring representing AI Copilot Knowledge Base Pilot (RAG + MCP)",
  },
  "Test Automation Quick Start": {
    src: "/images/engagements/test-automation-quick-start.jpg",
    alt: "Glass spheres passing along a track through an illuminated amber quality-gate scanner ring representing Test Automation Quick Start",
  },
  "API Security & Quality Review": {
    src: "/images/engagements/api-security-quality-review.jpg",
    alt: "Paired blown-glass vessels joined by a glowing bronze security collar representing API Security & Quality Review",
  },
};

function getNeedForEngagement(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes("cloud")) return "cloud-migration";
  if (lower.includes("ai")) return "ai-adoption";
  if (lower.includes("modernization")) return "modernization-assessment";
  return "other";
}

export function EngagementsSection() {
  const reducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);

  const active = engagements[activeIndex] ?? engagements[0];
  const nextSlide = engagements[(activeIndex + 1) % engagements.length];
  const ActiveVisual = engagementVisuals[activeIndex % engagementVisuals.length];
  const activeImage = engagementImages[active.name];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? engagements.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % engagements.length);
  };

  const handleTalkToUs = (name: string) => {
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
      className="scroll-mt-24 overflow-hidden bg-[#dce4f0] py-20 text-[#0f1736] sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Infosys Top Stories-style header bar with right pagination */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1e185c]">
              Packaged Engagements
            </p>
            <h2
              id="engagements-heading"
              className="mt-2 text-3xl font-medium text-[#0f1736] sm:text-4xl"
            >
              <SplitText
                tag="span"
                text="How we engage"
                splitType="words"
                effect="rise"
                mask
                delay={45}
                duration={0.68}
              />
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous engagement"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#0f1736]/20 bg-white/80 text-[#0f1736] transition-colors hover:border-[#4b6eff] hover:text-[#4b6eff]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="min-w-12 text-center text-sm font-medium text-[#0f1736]" aria-live="polite">
              {activeIndex + 1} / {engagements.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next engagement"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#4b6eff] bg-white text-[#4b6eff] shadow-sm transition-colors hover:bg-[#4b6eff] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Peeking Horizontal Split Card + Next Preview */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_220px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={active.name}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -18 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.28, ease: "easeOut" }}
              className="grid overflow-hidden rounded-2xl border border-[#0f1736]/10 bg-[#f4f7fc] shadow-[0_18px_46px_rgba(15,23,54,0.08)] md:grid-cols-[minmax(260px,0.92fr)_minmax(0,1.08fr)]"
            >
              <MovingFrame
                tone="dark"
                tilt3d
                maxTilt={2.6}
                showBeam
                showBrackets
                showScanLine
                active
                frameLabel={engagementLabels[activeIndex % engagementLabels.length]}
                className="aspect-square w-full rounded-none md:aspect-auto md:min-h-[320px]"
                innerClassName={cn(
                  "rounded-none border-0 bg-[#080D18]",
                  activeImage ? "p-0" : "p-8"
                )}
              >
                {activeImage ? (
                  <div className="relative flex aspect-square h-full w-full items-center justify-center overflow-hidden bg-[#080D18]">
                    <Image
                      src={activeImage.src}
                      alt={activeImage.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="object-contain object-center [mask-image:radial-gradient(ellipse_closest-side_at_center,black_65%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_closest-side_at_center,black_65%,transparent_100%)]"
                    />
                  </div>
                ) : (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(75,110,255,0.28),transparent_65%)]"
                    />
                    <div className="relative z-10 flex h-full min-h-[220px] items-center justify-center">
                      <ActiveVisual className="h-auto w-[76%]" />
                    </div>
                  </>
                )}
              </MovingFrame>

              <div className="flex flex-col justify-between p-7 sm:p-9">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex rounded-md bg-[#1e185c] px-2.5 py-1 text-xs font-semibold text-white">
                      {active.duration}
                    </span>
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#4a5574]">
                      Engagement 0{activeIndex + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold text-[#0f1736] sm:text-3xl">
                    {active.name}
                  </h3>

                  <ul className="mt-5 space-y-2.5">
                    {active.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-[#4a5574]">
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-[#4b6eff]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[#0f1736]/10 pt-5">
                  <a
                    href="#contact"
                    onClick={() => handleTalkToUs(active.name)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e185c] underline decoration-[#1e185c]/45 underline-offset-4 transition-colors hover:text-[#4b6eff] hover:decoration-[#4b6eff]"
                  >
                    <span>Talk to us</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>

          {/* Peeking Next Card (desktop) */}
          <button
            type="button"
            onClick={handleNext}
            className="group hidden flex-col justify-between rounded-2xl border border-[#0f1736]/10 bg-white/75 p-6 text-left opacity-85 transition-all hover:border-[#4b6eff]/40 hover:bg-white hover:opacity-100 lg:flex"
          >
            <div>
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#4b6eff]">
                Up next
              </span>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-[#0f1736]">
                {nextSlide.name}
              </h3>
              <p className="mt-2 text-xs text-[#4a5574]">{nextSlide.duration}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1e185c] group-hover:text-[#4b6eff]">
              View next <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>

        {/* Direct selector tabs for all 5 engagements */}
        <div className="mt-6 flex flex-wrap gap-2">
          {engagements.map((engagement, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={engagement.name}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "min-h-10 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-all",
                  isSelected
                    ? "border-[#1e185c] bg-[#1e185c] text-white"
                    : "border-[#0f1736]/12 bg-white/75 text-[#4a5574] hover:border-[#4b6eff]/45 hover:text-[#0f1736]"
                )}
              >
                0{index + 1}. {engagement.name}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

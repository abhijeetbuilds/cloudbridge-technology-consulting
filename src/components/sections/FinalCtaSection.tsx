"use client";

import type { MouseEvent } from "react";
import { BlurFade } from "@/components/effects/BlurFade";
import { MagneticLink } from "@/components/interactive/Magnetic";
import { HeadingReveal } from "@/components/sections/HeadingReveal";
import { MovingFrame } from "@/components/ui/MovingFrame";
import { BridgeHorizonVisual } from "@/components/visuals/BridgeHorizonVisual";
import { SITE_CONTACT } from "@/config/site";

export function FinalCtaSection() {
  const bookingUrl = SITE_CONTACT.bookingUrl;

  const handleAssessmentOffer = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.dispatchEvent(
      new CustomEvent("contact:prefill-need", { detail: "modernization-assessment" })
    );
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      aria-labelledby="final-cta-heading"
      data-nav-theme="dark"
      className="relative overflow-hidden bg-[#090a0c] py-24 text-[#f5f3ef] sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-16rem] h-[44rem] w-[min(60rem,140vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(216,195,165,0.2),rgba(255,255,255,0)_68%)] blur-2xl"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-12">
        <MovingFrame
          tone="dark"
          tilt3d={false}
          showBeam
          showBrackets
          showScanLine
          active
          frameLabel="NEXT STEP // CONSULTATION"
          innerClassName="relative overflow-hidden bg-[#0e1014]/90 px-6 py-16 sm:px-12 sm:py-24 lg:px-16"
        >
          <BridgeHorizonVisual />

          <BlurFade className="relative z-10">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#d8c3a5]">
              Start a conversation
            </p>
            <HeadingReveal>
              <h2
                id="final-cta-heading"
                className="mt-6 max-w-5xl text-[clamp(3.2rem,6.8vw,6.75rem)] leading-[0.9] text-[#f5f3ef] [text-wrap:balance]"
              >
                Ready to modernize with confidence?
              </h2>
            </HeadingReveal>
            <p className="mt-8 max-w-2xl text-base leading-7 text-[#a6a6a6]">
              Start with a focused conversation about your priorities, risks, and next best step.
            </p>

            <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
              <MagneticLink
                href={bookingUrl || "#contact"}
                target={bookingUrl ? "_blank" : undefined}
                rel={bookingUrl ? "noopener noreferrer" : undefined}
                className="inline-flex h-14 w-full items-center justify-center rounded-full border border-[#e5d2b5]/65 bg-[#d8c3a5] px-7 text-sm font-semibold text-[#090a0c] shadow-[0_8px_24px_rgba(216,195,165,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e5d2b5] sm:w-auto"
              >
                Book a free consultation
              </MagneticLink>
              <MagneticLink
                href="#contact"
                onClick={handleAssessmentOffer}
                className="inline-flex h-14 w-full items-center justify-center rounded-full border border-white/35 bg-transparent px-7 text-sm font-semibold text-[#f5f3ef] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d8c3a5]/60 hover:bg-white/10 sm:w-auto"
              >
                Get an assessment
              </MagneticLink>
            </div>
          </BlurFade>
        </MovingFrame>
      </div>
    </section>
  );
}

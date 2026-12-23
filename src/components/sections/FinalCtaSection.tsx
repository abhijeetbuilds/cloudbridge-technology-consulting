"use client";

import { ArrowUpRight } from "lucide-react";
import type { MouseEvent } from "react";
import SplitText from "@/components/SplitText";
import { MagneticLink } from "@/components/interactive/Magnetic";
import { Badge } from "@/components/ui/Badge";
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
      className="bg-[#0b0e17] py-20 text-white sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Infosys Dark Split Band ("Careers" pattern adapted to Consultation CTA + 3D Bridge Horizon) */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <Badge variant="indigo">Consultation</Badge>
            <h2
              id="final-cta-heading"
              className="mt-5 max-w-xl text-4xl font-medium leading-[1.08] text-white [text-wrap:balance] sm:text-5xl lg:text-6xl"
            >
              <SplitText
                tag="span"
                text="Ready to modernize with confidence?"
                splitType="words"
                effect="rise"
                mask
                delay={45}
                duration={0.68}
              />
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-[#b8c2db] sm:text-base">
              Start with a focused conversation about your priorities, risks, and next best step.
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center">
              <MagneticLink
                href={bookingUrl || "#contact"}
                target={bookingUrl ? "_blank" : undefined}
                rel={bookingUrl ? "noopener noreferrer" : undefined}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-white px-6 py-3 text-sm font-semibold text-[#111318] shadow-[0_12px_32px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eef2ff]"
              >
                <span>Book a free consultation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticLink>

              <MagneticLink
                href="#contact"
                onClick={handleAssessmentOffer}
                className="inline-flex min-h-12 items-center justify-center rounded-[10px] border border-white/30 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7d98ff] hover:bg-white/10"
              >
                Get an assessment
              </MagneticLink>
            </div>
          </div>

          <div>
            <MovingFrame
              tone="dark"
              tilt3d
              maxTilt={2.5}
              showBeam
              showBrackets
              showScanLine
              active
              frameLabel="ARCHITECTURE // HORIZON"
              className="h-[300px] sm:h-[360px]"
              innerClassName="relative overflow-hidden bg-[#070b18]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(75,110,255,0.28),transparent_68%)]"
              />
              <BridgeHorizonVisual />
              <div className="pointer-events-none absolute bottom-5 left-6 z-10">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#9fb3ff]">
                  Discover · Plan · Deliver · Assure · Transition
                </p>
              </div>
            </MovingFrame>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import type { MouseEvent } from "react";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
import { MagneticLink } from "@/components/interactive/Magnetic";
import { HeadingReveal } from "@/components/sections/HeadingReveal";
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
      className="relative overflow-hidden bg-[#0d0c0a] py-32 text-text sm:py-40"
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[-20rem] h-[48rem] w-[min(60rem,140vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(216,195,165,0.2),rgba(255,255,255,0)_68%)] blur-2xl"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-12">
        <RevealOnScroll>
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-accent">Start a conversation</p>
          <HeadingReveal>
            <h2
              id="final-cta-heading"
              className="mt-6 max-w-5xl text-[clamp(3.5rem,7vw,7rem)] leading-[0.9] text-text [text-wrap:balance]"
            >
              Ready to modernize with confidence?
            </h2>
          </HeadingReveal>
          <p className="mt-8 max-w-2xl text-base leading-7 text-text-soft">
            Start with a focused conversation about your priorities, risks, and next best step.
          </p>

          <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
            <MagneticLink
              href={bookingUrl || "#contact"}
              target={bookingUrl ? "_blank" : undefined}
              rel={bookingUrl ? "noopener noreferrer" : undefined}
              className="inline-flex h-14 w-full items-center justify-center rounded-full bg-white px-7 text-sm font-semibold text-[#14110d] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f5f4f2] sm:w-auto"
            >
              Book a free consultation
            </MagneticLink>
            <MagneticLink
              href="#contact"
              onClick={handleAssessmentOffer}
              className="inline-flex h-14 w-full items-center justify-center rounded-full border border-white/35 bg-transparent px-7 text-sm font-semibold text-text transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 sm:w-auto"
            >
              Get an assessment
            </MagneticLink>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

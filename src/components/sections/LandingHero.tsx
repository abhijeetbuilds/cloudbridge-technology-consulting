"use client";

import { useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import SplitText from "@/components/SplitText";
import { MagneticLink } from "@/components/interactive/Magnetic";
import { SITE_CONTACT } from "@/config/site";
import { siteContent } from "@/data/siteContent";

export function LandingHero() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <section
      aria-label="CloudBridge landing hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#060914] pt-24 text-white sm:pt-28"
    >
      {/* Uploaded dusk bridge video backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {!reducedMotion ? (
          <video
            className="h-full w-full object-cover object-center"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source src="/hero/bridge-hero.mp4" type="video/mp4" />
          </video>
        ) : (
          <div
            aria-hidden="true"
            className="h-full w-full bg-[radial-gradient(circle_at_50%_30%,#1e2d56_0%,#0a1022_55%,#05070e_100%)]"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,9,22,0.62)_0%,rgba(6,11,26,0.44)_44%,rgba(5,8,18,0.88)_100%)]"
        />
      </div>

      {/* Centered Hero Copy + Primary & Secondary CTAs */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-1 flex-col items-center justify-center px-4 pb-16 pt-8 text-center sm:px-6 sm:pb-20 lg:px-10">
        <SplitText
          tag="p"
          text={siteContent.hero.eyebrow}
          splitType="words"
          effect="fade"
          mask={false}
          trigger="load"
          delay={40}
          duration={0.6}
          textAlign="center"
          className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#d5e0ff] backdrop-blur-md"
        />

        <SplitText
          tag="h1"
          text={siteContent.hero.headline}
          splitType="chars"
          effect="rise"
          mask
          trigger="load"
          delay={26}
          duration={0.78}
          textAlign="center"
          className="mt-5 max-w-4xl text-[clamp(2.5rem,6.4vw,5.4rem)] font-medium leading-[1.06] text-white [text-wrap:balance]"
        />

        <SplitText
          tag="p"
          text={siteContent.hero.subheadline}
          splitType="words"
          effect="rise"
          mask
          trigger="load"
          delay={28}
          duration={0.62}
          textAlign="center"
          className="mt-4 max-w-2xl text-sm leading-7 text-white/85 [text-wrap:balance] sm:text-base"
        />

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center">
          <MagneticLink
            href={SITE_CONTACT.bookingUrl || "#contact"}
            target={SITE_CONTACT.bookingUrl ? "_blank" : undefined}
            rel={SITE_CONTACT.bookingUrl ? "noopener noreferrer" : undefined}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-white px-6 py-3 text-sm font-semibold text-[#111318] shadow-[0_12px_32px_rgba(0,0,0,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eef2ff]"
          >
            <SplitText
              tag="span"
              text={siteContent.hero.primaryCta}
              splitType="words"
              effect="rise"
              mask
              trigger="load"
              delay={32}
              duration={0.58}
            />
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </MagneticLink>

          <MagneticLink
            href="#engagements"
            className="inline-flex min-h-12 items-center justify-center rounded-[10px] border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/65 hover:bg-white/15"
          >
            <SplitText
              tag="span"
              text={siteContent.hero.secondaryCta}
              splitType="words"
              effect="rise"
              mask
              trigger="load"
              delay={32}
              duration={0.58}
            />
          </MagneticLink>
        </div>
      </div>
    </section>
  );
}

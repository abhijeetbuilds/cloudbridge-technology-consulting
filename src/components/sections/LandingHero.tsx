"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { MagneticLink } from "@/components/interactive/Magnetic";
import { journeys } from "@/data/journeys";
import { SITE_CONTACT } from "@/config/site";
import { siteContent } from "@/data/siteContent";

const SUGGESTIONS = journeys.map((journey) => journey.title);

function PosterFallback() {
  return (
    <picture className="absolute inset-0 block">
      <source media="(max-width: 767px)" srcSet="/hero/poster-mobile.jpg" />
      <img
        src="/hero/poster.jpg"
        alt=""
        className="h-full w-full object-cover object-center"
        fetchPriority="high"
      />
    </picture>
  );
}

export function AskCloudBridgeSection() {
  return (
    <section className="bg-bg py-12 sm:py-14" aria-label="Ask CloudBridge">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[34rem] rounded-2xl border border-white/10 bg-[rgba(10,9,8,0.64)] p-3 shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-md">
          <label htmlFor="ask-cloudbridge" className="sr-only">
            Ask CloudBridge
          </label>
          <input
            id="ask-cloudbridge"
            type="text"
            placeholder="Ask CloudBridge about your transformation goals..."
            suppressHydrationWarning
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-text placeholder:text-text-soft/70"
          />
          <div className="mt-2.5 flex flex-wrap justify-center gap-2">
            {SUGGESTIONS.map((item) => (
              <button
                type="button"
                key={item}
                suppressHydrationWarning
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[0.68rem] font-medium text-text-soft transition-all hover:border-white/20 hover:text-text sm:text-xs"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function LandingHero() {
  const heroContainerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const [navTheme, setNavTheme] = useState<"dark" | "light">("dark");
  const { scrollYProgress } = useScroll({
    target: heroContainerRef,
    offset: ["start start", "end end"],
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const headlineY = useTransform(scrollYProgress, [0, 0.4], [0, -80]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.32, 0.4], [1, 1, 0]);
  const doorwayScale = useTransform(scrollYProgress, [0, 1], [1, 26]);
  const doorwayOpacity = useTransform(scrollYProgress, [0.2, 0.45, 1], [0, 0.9, 1]);
  const doorwayRadius = useTransform(scrollYProgress, [0, 1], ["1.25rem", "0rem"]);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const updateMobile = () => setIsMobile(mobileQuery.matches);
    updateMobile();
    mobileQuery.addEventListener("change", updateMobile);
    return () => mobileQuery.removeEventListener("change", updateMobile);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (reducedMotion) {
      return;
    }

    const nextTheme = value >= 0.97 ? "light" : "dark";
    setNavTheme((current) => (current === nextTheme ? current : nextTheme));
  });

  const pinEnabled = !reducedMotion;

  return (
    <section
      data-nav-theme={pinEnabled ? navTheme : "dark"}
      aria-label="CloudBridge landing hero"
      className="relative bg-black"
    >
      <div ref={heroContainerRef} className={pinEnabled ? "relative h-[220vh]" : "relative"}>
        <div className={pinEnabled ? "sticky top-0 h-[100svh] overflow-hidden" : "relative min-h-[100svh] overflow-hidden"}>
          <motion.div
            className="absolute inset-0"
            style={
              pinEnabled
                ? {
                    scale: videoScale,
                    transformOrigin: "62% 50%",
                    willChange: "transform",
                  }
                : undefined
            }
          >
            {!reducedMotion ? (
              <video
                className="h-full w-full object-cover object-center"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={isMobile ? "/hero/poster-mobile.jpg" : "/hero/poster.jpg"}
                aria-hidden="true"
              >
                <source media="(max-width: 767px)" src="/hero/bg-mobile.mp4" type="video/mp4" />
                <source src="/hero/bg.mp4" type="video/mp4" />
              </video>
            ) : (
              <PosterFallback />
            )}
          </motion.div>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0)_45%)]"
          />
          <div aria-hidden="true" className="hero-ambient" />

          {pinEnabled ? (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-[62%] top-1/2 h-[28vh] min-h-[7rem] w-[clamp(72px,8vw,130px)] -translate-x-1/2 -translate-y-1/2 bg-[#faf9f7]"
              style={{
                scale: doorwayScale,
                opacity: doorwayOpacity,
                borderRadius: doorwayRadius,
                willChange: "transform,opacity,border-radius",
              }}
            />
          ) : null}

          <motion.div
            className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col justify-center px-4 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-14"
            style={
              pinEnabled
                ? {
                    y: headlineY,
                    opacity: headlineOpacity,
                    willChange: "transform,opacity",
                  }
                : undefined
            }
          >
            <div className="w-full lg:w-[min(34rem,40vw)]">
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-accent">
                {siteContent.hero.eyebrow}
              </p>
              <h1 className="mt-5 text-[clamp(2.25rem,7vw,3.8rem)] leading-[0.96] text-text [text-wrap:balance] lg:text-[clamp(2.75rem,5.5vw,5.5rem)]">
                {siteContent.hero.headline}
              </h1>
              <p className="mt-6 text-sm leading-7 text-text-soft [text-wrap:balance] sm:text-base">
                {siteContent.hero.subheadline}
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <MagneticLink
                  href={SITE_CONTACT.bookingUrl || "#contact"}
                  target={SITE_CONTACT.bookingUrl ? "_blank" : undefined}
                  rel={SITE_CONTACT.bookingUrl ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-text px-6 py-3 text-sm font-semibold text-bg transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
                >
                  {siteContent.hero.primaryCta}
                </MagneticLink>
                <MagneticLink
                  href="#engagements"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-text transition-all duration-300 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/5"
                >
                  {siteContent.hero.secondaryCta}
                </MagneticLink>
              </div>
            </div>
          </motion.div>

          <div className="pointer-events-none absolute inset-x-0 bottom-7 z-20 hidden md:block">
            <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-14">
              <a
                href="#services"
                aria-label="Scroll to services"
                className="pointer-events-auto inline-flex flex-col items-center gap-2 text-[0.6rem] font-medium uppercase tracking-[0.28em] text-white/60 motion-safe:animate-pulse"
              >
                Scroll
                <span className="h-6 w-px bg-gradient-to-b from-accent/80 to-transparent" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { BlurFade } from "@/components/effects/BlurFade";
import { HeadingReveal } from "@/components/sections/HeadingReveal";
import { proofHeading, stats, type StatItem } from "@/data/stats";

function Counter({
  value,
  label,
  prefix = "",
  suffix = "",
  decimals = 0,
  displayOverride,
}: StatItem) {
  const reducedMotion = Boolean(useReducedMotion());
  const [animatedValue, setAnimatedValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current || hasAnimated || value === undefined || displayOverride || reducedMotion) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        observer.disconnect();
        const durationMs = 1100;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - start) / durationMs, 1);
          const eased = 1 - (1 - progress) ** 3;
          setAnimatedValue(value * eased);

          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setAnimatedValue(value);
            setHasAnimated(true);
          }
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [displayOverride, hasAnimated, reducedMotion, value]);

  const activeValue =
    reducedMotion && value !== undefined ? value : animatedValue;

  const formatted = displayOverride
    ? displayOverride
    : decimals > 0
      ? activeValue.toFixed(decimals)
      : Math.round(activeValue).toLocaleString();

  return (
    <div ref={ref} className="group relative h-full text-left">
      <div
        aria-hidden="true"
        className="mb-6 h-px w-8 bg-[#d8c3a5]/45 transition-all duration-300 group-hover:w-14 group-hover:bg-[#d8c3a5]"
      />
      <p className="font-serif text-[clamp(4.25rem,8vw,7.5rem)] leading-[0.82] tracking-tight text-[#f5f3ef]">
        {prefix}
        {formatted}
        {suffix}
      </p>
      <p className="mt-6 max-w-[16rem] text-xs uppercase leading-5 tracking-[0.16em] text-[#a6a6a6]">
        {label}
      </p>
    </div>
  );
}

export function StatsSection() {
  const visibleStats = stats.filter(
    (stat) =>
      !stat.displayOverride?.includes("[X]") &&
      !stat.note?.toUpperCase().includes("TODO")
  );

  const layoutClass =
    visibleStats.length === 2
      ? "max-w-3xl md:grid-cols-2"
      : visibleStats.length === 3
        ? "max-w-5xl md:grid-cols-3"
        : "max-w-6xl md:grid-cols-2 lg:grid-cols-4";

  return (
    <section data-nav-theme="dark" className="bg-[#090a0c] py-28 text-[#f5f3ef] sm:py-32 lg:py-36">
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-16 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:px-12">
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-[#d8c3a5]">
            Proof
          </p>
          <HeadingReveal>
            <h2 className="max-w-lg text-5xl leading-[0.98] text-[#f5f3ef] [text-wrap:balance] sm:text-6xl">
              {proofHeading}
            </h2>
          </HeadingReveal>
        </div>

        <div
          className={`grid grid-cols-1 gap-y-12 border-t border-white/10 pt-8 md:divide-x md:divide-white/10 ${layoutClass}`}
        >
          {visibleStats.map((stat, index) => (
            <BlurFade
              key={stat.label}
              delay={index * 0.08}
              className="min-h-48 md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <Counter {...stat} />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

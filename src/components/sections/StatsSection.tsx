"use client";

import { useEffect, useRef, useState } from "react";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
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
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateReducedMotion = () => setReducedMotion(mql.matches);
    updateReducedMotion();
    mql.addEventListener("change", updateReducedMotion);
    return () => mql.removeEventListener("change", updateReducedMotion);
  }, []);

  useEffect(() => {
    if (!ref.current || hasAnimated || value === undefined || displayOverride) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        observer.disconnect();

        if (reducedMotion) {
          setDisplayValue(value);
          setHasAnimated(true);
          return;
        }

        const durationMs = 1400;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - start) / durationMs, 1);
          const eased = 1 - (1 - progress) ** 3;
          setDisplayValue(value * eased);

          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setDisplayValue(value);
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

  const formatted = displayOverride
    ? displayOverride
    : decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString();

  return (
    <div ref={ref} className="h-full text-left">
      <p className="font-serif text-[clamp(4.25rem,9vw,8rem)] leading-[0.82] tracking-tight text-text">
        {prefix}
        {formatted}
        {suffix}
      </p>
      <p className="mt-6 max-w-[16rem] text-xs uppercase leading-5 tracking-[0.16em] text-text-soft">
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
      ? "max-w-3xl lg:grid-cols-2"
      : visibleStats.length === 3
        ? "max-w-5xl lg:grid-cols-3"
        : "max-w-6xl lg:grid-cols-4";

  return (
    <section data-nav-theme="dark" className="bg-[#0d0c0a] py-28 sm:py-32 lg:py-36">
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-16 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:px-12">
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-accent">
            Proof
          </p>
          <HeadingReveal>
            <h2 className="max-w-lg text-5xl leading-[0.98] text-text sm:text-6xl">
              {proofHeading}
            </h2>
          </HeadingReveal>
        </div>

        <div className={`grid grid-cols-1 gap-y-14 border-t border-white/10 pt-8 md:grid-cols-2 md:divide-x md:divide-white/10 ${layoutClass}`}>
          {visibleStats.map((stat, index) => (
            <RevealOnScroll
              key={stat.label}
              delayMs={index * 70}
              className="min-h-56 md:px-10 md:first:pl-0"
            >
              <Counter {...stat} />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

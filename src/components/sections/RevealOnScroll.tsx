"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type RevealOnScrollProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
};

export function RevealOnScroll({ children, className = "", delayMs = 0 }: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateReducedMotion = () => setReducedMotion(mql.matches);
    updateReducedMotion();
    mql.addEventListener("change", updateReducedMotion);
    return () => mql.removeEventListener("change", updateReducedMotion);
  }, []);

  useEffect(() => {
    if (!ref.current) {
      return;
    }

    if (reducedMotion) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out ${
        isVisible || reducedMotion
          ? "translate-y-0 opacity-100"
          : "translate-y-7 opacity-0"
      }`}
      style={{ transitionDelay: reducedMotion ? "0ms" : `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}

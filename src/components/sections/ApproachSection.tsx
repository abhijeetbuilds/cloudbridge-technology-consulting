"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { MotionValue } from "framer-motion";
import { HeadingReveal } from "@/components/sections/HeadingReveal";
import { processSteps } from "@/data/process";

const steps = processSteps;
const thresholds = steps.map((_, index) => 0.16 + (index * 0.68) / (steps.length - 1));

type StepItemProps = {
  index: number;
  title: string;
  description: string;
  progress: MotionValue<number>;
  reducedMotion: boolean;
};

function StepItem({ index, title, description, progress, reducedMotion }: StepItemProps) {
  const threshold = thresholds[index];
  const circleFillOpacity = useTransform(progress, (value) => (value >= threshold ? 1 : 0.08));
  const textOpacity = useTransform(progress, (value) => (value >= threshold ? 1 : 0.4));

  return (
    <li className="relative grid grid-cols-[3rem_1fr] gap-4 md:block">
      <motion.span
        className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(20,17,13,0.20)] font-serif text-xl shadow-[0_0_24px_rgba(20,17,13,0.08)] md:mx-auto"
        style={
          reducedMotion
            ? { backgroundColor: "rgba(122,95,46,1)", color: "#14110d" }
            : {
                backgroundColor: "rgba(122,95,46,1)",
                opacity: circleFillOpacity,
                color: "#14110d",
              }
        }
      >
        {String(index + 1).padStart(2, "0")}
      </motion.span>

      <motion.article
        className="border-t border-[rgba(20,17,13,0.14)] pt-6 md:mt-7"
        style={reducedMotion ? { opacity: 1 } : { opacity: textOpacity }}
      >
        <h3 className="text-3xl text-text">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-text-soft">{description}</p>
      </motion.article>
    </li>
  );
}

export function ApproachSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 78%", "end 48%"],
  });
  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="approach"
      aria-labelledby="approach-heading"
      data-nav-theme="light"
      className="scroll-mt-28 border-y border-[rgba(20,17,13,0.10)] bg-bg py-28 sm:py-32 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-12">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-accent">Our approach</p>
          <HeadingReveal>
            <h2 id="approach-heading" className="text-4xl text-text sm:text-5xl lg:text-6xl">
              How we work
            </h2>
          </HeadingReveal>
        </div>

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute bottom-[-8px] left-6 top-6 w-px bg-[rgba(20,17,13,0.14)] md:bottom-auto md:left-[10%] md:right-[10%] md:top-6 md:h-px md:w-auto"
          />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-[-8px] left-6 top-6 w-px bg-accent md:hidden"
            style={
              reducedMotion
                ? { scaleY: 1, transformOrigin: "top" }
                : {
                    scaleY: lineProgress,
                    transformOrigin: "top",
                  }
            }
          />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-auto left-[10%] right-[10%] top-6 hidden h-px bg-accent md:block"
            style={
              reducedMotion
                ? { scaleX: 1, transformOrigin: "left" }
                : {
                    scaleX: lineProgress,
                    transformOrigin: "left",
                  }
            }
          />

          <ol className="grid grid-cols-1 gap-7 md:grid-cols-5 md:gap-4">
            {steps.map((step, index) => (
              <StepItem
                key={step.title}
                index={index}
                title={step.title}
                description={step.description}
                progress={lineProgress}
                reducedMotion={reducedMotion}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

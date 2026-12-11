"use client";

import { motion, useReducedMotion } from "motion/react";

type ReactBitsBlurTextProps = {
  text: string;
  className?: string;
  charDelay?: number;
};

// Inspired by React Bits "BlurText", implemented with Motion to avoid extra deps.
export function ReactBitsBlurText({
  text,
  className = "",
  charDelay = 0.028,
}: ReactBitsBlurTextProps) {
  const reducedMotion = useReducedMotion();
  const chars = Array.from(text);

  if (reducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className} aria-label={text}>
      {chars.map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          aria-hidden="true"
          className="inline-block"
          initial={{ opacity: 0, filter: "blur(9px)", y: 14 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{
            duration: 0.6,
            delay: index * charDelay,
            ease: [0.2, 0.7, 0.2, 1],
          }}
        >
          {char === " " ? "\u00a0" : char}
        </motion.span>
      ))}
    </span>
  );
}


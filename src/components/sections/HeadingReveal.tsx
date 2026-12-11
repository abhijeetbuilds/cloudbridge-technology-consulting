"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type HeadingRevealProps = {
  className?: string;
  children: ReactNode;
};

export function HeadingReveal({ className = "", children }: HeadingRevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ y: "0.95em", opacity: 0 }}
      whileInView={{ y: "0em", opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: [0.2, 0.65, 0.2, 1] }}
      style={{ willChange: "transform,opacity" }}
    >
      {children}
    </motion.div>
  );
}

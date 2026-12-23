"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Transition } from "framer-motion";

type VisualProps = {
  className?: string;
};

function baseTransition(reducedMotion: boolean, delay = 0) {
  return reducedMotion
    ? { duration: 0 }
    : ({
        duration: 3.2,
        ease: [0.4, 0, 0.2, 1],
        repeat: Infinity,
        repeatType: "mirror",
        delay,
      } satisfies Transition);
}

export function ModernizationVisual({ className = "" }: VisualProps) {
  const reducedMotion = Boolean(useReducedMotion());
  return (
    <svg viewBox="0 0 320 240" fill="none" stroke="#7d98ff" strokeWidth="1.5" className={className} aria-hidden="true">
      {[0, 1, 2, 3].map((index) => (
        <motion.rect
          key={index}
          x={48 + index * 56}
          y={88}
          width={42}
          height={42}
          rx={4}
          animate={reducedMotion ? undefined : { x: [48 + index * 56, 38 + index * 62, 48 + index * 56], y: [88, 76 + (index % 2) * 24, 88] }}
          transition={baseTransition(reducedMotion, index * 0.1)}
        />
      ))}
    </svg>
  );
}

export function CloudMigrationVisual({ className = "" }: VisualProps) {
  const reducedMotion = Boolean(useReducedMotion());
  return (
    <svg viewBox="0 0 320 240" fill="none" stroke="#7d98ff" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M66 70h58v44H66zM196 126h58v44h-58z" />
      <path d="M124 92C178 92 160 148 196 148" />
      <motion.circle
        cx="124"
        cy="92"
        r="5"
        animate={reducedMotion ? { cx: 124, cy: 92 } : { cx: [124, 160, 196], cy: [92, 116, 148] }}
        transition={reducedMotion ? { duration: 0 } : { duration: 3.4, ease: "easeInOut", repeat: Infinity }}
      />
    </svg>
  );
}

export function ApiIntegrationVisual({ className = "" }: VisualProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const nodes = [
    { x: 70, y: 80 },
    { x: 160, y: 62 },
    { x: 246, y: 88 },
    { x: 110, y: 166 },
    { x: 224, y: 164 },
  ];

  return (
    <svg viewBox="0 0 320 240" fill="none" stroke="#7d98ff" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M70 80L160 62L246 88L224 164L110 166L70 80Z" />
      {nodes.map((node, index) => (
        <circle key={index} cx={node.x} cy={node.y} r="4" />
      ))}
      <motion.circle
        cx="70"
        cy="80"
        r="3.5"
        animate={
          reducedMotion
            ? { cx: nodes[0].x, cy: nodes[0].y }
            : { cx: [70, 160, 246, 224, 110, 70], cy: [80, 62, 88, 164, 166, 80] }
        }
        transition={reducedMotion ? { duration: 0 } : { duration: 4.2, ease: "linear", repeat: Infinity }}
      />
    </svg>
  );
}

export function AiEngineeringVisual({ className = "" }: VisualProps) {
  const reducedMotion = Boolean(useReducedMotion());
  return (
    <svg viewBox="0 0 320 240" fill="none" stroke="#7d98ff" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M92 82L160 54L228 82L228 158L160 186L92 158Z" />
      <path d="M82 66h-16v108h16M238 66h16v108h-16" />
      {[{ x: 92, y: 82 }, { x: 160, y: 54 }, { x: 228, y: 82 }, { x: 228, y: 158 }, { x: 160, y: 186 }, { x: 92, y: 158 }].map(
        (node, index) => (
          <circle key={index} cx={node.x} cy={node.y} r="3.5" />
        )
      )}
      <motion.circle
        cx="160"
        cy="120"
        r="7"
        animate={reducedMotion ? undefined : { opacity: [0.55, 1, 0.55], scale: [0.9, 1.1, 0.9] }}
        transition={baseTransition(reducedMotion)}
      />
    </svg>
  );
}

export function QualityEngineeringVisual({ className = "" }: VisualProps) {
  const reducedMotion = Boolean(useReducedMotion());
  return (
    <svg viewBox="0 0 320 240" fill="none" stroke="#7d98ff" strokeWidth="1.5" className={className} aria-hidden="true">
      <rect x="58" y="106" width="204" height="18" rx="9" />
      <motion.rect
        x="60"
        y="108"
        width="34"
        height="14"
        rx="7"
        animate={reducedMotion ? { width: 140 } : { width: [34, 96, 160, 204] }}
        transition={reducedMotion ? { duration: 0 } : { duration: 3.8, ease: "easeInOut", repeat: Infinity }}
      />
      {[92, 152, 214].map((x, index) => (
        <motion.path
          key={x}
          d={`M${x - 8} 154l6 6 12-14`}
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={reducedMotion ? { opacity: 1 } : { opacity: [0.2, 1, 0.2] }}
          transition={baseTransition(reducedMotion, index * 0.35)}
        />
      ))}
    </svg>
  );
}

export function SecurityIdentityVisual({ className = "" }: VisualProps) {
  const reducedMotion = Boolean(useReducedMotion());
  return (
    <svg viewBox="0 0 320 240" fill="none" stroke="#7d98ff" strokeWidth="1.5" className={className} aria-hidden="true">
      <motion.path
        d="M160 52l62 22v44c0 38-25 66-62 78-37-12-62-40-62-78V74l62-22Z"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0.15 }}
        animate={reducedMotion ? { pathLength: 1 } : { pathLength: [0.15, 1, 0.15] }}
        transition={reducedMotion ? { duration: 0 } : { duration: 4.2, ease: "easeInOut", repeat: Infinity }}
      />
      <path d="M160 108a12 12 0 0 1 12 12v18h-24v-18a12 12 0 0 1 12-12Z" />
      <circle cx="160" cy="127" r="3.2" />
    </svg>
  );
}

export function DevOpsVisual({ className = "" }: VisualProps) {
  const reducedMotion = Boolean(useReducedMotion());
  return (
    <svg viewBox="0 0 320 240" fill="none" stroke="#7d98ff" strokeWidth="1.5" className={className} aria-hidden="true">
      <circle cx="70" cy="120" r="28" />
      <path d="M98 120h124" strokeDasharray="5 7" />
      <path d="M222 120h28" />
      <rect x="250" y="98" width="44" height="44" rx="6" />
      <motion.circle
        cx="108"
        cy="120"
        r="4"
        animate={reducedMotion ? undefined : { cx: [108, 150, 204, 250], opacity: [0.2, 1, 1, 0.2] }}
        transition={reducedMotion ? { duration: 0 } : { duration: 3.6, repeat: Infinity, ease: "linear" }}
      />
    </svg>
  );
}

export function ManagedServicesVisual({ className = "" }: VisualProps) {
  const reducedMotion = Boolean(useReducedMotion());
  return (
    <svg viewBox="0 0 320 240" fill="none" stroke="#7d98ff" strokeWidth="1.5" className={className} aria-hidden="true">
      <circle cx="160" cy="120" r="72" strokeDasharray="8 8" />
      <circle cx="160" cy="120" r="35" />
      <motion.path
        d="M160 48a72 72 0 0 1 62 36"
        strokeLinecap="round"
        animate={reducedMotion ? undefined : { rotate: [0, 360] }}
        style={{ transformOrigin: "160px 120px" }}
        transition={reducedMotion ? { duration: 0 } : { duration: 7, repeat: Infinity, ease: "linear" }}
      />
      <path d="M150 120l8 8 16-18" />
    </svg>
  );
}

export function AiTrainingVisual({ className = "" }: VisualProps) {
  const reducedMotion = Boolean(useReducedMotion());
  return (
    <svg viewBox="0 0 320 240" fill="none" stroke="#7d98ff" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M74 76h172v88H74zM112 182h96M160 164v18" />
      <path d="M104 105h58M104 126h92M104 147h40" />
      <motion.circle
        cx="220"
        cy="112"
        r="8"
        animate={reducedMotion ? undefined : { opacity: [0.25, 1, 0.25], scale: [0.85, 1.15, 0.85] }}
        transition={baseTransition(reducedMotion)}
      />
    </svg>
  );
}

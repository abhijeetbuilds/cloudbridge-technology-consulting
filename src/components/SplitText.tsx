"use client";

import { motion, MotionConfig, useInView, useReducedMotion, type Transition } from "motion/react";
import type { CSSProperties } from "react";
import { useEffect, useMemo, useRef } from "react";

export type SplitTextType = "chars" | "words" | "lines";
export type SplitTextEffect = "rise" | "fade" | "blur" | "flip" | "pop" | "skew" | "wave";
export type SplitTextStaggerFrom = "start" | "center" | "end";
export type SplitTextTrigger = "view" | "load";

export type SplitTextProps = {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  splitType?: SplitTextType;
  from?: Record<string, string | number>;
  to?: Record<string, string | number>;
  threshold?: number;
  rootMargin?: string;
  textAlign?: "left" | "center" | "right";
  tag?: "p" | "h1" | "h2" | "h3" | "span" | "div";
  staggerFrom?: SplitTextStaggerFrom;
  mask?: boolean;
  effect?: SplitTextEffect;
  trigger?: SplitTextTrigger;
  color?: string;
  onLetterAnimationComplete?: () => void;
};

type MotionSnapshot = Record<string, string | number>;

function getEffectPreset(effect: SplitTextEffect): {
  from: MotionSnapshot;
  to: MotionSnapshot;
  ease: Transition["ease"];
} {
  switch (effect) {
    case "fade":
      return {
        from: { opacity: 0 },
        to: { opacity: 1 },
        ease: [0.42, 0, 0.58, 1],
      };
    case "blur":
      return {
        from: { opacity: 0, filter: "blur(6px)", y: 10 },
        to: { opacity: 1, filter: "blur(0px)", y: 0 },
        ease: [0.22, 1, 0.36, 1],
      };
    case "flip":
      return {
        from: { opacity: 0, rotateX: -85, y: 16 },
        to: { opacity: 1, rotateX: 0, y: 0 },
        ease: [0.22, 1, 0.36, 1],
      };
    case "pop":
      return {
        from: { opacity: 0, scale: 0.72 },
        to: { opacity: 1, scale: 1 },
        ease: [0.34, 1.56, 0.64, 1],
      };
    case "skew":
      return {
        from: { opacity: 0, x: -12, skewX: -18 },
        to: { opacity: 1, x: 0, skewX: 0 },
        ease: [0.16, 1, 0.3, 1],
      };
    case "wave":
      return {
        from: { opacity: 0, y: 18 },
        to: { opacity: 1, y: 0 },
        ease: [0.22, 1.15, 0.36, 1],
      };
    case "rise":
    default:
      return {
        from: { opacity: 0, y: "105%" },
        to: { opacity: 1, y: "0%" },
        ease: [0.22, 1, 0.36, 1],
      };
  }
}

function getStaggerRank(index: number, total: number, from: SplitTextStaggerFrom) {
  if (from === "end") return total - 1 - index;
  if (from === "center") {
    const mid = (total - 1) / 2;
    return Math.abs(index - mid);
  }
  return index;
}

export function SplitText({
  text,
  className = "",
  delay = 40,
  duration = 0.72,
  splitType = "chars",
  from,
  to,
  threshold = 0.1,
  rootMargin = "-60px",
  textAlign,
  tag: Tag = "p",
  staggerFrom = "start",
  mask = true,
  effect = "rise",
  trigger = "view",
  color,
  onLetterAnimationComplete,
}: SplitTextProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const inView = useInView(containerRef, {
    once: true,
    amount: Math.min(Math.max(threshold, 0), 0.9),
    margin: rootMargin as `${number}px`,
  });
  const completeRef = useRef(onLetterAnimationComplete);
  const hasNotifiedRef = useRef(false);

  useEffect(() => {
    completeRef.current = onLetterAnimationComplete;
  }, [onLetterAnimationComplete]);

  const preset = useMemo(() => getEffectPreset(effect), [effect]);
  const fromVars = from ?? preset.from;
  const toVars = to ?? preset.to;
  const shouldAnimate = trigger === "load" || inView;

  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);
  const wordLayouts = useMemo(() => {
    const acc: Array<{ word: string; chars: string[]; startIndex: number }> = [];
    let offset = 0;
    for (const word of words) {
      const chars = Array.from(word);
      acc.push({ word, chars, startIndex: offset });
      offset += chars.length;
    }
    return { items: acc, totalChars: offset };
  }, [words]);

  const totalUnits = useMemo(() => {
    if (splitType === "lines") return 1;
    if (splitType === "words") return words.length;
    return wordLayouts.totalChars;
  }, [splitType, words.length, wordLayouts.totalChars]);

  useEffect(() => {
    if (!shouldAnimate || hasNotifiedRef.current) return undefined;
    if (reducedMotion) {
      hasNotifiedRef.current = true;
      completeRef.current?.();
      return undefined;
    }
    const maxDelayMs = Math.max(0, totalUnits - 1) * delay;
    const timer = window.setTimeout(() => {
      if (!hasNotifiedRef.current) {
        hasNotifiedRef.current = true;
        completeRef.current?.();
      }
    }, duration * 1000 + maxDelayMs);
    return () => window.clearTimeout(timer);
  }, [shouldAnimate, reducedMotion, totalUnits, delay, duration]);

  const alignStyle: CSSProperties = {
    ...(textAlign ? { textAlign } : {}),
    ...(color ? { color } : {}),
  };

  if (reducedMotion) {
    return (
      <Tag className={className} style={alignStyle}>
        {text}
      </Tag>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <Tag
        ref={containerRef as React.RefObject<never>}
        aria-label={splitType === "chars" ? text : undefined}
        className={className}
        style={alignStyle}
      >
        {splitType === "lines" ? (
          <span className={mask ? "inline-block overflow-hidden align-bottom" : "inline-block"}>
            <motion.span
              className="inline-block will-change-transform"
              initial={fromVars}
              animate={shouldAnimate ? toVars : fromVars}
              transition={{ duration, ease: preset.ease }}
            >
              {text}
            </motion.span>
          </span>
        ) : splitType === "words" ? (
          words.map((word, wIdx) => {
            const rank = getStaggerRank(wIdx, words.length, staggerFrom);
            return (
              <span key={`${word}-${wIdx}`}>
                <span className={mask ? "inline-block overflow-hidden align-bottom" : "inline-block"}>
                  <motion.span
                    className="inline-block will-change-transform"
                    initial={fromVars}
                    animate={shouldAnimate ? toVars : fromVars}
                    transition={{
                      duration,
                      delay: (rank * delay) / 1000,
                      ease: preset.ease,
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
                {wIdx < words.length - 1 ? " " : null}
              </span>
            );
          })
        ) : (
          wordLayouts.items.map(({ word, chars, startIndex }, wIdx) => (
            <span key={`${word}-${wIdx}`}>
              <span
                aria-hidden="true"
                className={
                  mask
                    ? "inline-block overflow-hidden whitespace-nowrap align-bottom"
                    : "inline-block whitespace-nowrap"
                }
              >
                {chars.map((char, cIdx) => {
                  const idx = startIndex + cIdx;
                  const rank = getStaggerRank(idx, totalUnits, staggerFrom);
                  return (
                    <motion.span
                      key={`${wIdx}-${cIdx}-${char}`}
                      className="inline-block will-change-transform"
                      initial={fromVars}
                      animate={shouldAnimate ? toVars : fromVars}
                      transition={{
                        duration,
                        delay: (rank * delay) / 1000,
                        ease: preset.ease,
                      }}
                    >
                      {char}
                    </motion.span>
                  );
                })}
              </span>
              {wIdx < wordLayouts.items.length - 1 ? " " : null}
            </span>
          ))
        )}
      </Tag>
    </MotionConfig>
  );
}

export default SplitText;

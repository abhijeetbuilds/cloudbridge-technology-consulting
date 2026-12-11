"use client";

import { useEffect } from "react";

export function CardSpotlightController() {
  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!hoverQuery.matches) {
      return;
    }

    let activeCard: HTMLElement | null = null;
    let rafScheduled = false;
    let pendingX = 0;
    let pendingY = 0;
    let cleanup: (() => void) | null = null;

    const setup = () => {
      const paint = () => {
        rafScheduled = false;
        if (!activeCard) {
          return;
        }

        activeCard.style.setProperty("--mx", `${pendingX}px`);
        activeCard.style.setProperty("--my", `${pendingY}px`);
        activeCard.style.setProperty("--spotlight-opacity", "1");
      };

      const onPointerMove = (event: PointerEvent) => {
        const card = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-spotlight]");

        if (!card) {
          if (activeCard) {
            activeCard.style.setProperty("--spotlight-opacity", "0");
            activeCard = null;
          }
          return;
        }

        if (activeCard && activeCard !== card) {
          activeCard.style.setProperty("--spotlight-opacity", "0");
        }

        activeCard = card;
        const rect = card.getBoundingClientRect();
        pendingX = event.clientX - rect.left;
        pendingY = event.clientY - rect.top;

        if (!rafScheduled) {
          rafScheduled = true;
          requestAnimationFrame(paint);
        }
      };

      const onPointerLeave = () => {
        if (!activeCard) {
          return;
        }
        activeCard.style.setProperty("--spotlight-opacity", "0");
        activeCard = null;
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerleave", onPointerLeave, { passive: true });

      cleanup = () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerleave", onPointerLeave);
      };
    };

    const timeoutId = window.setTimeout(setup, 350);

    return () => {
      window.clearTimeout(timeoutId);
      cleanup?.();
    };
  }, []);

  return null;
}

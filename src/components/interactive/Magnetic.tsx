"use client";

import { motion, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";

type MagneticLinkProps = {
  href: string;
  className: string;
  children: ReactNode;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  target?: string;
  rel?: string;
};

type MagneticButtonProps = {
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  className: string;
  children: ReactNode;
  disabled?: boolean;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
};

function useMagnetic() {
  const reducedMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const x = useSpring(0, { stiffness: 280, damping: 22, mass: 0.6 });
  const y = useSpring(0, { stiffness: 280, damping: 22, mass: 0.6 });

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updatePointerMode = () => setIsFinePointer(pointerQuery.matches);
    updatePointerMode();
    pointerQuery.addEventListener("change", updatePointerMode);
    return () => pointerQuery.removeEventListener("change", updatePointerMode);
  }, []);

  const isActive = !reducedMotion && isFinePointer;

  const onMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (!isActive) {
      return;
    }

    const target = event.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    const offsetX = event.clientX - rect.left - rect.width / 2;
    const offsetY = event.clientY - rect.top - rect.height / 2;
    const maxShift = 8;

    x.set((offsetX / (rect.width / 2)) * maxShift);
    y.set((offsetY / (rect.height / 2)) * maxShift);
    setEnabled(true);
  };

  const onMouseLeave = () => {
    if (!isActive) {
      return;
    }
    x.set(0);
    y.set(0);
    setEnabled(false);
  };

  return {
    style: isActive ? { x, y } : undefined,
    onMouseMove,
    onMouseLeave,
    enabled,
  };
}

export function MagneticLink({ href, className, children, onClick, target, rel }: MagneticLinkProps) {
  const magnetic = useMagnetic();

  return (
    <motion.a
      href={href}
      target={target}
      rel={rel}
      className={className}
      onClick={onClick}
      onMouseMove={magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
      style={magnetic.style}
      whileHover={magnetic.enabled ? { scale: 1.01 } : undefined}
    >
      {children}
    </motion.a>
  );
}

export function MagneticButton({
  type = "button",
  className,
  children,
  disabled,
  onClick,
}: MagneticButtonProps) {
  const magnetic = useMagnetic();

  return (
    <motion.button
      suppressHydrationWarning
      type={type}
      className={className}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
      style={magnetic.style}
      whileHover={magnetic.enabled ? { scale: 1.01 } : undefined}
    >
      {children}
    </motion.button>
  );
}

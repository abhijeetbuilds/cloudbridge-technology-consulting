"use client";

import type { HTMLAttributes, ReactNode } from "react";

type GlassSurfaceProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  tone?: "dark" | "light";
};

export function GlassSurface({
  children,
  className = "",
  tone = "dark",
  ...props
}: GlassSurfaceProps) {
  return (
    <div
      className={`glass-surface glass-surface-${tone} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

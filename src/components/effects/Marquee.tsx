import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: ReactNode;
  className?: string;
  trackClassName?: string;
  pauseOnHover?: boolean;
  pauseOnFocus?: boolean;
};

export function Marquee({
  children,
  className,
  trackClassName,
  pauseOnHover = true,
  pauseOnFocus = true,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "tech-marquee group overflow-hidden",
        pauseOnHover && "[&:hover_.tech-marquee-track]:[animation-play-state:paused]",
        pauseOnFocus && "[&:focus-within_.tech-marquee-track]:[animation-play-state:paused]",
        className
      )}
    >
      <div
        className={cn(
          "tech-marquee-track flex min-w-max items-center motion-reduce:min-w-full motion-reduce:flex-wrap motion-reduce:justify-center",
          trackClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}

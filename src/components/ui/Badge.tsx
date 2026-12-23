import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-1 font-sans text-[0.7rem] font-semibold tracking-[0.04em] transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-[#0f1736]/12 bg-[#eceff8] text-[#1e185c]",
        champagne:
          "border-[#1e185c] bg-[#1e185c] text-white",
        indigo:
          "border-[#1e185c] bg-[#1e185c] text-white",
        cobalt:
          "border-[#4b6eff]/35 bg-[#4b6eff]/15 text-[#9fb3ff]",
        outline:
          "border-white/20 bg-transparent text-white/85",
        dark:
          "border-white/15 bg-[#121726] text-[#9fb3ff]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

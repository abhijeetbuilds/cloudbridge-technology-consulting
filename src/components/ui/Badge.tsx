import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 font-sans text-[0.68rem] font-medium tracking-[0.06em] transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-[rgba(20,17,13,0.14)] bg-white/70 text-[#5a5249]",
        champagne:
          "border-[#d8c3a5]/40 bg-[#d8c3a5]/10 text-[#d8c3a5]",
        outline:
          "border-white/15 bg-transparent text-white/80",
        dark:
          "border-white/12 bg-[#14171b]/80 text-[#d8c3a5]",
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

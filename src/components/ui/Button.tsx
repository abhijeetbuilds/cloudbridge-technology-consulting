import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-text text-bg hover:-translate-y-0.5 hover:opacity-95",
        champagne:
          "border border-[#e5d2b5]/60 bg-[#d8c3a5] text-[#090a0c] shadow-[0_6px_22px_rgba(216,195,165,0.2)] hover:-translate-y-0.5 hover:bg-[#e3d1b7]",
        outline:
          "border border-white/30 bg-transparent text-text hover:-translate-y-0.5 hover:border-white/55 hover:bg-white/5",
        ghost:
          "bg-transparent text-text-soft hover:bg-white/5 hover:text-text",
      },
      size: {
        default: "min-h-11 px-6 py-2.5",
        sm: "min-h-10 px-4 py-2 text-xs",
        lg: "min-h-14 px-8 py-3.5",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };

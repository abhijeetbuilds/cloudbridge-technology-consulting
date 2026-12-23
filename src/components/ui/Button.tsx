import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] font-sans text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#4b6eff] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-[#111318] text-white shadow-[0_10px_26px_rgba(15,23,54,0.16)] hover:-translate-y-0.5 hover:bg-[#1c2336]",
        champagne:
          "bg-white text-[#111318] shadow-[0_10px_26px_rgba(0,0,0,0.2)] hover:-translate-y-0.5 hover:bg-[#eef2ff]",
        cobalt:
          "bg-[#4b6eff] text-white shadow-[0_10px_26px_rgba(75,110,255,0.28)] hover:-translate-y-0.5 hover:bg-[#3a5cf0]",
        outline:
          "border border-white/35 bg-transparent text-white hover:-translate-y-0.5 hover:border-white/65 hover:bg-white/10",
        ghost:
          "bg-transparent text-[#4a5574] hover:bg-[#eceff8] hover:text-[#0f1736]",
      },
      size: {
        default: "min-h-11 px-5 py-2.5",
        sm: "min-h-10 px-4 py-2 text-xs",
        lg: "min-h-12 px-7 py-3",
        icon: "h-11 w-11 rounded-full",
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

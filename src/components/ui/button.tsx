import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:pointer-events-none disabled:opacity-50 hover:-translate-y-0.5 active:translate-y-0",
  {
    variants: {
      variant: {
        primary:
          "bg-lime text-ink shadow-[0_0_0_1px_rgba(216,255,62,0.35)] hover:bg-lime-soft hover:shadow-[0_10px_30px_-12px_rgba(216,255,62,0.75)]",
        secondary:
          "border border-line bg-white text-ink hover:border-ink/20 hover:bg-canvas",
        ghost: "text-ink hover:bg-ink/5",
        inverse:
          "bg-ink text-white hover:bg-ink-soft hover:shadow-[0_10px_30px_-14px_rgba(11,15,20,0.7)]",
      },
      size: {
        sm: "h-9 px-3.5",
        md: "h-10 px-4.5",
        lg: "h-11 px-6",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

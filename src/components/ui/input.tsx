import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-xl border border-line bg-white px-3.5 text-sm text-ink transition-colors placeholder:text-ink/40 hover:border-ink/20 focus-visible:border-ink/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const units: Array<{ key: keyof CountdownParts; label: string }> = [
  { key: "days", label: "Hari" },
  { key: "hours", label: "Jam" },
  { key: "minutes", label: "Menit" },
  { key: "seconds", label: "Detik" },
];

function getParts(target: string): CountdownParts {
  const diff = Math.max(0, Date.parse(target) - Date.now());
  const totalSeconds = Math.floor(diff / 1000);

  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
  };
}

export function Countdown({
  date,
  tone = "dark",
  className,
}: {
  date: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const [parts, setParts] = useState<CountdownParts | null>(null);

  useEffect(() => {
    const tick = () => setParts(getParts(date));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [date]);

  return (
    <div className={cn("grid grid-cols-4 gap-2", className)}>
      {units.map((unit) => (
        <div
          key={unit.key}
          className={cn(
            "rounded-xl border p-2.5 text-center sm:p-3",
            tone === "dark"
              ? "border-white/10 bg-white/[0.04]"
              : "border-line bg-canvas",
          )}
        >
          <span
            className={cn(
              "block font-mono text-xl font-bold leading-none tabular-nums sm:text-2xl",
              tone === "dark" ? "text-lime" : "text-ink",
            )}
          >
            {parts ? String(parts[unit.key]).padStart(2, "0") : "--"}
          </span>
          <span
            className={cn(
              "mt-1.5 block font-mono text-[9px] uppercase tracking-[0.16em]",
              tone === "dark" ? "text-white/40" : "text-ink/40",
            )}
          >
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}

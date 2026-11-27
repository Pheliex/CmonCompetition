import { formatDate } from "@/lib/format";
import type { Competition } from "@/types";

export function DeadlineTicker({ items }: { items: Competition[] }) {
  if (items.length === 0) return null;

  const loop = [...items, ...items];

  return (
    <div
      className="relative overflow-hidden border-y border-ink/10 bg-lime text-ink"
      aria-label="Deadline pendaftaran terdekat"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-lime to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-lime to-transparent"
      />
      <div className="flex overflow-hidden py-3">
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap hover:[animation-play-state:paused] motion-reduce:animate-none">
          {loop.map((item, index) => (
            <span
              key={`${item.slug}-${index}`}
              aria-hidden={index >= items.length}
              className="flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] sm:text-[11px]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-ink" />
              <span>{item.title}</span>
              <span className="text-ink/45">
                tutup {formatDate(item.registrationEnd)}
              </span>
              <span aria-hidden="true" className="text-ink/25">
                /
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

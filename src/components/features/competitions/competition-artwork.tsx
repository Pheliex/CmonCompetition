import { CategoryGlyph } from "@/components/features/competitions/category-glyph";
import { CATEGORY_STYLE } from "@/lib/category-style";
import { cn } from "@/lib/utils";
import type { CategorySlug } from "@/types";

/**
 * Visual kartu dibuat dari CSS/SVG, bukan gambar eksternal, agar identitas
 * hitam-putih-lime konsisten untuk ketiga kategori tanpa aset tambahan.
 */
export function CompetitionArtwork({
  category,
  label,
  className,
  size = "default",
}: {
  category: CategorySlug;
  label: string;
  className?: string;
  size?: "default" | "fill";
}) {
  const style = CATEGORY_STYLE[category];

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-ink text-white",
        size === "default" ? "h-40 sm:h-44" : "h-full",
        className,
      )}
    >
      <div className="grid-pattern absolute inset-0 opacity-60" />
      <div
        className={cn(
          "absolute -right-12 -top-12 h-44 w-44 rounded-full blur-3xl",
          style.glow,
        )}
      />
      <div className="bg-noise absolute inset-0 opacity-[0.05]" />
      {size === "fill" ? (
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="h-56 w-56 rounded-full border border-white/[0.07] sm:h-72 sm:w-72" />
          <div className="absolute inset-8 rounded-full border border-dashed border-white/[0.08] sm:inset-12" />
          <div
            className={cn(
              "absolute inset-0 m-auto h-24 w-24 rounded-full blur-2xl sm:h-32 sm:w-32",
              style.glow,
            )}
          />
        </div>
      ) : null}
      <div className="absolute left-5 top-5 h-1.5 w-10 bg-lime" />
      <p className="absolute left-5 top-9 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-white/45">
        {label}
      </p>
      <span className="absolute right-5 top-5 rounded-full border border-white/15 bg-white/[0.04] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/55">
        Cmon
      </span>
      <CategoryGlyph
        category={category}
        className={cn(
          "absolute opacity-80 transition-transform duration-700 ease-out group-hover:-rotate-3 group-hover:scale-110",
          size === "fill"
            ? "-bottom-16 -right-10 h-64 w-64 sm:-bottom-20 sm:h-80 sm:w-80"
            : "-bottom-10 -right-6 h-44 w-44",
          style.text,
        )}
      />
      <div className="absolute bottom-5 left-5 flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-lime" />
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
          Cmon Competition
        </span>
      </div>
    </div>
  );
}

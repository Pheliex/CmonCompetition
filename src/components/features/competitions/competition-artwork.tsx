import { CategoryGlyph } from "@/components/features/competitions/category-glyph";
import type { CategorySlug } from "@/types";

/**
 * Visual kartu dibuat dari CSS/SVG, bukan gambar eksternal, agar identitas
 * hitam-putih-lime konsisten untuk ketiga kategori tanpa aset tambahan.
 */
export function CompetitionArtwork({
  category,
  label,
  className,
}: {
  category: CategorySlug;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`relative h-40 overflow-hidden bg-ink text-white sm:h-44 ${className ?? ""}`}
    >
      <div className="grid-pattern absolute inset-0" />
      <div className="absolute left-5 top-5 h-1.5 w-10 bg-lime" />
      <p className="absolute left-5 top-9 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white/45">
        {label}
      </p>
      <CategoryGlyph
        category={category}
        className="absolute -bottom-8 -right-6 h-40 w-40 text-lime/70"
      />
      <div className="absolute bottom-5 left-5 flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-lime" />
        <span className="text-[11px] font-medium text-white/40">Cmon Competition</span>
      </div>
    </div>
  );
}

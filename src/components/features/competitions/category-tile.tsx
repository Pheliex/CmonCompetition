import Link from "next/link";
import { CategoryGlyph } from "@/components/features/competitions/category-glyph";
import { ArrowRightIcon } from "@/components/ui/icons";
import { CATEGORY_STYLE } from "@/lib/category-style";
import { cn } from "@/lib/utils";
import type { CategorySlug } from "@/types";

export function CategoryTile({
  category,
  count,
  featured = false,
}: {
  category: { slug: CategorySlug; label: string; description: string };
  count: number;
  featured?: boolean;
}) {
  const style = CATEGORY_STYLE[category.slug];

  return (
    <Link
      href={`/categories/${category.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink/15 hover:shadow-[0_26px_70px_-32px_rgba(11,15,20,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime",
        featured && "min-h-[280px] p-7 sm:p-8",
      )}
    >
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div
        className={cn(
          "pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100",
          style.glow,
        )}
      />

      {featured ? (
        <CategoryGlyph
          category={category.slug}
          className={cn(
            "pointer-events-none absolute -bottom-12 -right-8 h-56 w-56 opacity-[0.06] transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-3",
            style.text,
          )}
        />
      ) : null}

      <div className="relative flex items-start justify-between">
        <span
          className={cn(
            "grid place-items-center rounded-xl bg-ink text-lime transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110",
            featured ? "h-14 w-14" : "h-11 w-11",
          )}
        >
          <CategoryGlyph
            category={category.slug}
            className={featured ? "h-7 w-7" : "h-6 w-6"}
          />
        </span>
        <span className="rounded-full border border-line bg-canvas px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/45">
          {count} lomba
        </span>
      </div>

      <h3
        className={cn(
          "relative mt-6 font-display font-bold tracking-tight text-ink",
          featured ? "text-3xl sm:text-4xl" : "text-xl",
        )}
      >
        {category.label}
      </h3>
      <p
        className={cn(
          "relative mt-2 flex-1 leading-relaxed text-ink/60",
          featured ? "max-w-md text-base" : "text-sm",
        )}
      >
        {category.description}
      </p>

      <div className="relative mt-6 flex items-center justify-between border-t border-line pt-4">
        <span className="text-xs font-semibold text-ink/45 transition-colors group-hover:text-ink">
          Jelajahi kategori
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-canvas text-ink/40 transition-all duration-300 group-hover:bg-lime group-hover:text-ink">
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

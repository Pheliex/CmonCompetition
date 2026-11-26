import Link from "next/link";
import { CategoryGlyph } from "@/components/features/competitions/category-glyph";
import { ArrowRightIcon } from "@/components/ui/icons";
import type { CATEGORIES } from "@/lib/constants";

export function CategoryTile({
  category,
  count,
}: {
  category: (typeof CATEGORIES)[number];
  count: number;
}) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group flex h-full flex-col rounded-card border border-line bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
    >
      <div className="flex items-start justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-lg bg-ink text-lime">
          <CategoryGlyph category={category.slug} className="h-6 w-6" />
        </span>
        <ArrowRightIcon className="h-5 w-5 text-ink/25 transition-colors group-hover:text-ink" />
      </div>

      <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-ink">
        {category.label}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">
        {category.description}
      </p>
      <p className="mt-5 border-t border-line pt-4 text-xs font-semibold text-ink/40">
        {count} kompetisi tersedia
      </p>
    </Link>
  );
}

import Link from "next/link";
import { CategoryGlyph } from "@/components/features/competitions/category-glyph";
import { CompetitionGrid } from "@/components/features/competitions/competition-grid";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";
import { CATEGORIES } from "@/lib/constants";
import { CATEGORY_CONTENT } from "@/lib/data/categories";
import { countCompetitionsByCategory, getCompetitionsByCategory } from "@/lib/data/competitions";
import { formatCount } from "@/lib/format";
import type { CategorySlug } from "@/types";

export function CategoryLanding({ category }: { category: CategorySlug }) {
  const meta = CATEGORIES.find((item) => item.slug === category);
  const content = CATEGORY_CONTENT[category];
  const items = getCompetitionsByCategory(category);
  const count = countCompetitionsByCategory(category);

  if (!meta) return null;

  return (
    <>
      <section className="bg-ink py-16 text-white">
        <Container className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <Badge variant="solid">Kategori {meta.label}</Badge>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              {meta.label}
            </h1>
            <p className="mt-3 font-display text-lg font-semibold text-lime">
              {content.tagline}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
              {content.description}
            </p>
            <Link
              href="/competitions"
              className={buttonVariants({ variant: "primary", className: "mt-8" })}
            >
              Lihat semua kompetisi
            </Link>
          </div>

          <div className="relative hidden min-h-64 rounded-card border border-white/10 bg-white/5 p-8 lg:block">
            <div className="grid-pattern absolute inset-0 rounded-card" />
            <CategoryGlyph
              category={category}
              className="relative mx-auto h-40 w-40 text-lime/80"
            />
            <p className="absolute bottom-6 left-8 font-display text-xs font-bold uppercase tracking-[0.2em] text-white/40">
              {formatCount(count)} kompetisi tersedia
            </p>
          </div>
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <h2 className="font-display text-xl font-bold tracking-tight text-ink">
            Yang bisa Anda ikuti
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {content.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-3 rounded-card border border-line bg-white p-4 text-sm leading-relaxed text-ink/70"
              >
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                {highlight}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-xl font-bold tracking-tight text-ink">
              Kompetisi {meta.label}
            </h2>
            <Link
              href="/competitions"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/60 transition-colors hover:text-ink"
            >
              Semua kompetisi
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6">
            <CompetitionGrid
              competitions={items}
              emptyTitle={`Belum ada kompetisi ${meta.label}`}
              emptyDescription="Kompetisi pada kategori ini akan segera ditambahkan."
            />
          </div>
        </Container>
      </section>

      <nav aria-label="Kategori lain" className="border-t border-line py-10">
        <Container className="flex flex-wrap items-center gap-3">
          <span className="mr-2 text-xs font-semibold uppercase tracking-widest text-ink/40">
            Kategori lain
          </span>
          {CATEGORIES.map((item) => (
            <Link
              key={item.slug}
              href={`/categories/${item.slug}`}
              aria-current={item.slug === category ? "page" : undefined}
              className="rounded-full border border-line bg-white px-4 py-2 text-xs font-semibold text-ink/60 transition-colors hover:border-ink hover:text-ink aria-[current=page]:border-ink aria-[current=page]:bg-ink aria-[current=page]:text-white"
            >
              {item.label}
            </Link>
          ))}
        </Container>
      </nav>
    </>
  );
}

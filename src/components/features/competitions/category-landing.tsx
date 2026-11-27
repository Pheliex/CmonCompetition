import Link from "next/link";
import { CategoryGlyph } from "@/components/features/competitions/category-glyph";
import { CompetitionGrid } from "@/components/features/competitions/competition-grid";
import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";
import { CATEGORY_STYLE } from "@/lib/category-style";
import { CATEGORIES } from "@/lib/constants";
import { CATEGORY_CONTENT } from "@/lib/data/categories";
import {
  countCompetitionsByCategory,
  getCompetitionsByCategory,
} from "@/lib/data/competitions";
import { cn } from "@/lib/utils";
import type { CategorySlug } from "@/types";

export function CategoryLanding({ category }: { category: CategorySlug }) {
  const meta = CATEGORIES.find((item) => item.slug === category);
  const content = CATEGORY_CONTENT[category];
  const items = getCompetitionsByCategory(category);
  const count = countCompetitionsByCategory(category);
  const style = CATEGORY_STYLE[category];

  if (!meta) return null;

  return (
    <main id="main-content">
      <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-fine opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-[-20%] h-96 w-96 rounded-full bg-lime/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-8%] bottom-[-20%] h-96 w-96 rounded-full bg-mint/8 blur-3xl"
        />

        <Container className="relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <Badge
              variant="inverse"
              className="border-white/15 bg-white/[0.06] text-white/80"
            >
              <CategoryGlyph
                category={category}
                className={cn("h-3.5 w-3.5", style.text)}
              />
              Kategori {meta.label}
            </Badge>

            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              {meta.label}
            </h1>
            <p className={cn("mt-3 font-display text-lg font-semibold", style.text)}>
              {content.tagline}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/55 sm:text-base">
              {content.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/competitions"
                className={buttonVariants({ variant: "primary", size: "lg" })}
              >
                Lihat semua kompetisi
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                <CountUp value={count} /> kompetisi tersedia
              </span>
            </div>
          </div>

          <div className="relative hidden min-h-[340px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 lg:block">
            <div className="grid-pattern absolute inset-0 opacity-50" />
            <div
              aria-hidden="true"
              className={cn(
                "absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl",
                style.glow,
              )}
            />
            <div className="absolute inset-0 grid place-items-center">
              <div className="relative grid h-60 w-60 place-items-center rounded-full border border-white/10">
                <div className="absolute inset-6 rounded-full border border-white/10" />
                <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-white/15" />
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -right-1 top-10 h-3 w-3 rounded-full shadow-[0_0_18px_currentColor]",
                    style.bg,
                    style.text,
                  )}
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-8 -left-1 h-2 w-2 rounded-full bg-white/50"
                />
                <CategoryGlyph
                  category={category}
                  className={cn("h-32 w-32", style.text)}
                />
              </div>
            </div>
            <div className="absolute bottom-6 left-6">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
                Tersedia
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold text-white">
                <CountUp value={count} />{" "}
                <span className="text-sm font-semibold text-white/40">
                  kompetisi
                </span>
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <Reveal>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-ink/40">
              Yang bisa Anda ikuti
            </p>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Pilih tantangan {meta.label.toLowerCase()}
            </h2>
          </Reveal>

          <Stagger className="mt-6 grid gap-3 sm:grid-cols-3">
            {content.highlights.map((highlight, index) => (
              <StaggerItem key={highlight} className="h-full">
                <div className="group flex h-full gap-3 rounded-2xl border border-line bg-white p-5 text-sm leading-relaxed text-ink/65 transition-all duration-300 hover:-translate-y-1 hover:border-ink/15 hover:shadow-[0_20px_50px_-34px_rgba(11,15,20,0.35)]">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-ink text-lime">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/30">
                      0{index + 1}
                    </p>
                    <p className="mt-1">{highlight}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-ink/40">
                Katalog
              </p>
              <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                Kompetisi {meta.label}
              </h2>
            </div>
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
          <span className="mr-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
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
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { CategoryGlyph } from "@/components/features/competitions/category-glyph";
import { CategoryTile } from "@/components/features/competitions/category-tile";
import { CompetitionGrid } from "@/components/features/competitions/competition-grid";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { CATEGORIES } from "@/lib/constants";
import {
  countCompetitionsByCategory,
  getFeaturedCompetitions,
  getTotalRegistered,
} from "@/lib/data/competitions";
import { formatCount } from "@/lib/format";

export const metadata: Metadata = {
  title: "Beranda",
};

export default function Home() {
  const totalRegistered = getTotalRegistered();
  const featured = getFeaturedCompetitions();

  return (
    <main>
      <section className="bg-ink py-20 text-white">
        <Container className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <Badge variant="solid">Platform kompetisi</Badge>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
              Temukan lomba.{" "}
              <span className="text-lime">Tunjukkan kemampuanmu.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/60">
              Satu tempat untuk menemukan, mempublikasikan, dan mendaftar
              kompetisi di bidang game, pengembangan, dan olahraga.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/competitions"
                className={buttonVariants({ variant: "primary", size: "lg" })}
              >
                Jelajahi kompetisi
              </Link>
              <Link
                href="/categories/game"
                className={buttonVariants({ variant: "inverse", size: "lg" })}
              >
                Lihat kategori
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-6 text-sm">
              <div>
                <p className="font-display text-xl font-extrabold text-white">
                  3
                </p>
                <p className="text-xs text-white/40">Kategori lomba</p>
              </div>
              <div>
                <p className="font-display text-xl font-extrabold text-white">
                  {formatCount(featured.length)}+
                </p>
                <p className="text-xs text-white/40">Kompetisi pilihan</p>
              </div>
              <div>
                <p className="font-display text-xl font-extrabold text-white">
                  {formatCount(totalRegistered)}
                </p>
                <p className="text-xs text-white/40">Peserta terdaftar</p>
              </div>
            </div>
          </div>

          <div className="relative hidden rounded-card border border-white/10 bg-white/5 p-6 lg:block">
            <div className="grid-pattern pointer-events-none absolute inset-0 rounded-card" />
            <div className="relative space-y-3">
              {CATEGORIES.map((category) => (
                <div
                  key={category.slug}
                  className="flex items-center gap-4 rounded-lg border border-white/10 bg-ink/70 px-4 py-4"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-lime text-ink">
                    <CategoryGlyph category={category.slug} className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold">{category.label}</p>
                    <p className="text-xs text-white/40">
                      {formatCount(countCompetitionsByCategory(category.slug))} kompetisi tersedia
                    </p>
                  </div>
                  <ArrowRightIcon className="ml-auto h-4 w-4 shrink-0 text-lime" />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/40">
                Jelajahi
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                Tiga arena, satu platform
              </h2>
            </div>
            <Link
              href="/competitions"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/60 transition-colors hover:text-ink"
            >
              Lihat semua kompetisi
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {CATEGORIES.map((category) => (
              <CategoryTile
                key={category.slug}
                category={category}
                count={countCompetitionsByCategory(category.slug)}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/40">
                Pilihan kami
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                Kompetisi yang sedang ramai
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
          <div className="mt-8">
            <CompetitionGrid competitions={featured} />
          </div>
        </Container>
      </section>

      <section className="bg-ink py-16 text-white">
        <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              Siap ikut kompetisi berikutnya?
            </h2>
            <p className="mt-2 text-sm text-white/50">
              Saring berdasarkan kategori, status, atau kata kunci.
            </p>
          </div>
          <Link
            href="/competitions"
            className={buttonVariants({ variant: "primary", size: "lg" })}
          >
            Jelajahi kompetisi
          </Link>
        </Container>
      </section>
    </main>
  );
}

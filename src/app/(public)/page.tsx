import type { Metadata } from "next";
import Link from "next/link";
import { CategoryTile } from "@/components/features/competitions/category-tile";
import { CompetitionGrid } from "@/components/features/competitions/competition-grid";
import { FeaturedSpotlight } from "@/components/features/competitions/featured-spotlight";
import { DeadlineRadar } from "@/components/features/home/deadline-radar";
import { DeadlineTicker } from "@/components/features/home/deadline-ticker";
import { FinalCta } from "@/components/features/home/final-cta";
import { Hero } from "@/components/features/home/hero";
import { HowItWorks } from "@/components/features/home/how-it-works";
import { StatsBand } from "@/components/features/home/stats-band";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { CATEGORIES } from "@/lib/constants";
import {
  countCompetitionsByCategory,
  getAllCompetitions,
  getFeaturedCompetitions,
  getNextDeadline,
  getOpenCompetitions,
  getTotalQuota,
  getTotalRegistered,
  getUpcomingDeadlines,
} from "@/lib/data/competitions";

export const metadata: Metadata = {
  title: "Beranda",
};

export default function Home() {
  const totalRegistered = getTotalRegistered();
  const totalQuota = getTotalQuota();
  const featured = getFeaturedCompetitions(7);
  const spotlight = featured[0];
  const rest = featured.slice(1);
  const open = getOpenCompetitions();
  const nextDeadline = getNextDeadline() ?? getAllCompetitions()[0];
  const deadlines = getUpcomingDeadlines(4);

  const categories = CATEGORIES.map((category) => ({
    ...category,
    count: countCompetitionsByCategory(category.slug),
  }));

  return (
    <main id="main-content">
      <Hero
        nextDeadline={nextDeadline}
        openCount={open.length}
        totalRegistered={totalRegistered}
        categories={categories.map(({ slug, label, count }) => ({
          slug,
          label,
          count,
        }))}
      />

      <DeadlineTicker items={deadlines} />

      <section className="py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-ink/40">
                Jelajahi
              </p>
              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                Tiga arena, satu platform
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/55 sm:text-base">
                Pilih kategori yang paling dekat dengan minatmu, lalu saring
                kompetisi yang sedang dibuka.
              </p>
            </div>
            <Link
              href="/competitions"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/60 transition-colors hover:text-ink"
            >
              Lihat semua kompetisi
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <Stagger className="mt-8 grid gap-5 md:grid-cols-4">
            {categories.map((category, index) => (
              <StaggerItem
                key={category.slug}
                className={
                  index === 0
                    ? "h-full md:col-span-2 md:row-span-2"
                    : "h-full md:col-span-2"
                }
              >
                <CategoryTile
                  category={category}
                  count={category.count}
                  featured={index === 0}
                />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="border-y border-line bg-white py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-ink/40">
                Pilihan kami
              </p>
              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                Kompetisi yang sedang ramai
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/55 sm:text-base">
                Sorotan dari berbagai kategori, lengkap dengan jadwal, biaya,
                dan sisa kuota.
              </p>
            </div>
            <Link
              href="/competitions"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/60 transition-colors hover:text-ink"
            >
              Semua kompetisi
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <Reveal className="mt-8">
            <FeaturedSpotlight competition={spotlight} />
          </Reveal>

          <div className="mt-5">
            <CompetitionGrid competitions={rest} />
          </div>
        </Container>
      </section>

      <HowItWorks />

      <DeadlineRadar items={deadlines} />

      <StatsBand
        totalCompetitions={getAllCompetitions().length}
        openCount={open.length}
        totalRegistered={totalRegistered}
        totalQuota={totalQuota}
      />

      <FinalCta />
    </main>
  );
}

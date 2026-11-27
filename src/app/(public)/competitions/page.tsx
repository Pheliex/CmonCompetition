import type { Metadata } from "next";
import { CompetitionGrid } from "@/components/features/competitions/competition-grid";
import { FilterBar } from "@/components/features/competitions/filter-bar";
import { CountUp } from "@/components/motion/count-up";
import { Container } from "@/components/ui/container";
import { CATEGORIES } from "@/lib/constants";
import {
  filterCompetitions,
  getAllCompetitions,
  getOpenCount,
} from "@/lib/data/competitions";

export const metadata: Metadata = {
  title: "Jelajahi Kompetisi",
};

type RawSearchParams = {
  q?: string | string[];
  category?: string | string[];
  status?: string | string[];
};

const categoryValues = ["all", "game", "developer", "fisik"];
const statusValues = [
  "all",
  "open",
  "upcoming",
  "closed",
  "ongoing",
  "finished",
];

function firstValue(value: string | string[] | undefined) {
  return typeof value === "string" ? value : "";
}

export default async function CompetitionsPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  const params = await searchParams;
  const q = firstValue(params.q);
  const rawCategory = firstValue(params.category);
  const rawStatus = firstValue(params.status);
  const category = categoryValues.includes(rawCategory) ? rawCategory : "all";
  const status = statusValues.includes(rawStatus) ? rawStatus : "all";

  const results = filterCompetitions({ q, category, status });
  const totalCompetitions = getAllCompetitions().length;
  const openCount = getOpenCount();

  return (
    <main id="main-content">
      <section className="relative overflow-hidden bg-ink py-14 text-white sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-fine opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-[-30%] h-80 w-80 rounded-full bg-lime/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-10%] top-1/2 h-96 w-96 rounded-full bg-mint/8 blur-3xl"
        />
        <Container className="relative">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-lime/70">
                Katalog kompetisi
              </p>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Temukan kompetisi Anda
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/55 sm:text-base">
                Saring lomba berdasarkan kategori, status pendaftaran, atau kata
                kunci. Semua informasi dasar ada di satu tempat.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {[
                { value: totalCompetitions, label: "Kompetisi" },
                { value: openCount, label: "Dibuka" },
                { value: CATEGORIES.length, label: "Kategori" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-3 text-center sm:px-5 sm:py-4"
                >
                  <p className="font-display text-2xl font-extrabold text-lime sm:text-3xl">
                    <CountUp value={stat.value} />
                  </p>
                  <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-white/35 sm:text-[9px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-10">
        <FilterBar
          q={q}
          category={category}
          status={status}
          resultCount={results.length}
        />

        <div key={`${q}-${category}-${status}`} className="mt-8">
          <CompetitionGrid
            competitions={results}
            emptyTitle="Tidak ada kompetisi yang cocok"
            emptyDescription="Coba kata kunci lain atau hapus sebagian filter untuk melihat lebih banyak kompetisi."
            showReset
          />
        </div>
      </Container>
    </main>
  );
}

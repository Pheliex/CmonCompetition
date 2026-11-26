import type { Metadata } from "next";
import { CompetitionGrid } from "@/components/features/competitions/competition-grid";
import { FilterBar } from "@/components/features/competitions/filter-bar";
import { Container } from "@/components/ui/container";
import { filterCompetitions } from "@/lib/data/competitions";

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

  return (
    <main>
      <section className="border-b border-line bg-white py-12">
        <Container>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/40">
            Katalog kompetisi
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Temukan kompetisi Anda
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/60 sm:text-base">
            Saring lomba berdasarkan kategori, status pendaftaran, atau kata
            kunci.
          </p>
        </Container>
      </section>

      <Container className="py-10">
        <FilterBar
          q={q}
          category={category}
          status={status}
          resultCount={results.length}
        />

        <div className="mt-8">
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

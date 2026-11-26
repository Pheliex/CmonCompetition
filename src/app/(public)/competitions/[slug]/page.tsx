import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryGlyph } from "@/components/features/competitions/category-glyph";
import { CompetitionGrid } from "@/components/features/competitions/competition-grid";
import { CompetitionMeta } from "@/components/features/competitions/competition-meta";
import { RegistrationCta } from "@/components/features/competitions/registration-cta";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";
import { CATEGORIES } from "@/lib/constants";
import {
  getCompetitionBySlug,
  getPhase,
  getRelatedCompetitions,
  PHASE_LABEL,
} from "@/lib/data/competitions";
import { formatFee } from "@/lib/format";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const competition = getCompetitionBySlug(slug);

  if (!competition) return { title: "Kompetisi tidak ditemukan" };

  return {
    title: competition.title,
    description: competition.summary,
  };
}

export default async function CompetitionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const competition = getCompetitionBySlug(slug);

  if (!competition) notFound();

  const phase = getPhase(competition);
  const category = CATEGORIES.find((item) => item.slug === competition.category);
  const related = getRelatedCompetitions(slug);

  return (
    <main>
      <section className="bg-ink py-14 text-white">
        <Container>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-white/40">
            <Link href="/" className="hover:text-white">Beranda</Link>
            <span aria-hidden="true">/</span>
            <Link href="/competitions" className="hover:text-white">Kompetisi</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white/70">{competition.title}</span>
          </nav>

          <div className="mt-7 flex flex-wrap gap-2">
            <Badge variant="solid">
              <span className="flex items-center gap-1.5">
                <CategoryGlyph category={competition.category} className="h-3.5 w-3.5" />
                {category?.label ?? competition.category}
              </span>
            </Badge>
            <Badge variant="inverse">{PHASE_LABEL[phase]}</Badge>
          </div>

          <h1 className="mt-5 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            {competition.title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">
            {competition.summary}
          </p>

          <div className="mt-7 flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/50">
            <span>{competition.organizer}</span>
            <span>{competition.location}</span>
            <span>{formatFee(competition.registrationFee, competition.currency)}</span>
          </div>
        </Container>
      </section>

      <Container className="grid gap-10 py-12 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0">
          <section>
            <h2 className="font-display text-xl font-bold tracking-tight text-ink">
              Tentang kompetisi
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/70 sm:text-base">
              {competition.description}
            </p>
          </section>

          <section className="mt-10">
            <h2 className="font-display text-xl font-bold tracking-tight text-ink">
              Syarat dan ketentuan
            </h2>
            <ul className="mt-4 space-y-3">
              {competition.requirements.map((requirement) => (
                <li key={requirement} className="flex gap-3 text-sm leading-relaxed text-ink/70">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                  {requirement}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="font-display text-xl font-bold tracking-tight text-ink">
              Tag
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {competition.tags.map((tag) => (
                <Badge key={tag} variant="outline">{tag}</Badge>
              ))}
            </div>
          </section>

          <Link
            href="/competitions"
            className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-ink/60 transition-colors hover:text-ink"
          >
            <ArrowRightIcon className="h-4 w-4 rotate-180" />
            Kembali ke katalog
          </Link>
        </div>

        <aside className="space-y-5">
          <RegistrationCta phase={phase} />
          <CompetitionMeta competition={competition} />
        </aside>
      </Container>

      <section className="border-t border-line bg-white py-14">
        <Container>
          <h2 className="font-display text-xl font-bold tracking-tight text-ink">
            Kompetisi terkait
          </h2>
          <div className="mt-6">
            <CompetitionGrid
              competitions={related}
              emptyTitle="Belum ada kompetisi terkait"
              emptyDescription="Kompetisi lain pada kategori ini akan segera ditambahkan."
            />
          </div>
        </Container>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { CategoryGlyph } from "@/components/features/competitions/category-glyph";
import { CompetitionArtwork } from "@/components/features/competitions/competition-artwork";
import { CompetitionGrid } from "@/components/features/competitions/competition-grid";
import { CompetitionMeta } from "@/components/features/competitions/competition-meta";
import { CompetitionTimeline } from "@/components/features/competitions/competition-timeline";
import { RegistrationCta } from "@/components/features/competitions/registration-cta";
import { ShareButton } from "@/components/features/competitions/share-button";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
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
    <main id="main-content">
      <section className="relative overflow-hidden bg-ink py-12 text-white sm:py-16">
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
          className="pointer-events-none absolute right-[-8%] bottom-[-30%] h-96 w-96 rounded-full bg-mint/8 blur-3xl"
        />

        <Container className="relative">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/35"
          >
            <Link href="/" className="transition-colors hover:text-white">
              Beranda
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/competitions"
              className="transition-colors hover:text-white"
            >
              Kompetisi
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white/65">{competition.title}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="inverse">
                  <CategoryGlyph
                    category={competition.category}
                    className="h-3.5 w-3.5 text-lime"
                  />
                  {category?.label ?? competition.category}
                </Badge>
                <Badge variant={phase === "open" ? "solid" : "inverse"}>
                  {phase === "open" ? (
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink/60 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ink" />
                    </span>
                  ) : null}
                  {PHASE_LABEL[phase]}
                </Badge>
              </div>

              <h1 className="mt-5 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                {competition.title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/55 sm:text-base">
                {competition.summary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/45">
                <span>{competition.organizer}</span>
                <span className="h-1 w-1 rounded-full bg-white/20" />
                <span>{competition.location}</span>
                <span className="h-1 w-1 rounded-full bg-white/20" />
                <span>
                  {formatFee(competition.registrationFee, competition.currency)}
                </span>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="#pendaftaran"
                  className={buttonVariants({ variant: "primary", size: "lg" })}
                >
                  Lihat pendaftaran
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <ShareButton />
              </div>
            </div>

            <div className="h-64 overflow-hidden rounded-2xl border border-white/10 shadow-2xl sm:h-80">
              <ViewTransition
                name={`competition-artwork-${competition.slug}`}
                share="morph"
                default="none"
              >
                <CompetitionArtwork
                  category={competition.category}
                  label={category?.label ?? competition.category}
                  size="fill"
                />
              </ViewTransition>
            </div>
          </div>
        </Container>
      </section>

      <Container className="grid gap-10 py-12 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0">
          <Reveal>
            <section>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">
                Tentang
              </p>
              <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                Tentang kompetisi
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink/65 sm:text-base">
                {competition.description}
              </p>
            </section>
          </Reveal>

          <Reveal className="mt-10">
            <CompetitionTimeline competition={competition} />
          </Reveal>

          <Reveal className="mt-10">
            <section>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">
                Persyaratan
              </p>
              <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                Syarat dan ketentuan
              </h2>
              <ul className="mt-4 space-y-3">
                {competition.requirements.map((requirement) => (
                  <li
                    key={requirement}
                    className="flex gap-3 rounded-xl border border-line bg-white p-4 text-sm leading-relaxed text-ink/65"
                  >
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                    {requirement}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal className="mt-10">
            <section>
              <h2 className="font-display text-xl font-bold tracking-tight text-ink">
                Tag
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {competition.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </section>
          </Reveal>

          <Link
            href="/competitions"
            className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-ink/60 transition-colors hover:text-ink"
          >
            <ArrowRightIcon className="h-4 w-4 rotate-180" />
            Kembali ke katalog
          </Link>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <RegistrationCta competition={competition} phase={phase} />
          <CompetitionMeta competition={competition} />
        </aside>
      </Container>

      <section className="border-t border-line bg-white py-14">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">
                Lanjutkan
              </p>
              <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                Kompetisi terkait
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

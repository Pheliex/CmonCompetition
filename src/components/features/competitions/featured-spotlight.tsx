import Link from "next/link";
import { ViewTransition } from "react";
import { CompetitionArtwork } from "@/components/features/competitions/competition-artwork";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRightIcon,
  CalendarIcon,
  MapPinIcon,
  TicketIcon,
  UsersIcon,
} from "@/components/ui/icons";
import { CATEGORIES } from "@/lib/constants";
import { getPhase, PHASE_LABEL } from "@/lib/data/competitions";
import { formatDateRange, formatFee, formatQuota } from "@/lib/format";
import type { Competition } from "@/types";

export function FeaturedSpotlight({ competition }: { competition: Competition }) {
  const phase = getPhase(competition);
  const category =
    CATEGORIES.find((item) => item.slug === competition.category)?.label ??
    competition.category;

  const meta = [
    {
      icon: CalendarIcon,
      label: "Pelaksanaan",
      value: formatDateRange(competition.eventStart, competition.eventEnd),
    },
    {
      icon: TicketIcon,
      label: "Biaya",
      value: formatFee(competition.registrationFee, competition.currency),
    },
    {
      icon: UsersIcon,
      label: "Kuota",
      value: formatQuota(
        competition.registeredCount,
        competition.maxParticipants,
      ),
    },
    {
      icon: MapPinIcon,
      label: "Lokasi",
      value: competition.location,
    },
  ];

  return (
    <Link
      href={`/competitions/${competition.slug}`}
      className="group relative grid overflow-hidden rounded-3xl border border-white/10 bg-ink text-white shadow-[0_30px_80px_-40px_rgba(11,15,20,0.8)] transition-all duration-300 hover:-translate-y-1 hover:border-lime/30 lg:grid-cols-[0.95fr_1.05fr]"
    >
      <div className="relative min-h-[260px] overflow-hidden">
        <ViewTransition
          name={`competition-artwork-${competition.slug}`}
          share="morph"
          default="none"
        >
          <CompetitionArtwork
            category={competition.category}
            label={category}
            size="fill"
            className="min-h-[260px] sm:min-h-[320px]"
          />
        </ViewTransition>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
      </div>

      <div className="relative flex flex-col justify-center p-6 sm:p-9 lg:p-10">
        <div className="flex flex-wrap gap-2">
          <Badge variant="inverse">{category}</Badge>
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

        <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          {competition.title}
        </h3>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/55">
          {competition.summary}
        </p>

        <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {meta.map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5"
            >
              <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
              <div className="min-w-0">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
                  {item.label}
                </p>
                <p className="mt-0.5 truncate text-xs font-medium text-white/75">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
          <span className="truncate text-xs text-white/40">
            {competition.organizer}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-lime">
            Lihat detail
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}

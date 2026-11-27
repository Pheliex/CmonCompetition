import type { ReactNode } from "react";
import Link from "next/link";
import { ViewTransition } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  ArrowRightIcon,
  CalendarIcon,
  MapPinIcon,
  TicketIcon,
  UsersIcon,
} from "@/components/ui/icons";
import { CompetitionArtwork } from "@/components/features/competitions/competition-artwork";
import { Meter } from "@/components/motion/meter";
import { CATEGORIES } from "@/lib/constants";
import { getPhase, PHASE_LABEL } from "@/lib/data/competitions";
import { formatDateRange, formatFee, formatQuota } from "@/lib/format";
import type { Competition } from "@/types";

function MetaRow({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-canvas text-ink/35 [&>svg]:h-3.5 [&>svg]:w-3.5">
        {icon}
      </span>
      <span className="text-ink/40">{label}</span>
      <span className="ml-auto text-right font-medium text-ink/70">{value}</span>
    </div>
  );
}

export function categoryLabel(category: Competition["category"]) {
  return CATEGORIES.find((item) => item.slug === category)?.label ?? category;
}

export function CompetitionCard({ competition }: { competition: Competition }) {
  const phase = getPhase(competition);
  const href = `/competitions/${competition.slug}`;
  const quota =
    competition.maxParticipants && competition.maxParticipants > 0
      ? Math.round(
          (competition.registeredCount / competition.maxParticipants) * 100,
        )
      : null;

  return (
    <Card className="group relative flex h-full flex-col overflow-hidden rounded-2xl border-line/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-ink/15 hover:shadow-[0_26px_70px_-32px_rgba(11,15,20,0.45)]">
      <Link
        href={href}
        aria-label={`Lihat detail ${competition.title}`}
        className="relative block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-inset"
      >
        <ViewTransition
          name={`competition-artwork-${competition.slug}`}
          share="morph"
          default="none"
        >
          <CompetitionArtwork
            category={competition.category}
            label={categoryLabel(competition.category)}
            className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </ViewTransition>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="pointer-events-none absolute bottom-4 right-4 grid h-9 w-9 translate-y-2 place-items-center rounded-full bg-lime text-ink opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowRightIcon className="h-4 w-4" />
        </span>
      </Link>

      <CardHeader className="flex flex-wrap gap-2">
        <Badge variant="outline">{categoryLabel(competition.category)}</Badge>
        <Badge variant={phase === "open" ? "lime" : "neutral"}>
          {phase === "open" ? (
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
            </span>
          ) : null}
          {PHASE_LABEL[phase]}
        </Badge>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col">
        <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-ink">
          <Link href={href} className="transition-colors hover:text-ink/60">
            {competition.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/60">
          {competition.summary}
        </p>

        <div className="mt-5 grid gap-2 border-t border-line pt-4 text-xs text-ink/60">
          <MetaRow
            icon={<CalendarIcon />}
            label="Pelaksanaan"
            value={formatDateRange(competition.eventStart, competition.eventEnd)}
          />
          <MetaRow
            icon={<TicketIcon />}
            label="Biaya"
            value={formatFee(competition.registrationFee, competition.currency)}
          />
          <MetaRow
            icon={<UsersIcon />}
            label="Kuota"
            value={formatQuota(competition.registeredCount, competition.maxParticipants)}
          />
          <MetaRow
            icon={<MapPinIcon />}
            label="Lokasi"
            value={competition.location}
          />
        </div>

        {quota !== null ? (
          <div className="mt-4">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-ink/35">
              <span>Kuota terisi</span>
              <span>{quota}%</span>
            </div>
            <Meter value={quota} className="mt-1.5" />
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

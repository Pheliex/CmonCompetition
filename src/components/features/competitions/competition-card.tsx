import type { ReactNode } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  CalendarIcon,
  MapPinIcon,
  TicketIcon,
  UsersIcon,
} from "@/components/ui/icons";
import { CompetitionArtwork } from "@/components/features/competitions/competition-artwork";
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
      <span className="text-ink/35 [&>svg]:h-4 [&>svg]:w-4">{icon}</span>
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

  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link
        href={href}
        aria-label={`Lihat detail ${competition.title}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-inset"
      >
        <CompetitionArtwork
          category={competition.category}
          label={categoryLabel(competition.category)}
        />
      </Link>

      <CardHeader className="flex flex-wrap gap-2">
        <Badge variant="outline">{categoryLabel(competition.category)}</Badge>
        <Badge variant={phase === "open" ? "lime" : "neutral"}>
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
      </CardContent>
    </Card>
  );
}

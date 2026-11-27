import { Meter } from "@/components/motion/meter";
import { Card } from "@/components/ui/card";
import { CalendarIcon, MapPinIcon, TicketIcon, UsersIcon } from "@/components/ui/icons";
import { formatDateRange, formatFee, formatQuota } from "@/lib/format";
import type { Competition } from "@/types";

export function CompetitionMeta({ competition }: { competition: Competition }) {
  const rows = [
    {
      icon: CalendarIcon,
      label: "Periode pendaftaran",
      value: formatDateRange(competition.registrationStart, competition.registrationEnd),
    },
    {
      icon: CalendarIcon,
      label: "Pelaksanaan",
      value: formatDateRange(competition.eventStart, competition.eventEnd),
    },
    {
      icon: TicketIcon,
      label: "Biaya pendaftaran",
      value: formatFee(competition.registrationFee, competition.currency),
    },
    {
      icon: UsersIcon,
      label: "Kuota peserta",
      value: formatQuota(competition.registeredCount, competition.maxParticipants),
    },
    {
      icon: MapPinIcon,
      label: "Lokasi",
      value: competition.isOnline ? `${competition.location} (online)` : competition.location,
    },
    {
      icon: MapPinIcon,
      label: "Penyelenggara",
      value: competition.organizer,
    },
  ];

  const quota =
    competition.maxParticipants && competition.maxParticipants > 0
      ? Math.round(
          (competition.registeredCount / competition.maxParticipants) * 100,
        )
      : null;

  return (
    <Card className="p-5 sm:p-6">
      <h2 className="font-display text-base font-bold tracking-tight text-ink">
        Informasi kompetisi
      </h2>
      <dl className="mt-4 divide-y divide-line">
        {rows.map((row) => (
          <div key={row.label} className="flex gap-3 py-3 first:pt-0 last:pb-0">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-canvas text-ink/45">
              <row.icon className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink/40">
                {row.label}
              </dt>
              <dd className="mt-0.5 break-words text-sm font-medium text-ink/80">
                {row.value}
              </dd>
            </div>
          </div>
        ))}
      </dl>

      {quota !== null ? (
        <div className="mt-4 border-t border-line pt-4">
          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-ink/35">
            <span>Kuota terisi</span>
            <span>{quota}%</span>
          </div>
          <Meter value={quota} className="mt-2" />
        </div>
      ) : null}
    </Card>
  );
}

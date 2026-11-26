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

  return (
    <Card className="p-6">
      <h2 className="font-display text-base font-bold tracking-tight text-ink">
        Informasi kompetisi
      </h2>
      <dl className="mt-4 space-y-4">
        {rows.map((row) => (
          <div key={row.label} className="flex gap-3">
            <row.icon className="mt-0.5 h-4 w-4 shrink-0 text-ink/35" />
            <div className="min-w-0">
              <dt className="text-xs text-ink/45">{row.label}</dt>
              <dd className="mt-0.5 break-words text-sm font-medium text-ink/80">
                {row.value}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </Card>
  );
}

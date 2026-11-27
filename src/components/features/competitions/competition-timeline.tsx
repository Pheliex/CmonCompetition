import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CheckIcon } from "@/components/ui/icons";
import {
  CATALOG_REFERENCE_DATE,
  getPhase,
  PHASE_LABEL,
} from "@/lib/data/competitions";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Competition } from "@/types";

export function CompetitionTimeline({
  competition,
}: {
  competition: Competition;
}) {
  const now = Date.parse(CATALOG_REFERENCE_DATE);
  const phase = getPhase(competition);
  const steps = [
    {
      label: "Pendaftaran dibuka",
      date: competition.registrationStart,
      reached: now >= Date.parse(competition.registrationStart),
    },
    {
      label: "Pendaftaran ditutup",
      date: competition.registrationEnd,
      reached: now >= Date.parse(competition.registrationEnd),
    },
    {
      label: "Pelaksanaan",
      date: competition.eventStart,
      reached: now >= Date.parse(competition.eventStart),
    },
    {
      label: "Selesai",
      date: competition.eventEnd,
      reached: now >= Date.parse(competition.eventEnd),
    },
  ];

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-lg font-bold tracking-tight text-ink">
          Linimasa kompetisi
        </h2>
        <Badge variant={phase === "open" ? "lime" : "neutral"}>
          {PHASE_LABEL[phase]}
        </Badge>
      </div>

      <ol className="mt-5">
        {steps.map((step, index) => (
          <li key={step.label} className="relative flex gap-3 pb-5 last:pb-0">
            {index < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-[11px] top-6 h-[calc(100%-12px)] w-px",
                  step.reached ? "bg-lime" : "bg-line",
                )}
              />
            ) : null}
            <span
              className={cn(
                "relative z-10 mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border",
                step.reached
                  ? "border-lime bg-lime text-ink"
                  : "border-line bg-white text-ink/25",
              )}
            >
              {step.reached ? (
                <CheckIcon className="h-3.5 w-3.5" />
              ) : (
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p
                className={cn(
                  "text-sm font-semibold",
                  step.reached ? "text-ink" : "text-ink/45",
                )}
              >
                {step.label}
              </p>
              <p className="mt-0.5 text-xs text-ink/40">
                {formatDate(step.date)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Card>
  );
}

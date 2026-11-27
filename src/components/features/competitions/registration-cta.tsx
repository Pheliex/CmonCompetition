import { Countdown } from "@/components/motion/countdown";
import { Meter } from "@/components/motion/meter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PHASE_LABEL } from "@/lib/data/competitions";
import { formatQuota } from "@/lib/format";
import type { Competition, CompetitionPhase } from "@/types";

export function RegistrationCta({
  competition,
  phase,
}: {
  competition: Competition;
  phase: CompetitionPhase;
}) {
  const isOpen = phase === "open";
  const isUpcoming = phase === "upcoming";
  const quota =
    competition.maxParticipants && competition.maxParticipants > 0
      ? Math.round(
          (competition.registeredCount / competition.maxParticipants) * 100,
        )
      : null;

  return (
    <div
      id="pendaftaran"
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-white"
    >
      <div className="border-b border-line bg-canvas p-5">
        <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-ink/40">
          Pendaftaran
        </p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="font-display text-lg font-bold text-ink">
            {PHASE_LABEL[phase]}
          </p>
          <Badge variant={isOpen ? "lime" : "neutral"}>
            {isOpen ? "Dibuka" : isUpcoming ? "Segera" : "Info"}
          </Badge>
        </div>
      </div>

      <div className="p-5">
        {isOpen ? (
          <>
            <p className="text-xs text-ink/50">Pendaftaran ditutup dalam</p>
            <Countdown
              date={competition.registrationEnd}
              tone="light"
              className="mt-2"
            />
          </>
        ) : (
          <p className="text-sm leading-relaxed text-ink/60">
            {isUpcoming
              ? "Pendaftaran untuk kompetisi ini akan segera dibuka. Pantau halaman ini untuk informasi terbaru."
              : "Pendaftaran untuk kompetisi ini sudah ditutup. Anda tetap dapat membaca informasi dan persyaratannya."}
          </p>
        )}

        {quota !== null ? (
          <div className="mt-5">
            <div className="flex items-center justify-between text-xs text-ink/45">
              <span>Kuota peserta</span>
              <span className="font-medium text-ink/70">
                {formatQuota(
                  competition.registeredCount,
                  competition.maxParticipants,
                )}
              </span>
            </div>
            <Meter value={quota} className="mt-2" />
          </div>
        ) : null}

        <Button
          disabled
          variant={isOpen ? "primary" : "secondary"}
          className="mt-5 w-full"
        >
          {isOpen ? "Pendaftaran segera hadir" : "Pendaftaran tidak tersedia"}
        </Button>
        <p className="mt-3 text-center text-[11px] leading-relaxed text-ink/40">
          Alur pendaftaran peserta akan tersedia pada fase berikutnya.
        </p>
      </div>
    </div>
  );
}

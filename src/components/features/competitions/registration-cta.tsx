import { Button } from "@/components/ui/button";
import { PHASE_LABEL } from "@/lib/data/competitions";
import type { CompetitionPhase } from "@/types";

/**
 * Placeholder Fase 1 — alur pendaftaran baru diimplementasikan pada Fase 3.
 * Tombol sengaja dinonaktifkan agar tidak menjanjikan fungsi yang belum ada.
 */
export function RegistrationCta({ phase }: { phase: CompetitionPhase }) {
  return (
    <div className="rounded-card border border-line bg-white p-5">
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/40">
        Pendaftaran
      </p>
      <p className="mt-2 font-display text-lg font-bold text-ink">
        {PHASE_LABEL[phase]}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-ink/60">
        Fitur pendaftaran peserta akan tersedia setelah tahap peserta
        diimplementasikan.
      </p>
      <Button disabled variant={phase === "open" ? "primary" : "secondary"} className="mt-4 w-full">
        {phase === "open" ? "Pendaftaran segera hadir" : "Pendaftaran tidak tersedia"}
      </Button>
    </div>
  );
}

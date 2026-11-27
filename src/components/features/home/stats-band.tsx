import Link from "next/link";
import { CountUp } from "@/components/motion/count-up";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon } from "@/components/ui/icons";

export function StatsBand({
  totalCompetitions,
  openCount,
  totalRegistered,
  totalQuota,
}: {
  totalCompetitions: number;
  openCount: number;
  totalRegistered: number;
  totalQuota: number;
}) {
  const stats = [
    { value: totalCompetitions, label: "Kompetisi terdaftar", suffix: "" },
    { value: openCount, label: "Pendaftaran dibuka", suffix: "" },
    { value: totalRegistered, label: "Peserta terdaftar", suffix: "+" },
    { value: totalQuota, label: "Total kuota tersedia", suffix: "" },
  ];

  return (
    <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-fine opacity-30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-[-20%] h-80 w-80 rounded-full bg-lime/10 blur-3xl"
      />
      <Container className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-lime/70">
            Dirancang untuk bertanding
          </p>
          <h2 className="mt-3 max-w-xl font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
            Satu katalog untuk semua arena kompetisi.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/50">
            Dari turnamen game sampai hackathon dan lomba fisik. Bandingkan
            jadwal, biaya, dan kuota sebelum memutuskan arena berikutnya.
          </p>
          <Link
            href="/competitions"
            className={buttonVariants({
              variant: "primary",
              size: "lg",
              className: "mt-7",
            })}
          >
            Jelajahi katalog
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-lime/25 hover:bg-white/[0.06]"
            >
              <p className="font-display text-3xl font-extrabold text-lime sm:text-4xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-white/35">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

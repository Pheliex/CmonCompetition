import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon } from "@/components/ui/icons";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-lime py-16 text-ink sm:py-20">
      <div
        aria-hidden="true"
        className="bg-grid-dark pointer-events-none absolute inset-0 opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/30 blur-3xl"
      />
      <Container className="relative flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-ink/50">
            Jangan ketinggalan
          </p>
          <h2 className="mt-3 max-w-xl font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            Siap ikut kompetisi berikutnya?
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink/60">
            Saring berdasarkan kategori, status, atau kata kunci. Temukan arena
            yang paling sesuai dengan kemampuanmu.
          </p>
        </div>
        <Link
          href="/competitions"
          className={buttonVariants({
            variant: "inverse",
            size: "lg",
            className: "shrink-0",
          })}
        >
          Jelajahi kompetisi
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </Container>
    </section>
  );
}

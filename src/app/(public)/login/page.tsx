import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Masuk",
};

export default function LoginPage() {
  return (
    <main
      id="main-content"
      className="relative overflow-hidden bg-ink py-24 text-white sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-fine opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-lime/12 blur-3xl"
      />
      <Container className="relative max-w-lg text-center">
        <Badge variant="inverse" className="border-lime/25 bg-lime/10 text-lime">
          Akun peserta
        </Badge>
        <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Masuk ke Cmon Competition!
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-white/50">
          Fitur akun, pendaftaran peserta, dan dashboard organizer sedang
          disiapkan. Sementara itu, Anda tetap dapat menjelajahi seluruh katalog
          kompetisi publik.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/competitions"
            className={buttonVariants({ variant: "primary", size: "lg" })}
          >
            Jelajahi kompetisi
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link
            href="/"
            className={buttonVariants({ variant: "secondary", size: "lg" })}
          >
            Kembali ke beranda
          </Link>
        </div>
        <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.18em] text-white/25">
          Fase 1 · Katalog publik
        </p>
      </Container>
    </main>
  );
}

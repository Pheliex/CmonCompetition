import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { siteConfig } from "@/config/site";

const platformLinks = [
  { label: "Jelajahi kompetisi", href: "/competitions" },
  { label: "Tentang & tim", href: "/tentang" },
  { label: "Masuk", href: "/login" },
];

export function SiteFooter() {
  return (
    <footer className="overflow-hidden border-t border-white/10 bg-ink text-white">
      <div className="relative border-b border-white/10 py-8">
        <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-30" />
        <div className="relative flex w-max animate-marquee-slow items-center gap-8 whitespace-nowrap font-display text-6xl font-extrabold tracking-tighter text-white/[0.045] sm:text-8xl">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index} aria-hidden={index > 0}>
              CMON COMPETITION! <span className="text-lime/20">•</span>
            </span>
          ))}
        </div>
      </div>

      <Container className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-lime font-display text-sm font-extrabold text-ink">
              C!
            </span>
            <span className="font-display text-base font-extrabold tracking-tight">
              {siteConfig.name}
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
            {siteConfig.description} Temukan arena yang cocok, siapkan tim, dan
            bertanding.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Fase 1 · Katalog publik
          </p>
          <Link
            href="/tentang"
            className="mt-6 flex w-fit items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-2.5 pr-4 transition-colors hover:border-white/20"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white p-1">
              <Image
                src={siteConfig.school.logo}
                alt={`Logo ${siteConfig.school.name}`}
                width={32}
                height={39}
                className="h-auto w-8"
              />
            </span>
            <span className="text-xs leading-snug text-white/55">
              Proyek siswa XI C
              <br />
              <span className="font-semibold text-white/80">
                {siteConfig.school.name}
              </span>
            </span>
          </Link>
        </div>

        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-white/35">
            Kategori
          </p>
          <nav aria-label="Navigasi kategori" className="mt-4 flex flex-col gap-2.5">
            {siteConfig.nav
              .filter((item) => item.href.startsWith("/categories/"))
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group inline-flex w-fit items-center gap-1.5 text-sm text-white/55 transition-colors hover:text-white"
                >
                  {item.label}
                  <ArrowRightIcon className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>
              ))}
          </nav>
        </div>

        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-white/35">
            Platform
          </p>
          <nav aria-label="Navigasi platform" className="mt-4 flex flex-col gap-2.5">
            {platformLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group inline-flex w-fit items-center gap-1.5 text-sm text-white/55 transition-colors hover:text-white"
              >
                {item.label}
                <ArrowRightIcon className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
              </Link>
            ))}
          </nav>
        </div>
      </Container>

      <Container className="flex flex-col gap-3 border-t border-white/10 py-5 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {siteConfig.copyrightYear} {siteConfig.name}
        </p>
        <div className="flex items-center gap-4">
          <span>Dibangun untuk komunitas kompetisi Indonesia.</span>
          <a
            href="#top"
            className="font-semibold text-white/55 transition-colors hover:text-lime"
          >
            Kembali ke atas
          </a>
        </div>
      </Container>
    </footer>
  );
}

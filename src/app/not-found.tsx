import Link from "next/link";
import { CategoryGlyph } from "@/components/features/competitions/category-glyph";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { CATEGORIES } from "@/lib/constants";

export default function NotFound() {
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
      <Container className="relative text-center">
        <Badge variant="inverse" className="border-lime/25 bg-lime/10 text-lime">
          404 · Halaman tidak ditemukan
        </Badge>
        <p
          aria-hidden="true"
          className="text-stroke mt-8 animate-float font-display text-[6rem] font-extrabold leading-none tracking-tighter sm:text-[10rem]"
        >
          404
        </p>
        <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
          Arena ini belum tersedia
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/50">
          Halaman yang Anda cari mungkin sudah dipindahkan atau tautannya salah.
          Kembali ke katalog untuk menemukan kompetisi lain.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className={buttonVariants({ variant: "primary", size: "lg" })}
          >
            Kembali ke beranda
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link
            href="/competitions"
            className={buttonVariants({ variant: "secondary", size: "lg" })}
          >
            Jelajahi kompetisi
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white/55 transition-colors hover:border-lime/30 hover:text-white"
            >
              <CategoryGlyph category={category.slug} className="h-3.5 w-3.5 text-lime" />
              {category.label}
            </Link>
          ))}
        </div>
      </Container>
    </main>
  );
}

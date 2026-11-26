import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function CompetitionNotFound() {
  return (
    <main className="py-24">
      <Container className="text-center">
        <p className="font-display text-sm font-bold text-ink/40">404</p>
        <h1 className="mt-2 font-display text-2xl font-extrabold text-ink">
          Kompetisi tidak ditemukan
        </h1>
        <p className="mt-3 text-sm text-ink/60">
          Tautan mungkin salah atau kompetisi sudah tidak tersedia.
        </p>
        <Link
          href="/competitions"
          className={buttonVariants({ className: "mt-6" })}
        >
          Kembali ke katalog
        </Link>
      </Container>
    </main>
  );
}

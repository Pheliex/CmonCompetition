import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <main className="py-24">
      <Container className="text-center">
        <p className="font-display text-sm font-bold text-ink/40">404</p>
        <h1 className="mt-2 font-display text-2xl font-extrabold text-ink">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-3 text-sm text-ink/60">
          Halaman yang Anda cari belum tersedia.
        </p>
        <Link href="/" className={buttonVariants({ className: "mt-6" })}>
          Kembali ke beranda
        </Link>
      </Container>
    </main>
  );
}

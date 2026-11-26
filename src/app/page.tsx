import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <main>
      <section className="bg-ink py-20 text-white">
        <Container>
          <Badge variant="lime">Fase 0 — Fondasi</Badge>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            {siteConfig.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/60">
            {siteConfig.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/competitions"
              className={buttonVariants({ variant: "primary" })}
            >
              Jelajahi kompetisi
            </Link>
            <Link
              href="/login"
              className={buttonVariants({ variant: "secondary" })}
            >
              Masuk
            </Link>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <Card className="max-w-2xl">
            <CardHeader>
              <CardTitle>Fondasi antarmuka siap</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-ink/60">
                Sistem desain, navigasi, dan komponen dasar telah dibuat.
                Halaman kompetisi, autentikasi, serta dashboard peserta,
                organizer, dan admin hadir pada fase berikutnya.
              </p>
            </CardContent>
          </Card>
        </Container>
      </section>
    </main>
  );
}

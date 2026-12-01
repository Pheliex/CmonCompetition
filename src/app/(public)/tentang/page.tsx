import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Tentang",
  description:
    "Latar belakang, tujuan, dan tim pengembang Cmon Competition! dari SMK Telekomunikasi Tunas Harapan.",
};

const goals = [
  {
    title: "Satu tempat untuk semua lomba",
    description:
      "Informasi lomba game, developer, dan olahraga dikumpulkan dalam satu katalog sehingga peserta tidak perlu mencari di banyak akun media sosial.",
  },
  {
    title: "Informasi yang lengkap dan jelas",
    description:
      "Setiap lomba menampilkan jadwal, biaya, kuota, lokasi, dan syarat peserta dengan format yang sama dan mudah dibandingkan.",
  },
  {
    title: "Tidak ketinggalan tenggat",
    description:
      "Penanda sisa waktu dan radar tenggat membantu peserta mendaftar sebelum pendaftaran ditutup.",
  },
];

function initials(name: string) {
  return name
    .replace(/\./g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function AboutPage() {
  const { school, team } = siteConfig;

  return (
    <main id="main-content">
      <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-fine opacity-35"
        />
        <Container className="relative">
          <Badge
            variant="inverse"
            className="border-lime/25 bg-lime/10 text-lime"
          >
            Tentang proyek
          </Badge>
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Dibuat oleh siswa, untuk siapa pun yang ingin bertanding.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/55 sm:text-base">
            Cmon Competition! adalah proyek kelompok siswa kelas XI C{" "}
            {school.name}. Kami membangunnya karena informasi lomba sering
            tersebar di poster, grup chat, dan media sosial sehingga mudah
            terlewat.
          </p>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-ink/40">
            Tujuan
          </p>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Kenapa platform ini ada
          </h2>
          <Stagger className="mt-8 grid gap-5 md:grid-cols-3">
            {goals.map((goal, index) => (
              <StaggerItem key={goal.title} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-6">
                  <span className="font-mono text-3xl font-bold leading-none text-ink/[0.12]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-ink">
                    {goal.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/55">
                    {goal.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="border-y border-line bg-white py-20">
        <Container>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-ink/40">
            Tim pengembang
          </p>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Kelompok XI C
          </h2>
          <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <StaggerItem key={member.name} className="h-full">
                <div className="flex h-full flex-col items-start rounded-2xl border border-line bg-canvas p-6">
                  <span className="grid h-14 w-14 place-items-center rounded-xl bg-ink font-display text-lg font-extrabold text-lime">
                    {initials(member.name)}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-ink">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-ink/55">{member.role}</p>
                  <span className="mt-4 rounded-full border border-line bg-white px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/55">
                    Kelas {member.className}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start gap-8 rounded-3xl border border-line bg-white p-8 sm:flex-row sm:items-center sm:p-10">
              <Image
                src={school.logo}
                alt={`Logo ${school.name}`}
                width={120}
                height={139}
                className="h-auto w-24 shrink-0 sm:w-28"
              />
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-ink/40">
                  Asal sekolah
                </p>
                <h2 className="mt-2 font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                  {school.name}
                </h2>
                <p className="mt-1 text-sm text-ink/55">{school.foundation}</p>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/55">
                  {school.address}
                </p>
                <a
                  href={school.website}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex text-sm font-semibold text-ink underline decoration-lime decoration-2 underline-offset-4"
                >
                  tunasharapan.info
                </a>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 flex flex-wrap gap-3">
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
        </Container>
      </section>
    </main>
  );
}

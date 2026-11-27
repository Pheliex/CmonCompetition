import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Container } from "@/components/ui/container";
import { CheckIcon, SearchIcon, TicketIcon } from "@/components/ui/icons";

const steps = [
  {
    icon: SearchIcon,
    title: "Jelajahi kompetisi",
    description:
      "Saring berdasarkan kategori, status pendaftaran, atau kata kunci. Semua informasi penting ada di satu halaman.",
  },
  {
    icon: CheckIcon,
    title: "Siapkan tim & karya",
    description:
      "Baca syarat, cek jadwal, dan siapkan tim atau karya. Pastikan semua berkas dan perangkat sudah sesuai.",
  },
  {
    icon: TicketIcon,
    title: "Daftar & bertanding",
    description:
      "Ikuti alur pendaftaran penyelenggara, pantau pengumuman, dan tampil di arena yang Anda pilih.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20">
      <Container>
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-ink/40">
            Cara ikut
          </p>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Dari menemukan lomba sampai masuk arena
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/55 sm:text-base">
            Tiga langkah sederhana. Tidak perlu berpindah-pindah platform untuk
            mencari informasi dasar.
          </p>
        </div>

        <Stagger className="relative mt-10 grid gap-5 md:grid-cols-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[52px] hidden h-px bg-line md:block"
          />
          {steps.map((step, index) => (
            <StaggerItem key={step.title} className="h-full">
              <div className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink/15 hover:shadow-[0_24px_60px_-36px_rgba(11,15,20,0.4)]">
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-lime transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                    <step.icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-4xl font-bold leading-none text-ink/[0.07]">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/55">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

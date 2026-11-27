import Link from "next/link";
import { CategoryGlyph } from "@/components/features/competitions/category-glyph";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { CATEGORY_STYLE } from "@/lib/category-style";
import { CATEGORIES } from "@/lib/constants";
import { CATALOG_REFERENCE_DATE } from "@/lib/data/competitions";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Competition } from "@/types";

function remainingLabel(registrationEnd: string) {
  const days = Math.ceil(
    (Date.parse(registrationEnd) - Date.parse(CATALOG_REFERENCE_DATE)) / 86_400_000,
  );

  if (days <= 0) return "Tutup hari ini";
  if (days === 1) return "1 hari lagi";
  return `${days} hari lagi`;
}

export function DeadlineRadar({ items }: { items: Competition[] }) {
  if (items.length === 0) return null;

  return (
    <section className="pb-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-ink/40">
              Radar deadline
            </p>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Jangan sampai terlewat
            </h2>
          </div>
          <Link
            href="/competitions?status=open"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/60 transition-colors hover:text-ink"
          >
            Lihat semua yang dibuka
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <Stagger className="mt-8 overflow-hidden rounded-2xl border border-line bg-white">
          {items.map((competition) => {
            const style = CATEGORY_STYLE[competition.category];
            const category =
              CATEGORIES.find((item) => item.slug === competition.category)
                ?.label ?? competition.category;
            const days = Math.ceil(
              (Date.parse(competition.registrationEnd) -
                Date.parse(CATALOG_REFERENCE_DATE)) /
                86_400_000,
            );

            return (
              <StaggerItem key={competition.slug}>
                <Link
                  href={`/competitions/${competition.slug}`}
                  className="group flex flex-col gap-4 border-b border-line px-5 py-5 transition-colors last:border-b-0 hover:bg-canvas sm:flex-row sm:items-center sm:px-6"
                >
                  <span
                    className={cn(
                      "grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink",
                      style.text,
                    )}
                  >
                    <CategoryGlyph
                      category={competition.category}
                      className="h-5 w-5"
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">
                      <span>{category}</span>
                      <span className="h-1 w-1 rounded-full bg-ink/20" />
                      <span className="truncate">{competition.organizer}</span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold tracking-tight text-ink transition-colors group-hover:text-ink/70">
                      {competition.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="text-left sm:text-right">
                      <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/35">
                        Tutup
                      </p>
                      <p className="text-sm font-semibold text-ink/75">
                        {formatDate(competition.registrationEnd)}
                      </p>
                    </div>
                    <Badge variant={days <= 7 ? "lime" : "neutral"}>
                      {remainingLabel(competition.registrationEnd)}
                    </Badge>
                    <ArrowRightIcon className="hidden h-4 w-4 text-ink/25 transition-all duration-300 group-hover:translate-x-1 group-hover:text-ink sm:block" />
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}

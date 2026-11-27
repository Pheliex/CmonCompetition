"use client";

import Link from "next/link";
import { motion, type Variants } from "motion/react";
import { CategoryGlyph } from "@/components/features/competitions/category-glyph";
import { CountUp } from "@/components/motion/count-up";
import { Countdown } from "@/components/motion/countdown";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { CATEGORY_STYLE } from "@/lib/category-style";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CategorySlug, Competition } from "@/types";

type HeroCategory = {
  slug: CategorySlug;
  label: string;
  count: number;
};

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero({
  nextDeadline,
  openCount,
  totalRegistered,
  categories,
}: {
  nextDeadline: Competition;
  openCount: number;
  totalRegistered: number;
  categories: HeroCategory[];
}) {
  const stats = [
    { value: categories.length, label: "Kategori lomba" },
    { value: openCount, label: "Pendaftaran dibuka" },
    { value: totalRegistered, label: "Peserta terdaftar", suffix: "+" },
  ];

  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-fine opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-[-12%] h-[420px] w-[420px] rounded-full bg-lime/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-1/3 h-[520px] w-[520px] rounded-full bg-mint/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="bg-noise pointer-events-none absolute inset-0 opacity-[0.04]"
      />

      <Container className="relative grid gap-14 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={itemVariants}>
            <Badge variant="inverse" className="border-lime/25 bg-lime/10 text-lime">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime" />
              </span>
              Platform kompetisi
            </Badge>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Temukan lomba.{" "}
            <span className="relative inline-block text-lime">
              Tunjukkan kemampuanmu.
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
                className="absolute -bottom-1 left-0 h-1 w-full origin-left rounded-full bg-lime/35"
              />
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/55"
          >
            Satu tempat untuk menemukan, membandingkan, dan mengikuti kompetisi
            di bidang game, pengembangan, dan olahraga.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              href="/competitions"
              className={buttonVariants({ variant: "primary", size: "lg" })}
            >
              Jelajahi kompetisi
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/categories/game"
              className={buttonVariants({ variant: "secondary", size: "lg" })}
            >
              Lihat kategori
            </Link>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-white/35">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-5 rounded-[2rem] bg-lime/10 blur-2xl"
          />
          <div className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-xl sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                Deadline terdekat
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-lime/30 bg-lime/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-lime">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />
                Live
              </span>
            </div>

            <p className="mt-4 font-display text-2xl font-bold leading-snug">
              {nextDeadline.title}
            </p>
            <p className="mt-1 text-xs text-white/45">
              {nextDeadline.organizer}
            </p>

            <Countdown
              date={nextDeadline.registrationEnd}
              className="mt-5"
            />

            <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
                  Tutup
                </p>
                <p className="mt-1 text-sm font-medium text-white/75">
                  {formatDate(nextDeadline.registrationEnd)}
                </p>
              </div>
              <Link
                href={`/competitions/${nextDeadline.slug}`}
                className={buttonVariants({ variant: "primary", size: "sm" })}
              >
                Lihat detail
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {categories.map((category) => {
              const style = CATEGORY_STYLE[category.slug];
              return (
                <div
                  key={category.slug}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 backdrop-blur-md transition-colors hover:border-white/20 hover:bg-white/[0.07]"
                >
                  <span
                    className={cn(
                      "grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/[0.06]",
                      style.text,
                    )}
                  >
                    <CategoryGlyph
                      category={category.slug}
                      className="h-4 w-4"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-white">
                      {category.label}
                    </p>
                    <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/35">
                      {category.count} lomba
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

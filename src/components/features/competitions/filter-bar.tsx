"use client";

import { useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { CategoryGlyph } from "@/components/features/competitions/category-glyph";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SearchIcon } from "@/components/ui/icons";
import { CATEGORIES } from "@/lib/constants";
import { formatCount } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CategorySlug } from "@/types";

const statusOptions = [
  { value: "all", label: "Semua status" },
  { value: "open", label: "Pendaftaran dibuka" },
  { value: "upcoming", label: "Segera dibuka" },
  { value: "closed", label: "Pendaftaran ditutup" },
  { value: "ongoing", label: "Berlangsung" },
  { value: "finished", label: "Selesai" },
];

const categoryOptions: Array<{
  value: string;
  label: string;
  slug?: CategorySlug;
}> = [
  { value: "all", label: "Semua" },
  ...CATEGORIES.map((item) => ({
    value: item.slug,
    label: item.label,
    slug: item.slug,
  })),
];

export function FilterBar({
  q,
  category,
  status,
  resultCount,
}: {
  q: string;
  category: string;
  status: string;
  resultCount: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const buildHref = (patch: Record<string, string>) => {
    const next = { q, category, status, ...patch };
    const params = new URLSearchParams();

    if (next.q.trim()) params.set("q", next.q.trim());
    if (next.category !== "all") params.set("category", next.category);
    if (next.status !== "all") params.set("status", next.status);

    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  const update = (patch: Record<string, string>) => {
    startTransition(() => {
      router.replace(buildHref(patch), { scroll: false });
    });
  };

  const hasFilters = Boolean(q) || category !== "all" || status !== "all";

  return (
    <div
      className="sticky top-16 z-30 rounded-2xl border border-line/80 bg-white/90 p-4 shadow-[0_18px_50px_-34px_rgba(11,15,20,0.5)] backdrop-blur-xl sm:p-5"
      aria-busy={isPending}
    >
      <form
        className="flex flex-col gap-3 sm:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          const value = new FormData(event.currentTarget).get("q");
          update({ q: typeof value === "string" ? value : "" });
        }}
      >
        <div className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          <Input
            key={q}
            name="q"
            defaultValue={q}
            placeholder="Cari kompetisi, tag, atau penyelenggara"
            aria-label="Cari kompetisi"
            className="pl-10 pr-10"
          />
          {q ? (
            <Link
              href={buildHref({ q: "" })}
              aria-label="Hapus kata kunci"
              className="absolute right-3 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-canvas text-ink/45 transition-colors hover:bg-ink hover:text-white"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </Link>
          ) : null}
        </div>
        <Button
          type="submit"
          variant="inverse"
          className="sm:w-32"
          disabled={isPending}
        >
          {isPending ? (
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
            />
          ) : (
            "Cari"
          )}
        </Button>
      </form>

      <div className="mt-5 flex flex-col gap-4 border-t border-line pt-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="group"
          aria-label="Filter kategori"
        >
          {categoryOptions.map((option) => {
            const active = category === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => update({ category: option.value })}
                className={cn(
                  "relative shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime",
                  active ? "text-white" : "text-ink/55 hover:text-ink",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="active-category"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10 flex items-center gap-1.5">
                  {option.slug ? (
                    <CategoryGlyph
                      category={option.slug}
                      className="h-3.5 w-3.5"
                    />
                  ) : null}
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="status-filter" className="text-xs font-medium text-ink/50">
            Status
          </label>
          <select
            id="status-filter"
            value={status}
            onChange={(event) => update({ status: event.target.value })}
            className="h-10 rounded-xl border border-line bg-white px-3 text-sm text-ink transition-colors hover:border-ink/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          {hasFilters ? (
            <Link
              href="/competitions"
              className="text-xs font-semibold text-ink/50 underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              Reset
            </Link>
          ) : null}
        </div>
      </div>

      <p className="mt-4 text-xs text-ink/45" aria-live="polite">
        Menampilkan{" "}
        <span className="font-mono font-semibold text-ink/70">
          {formatCount(resultCount)}
        </span>{" "}
        kompetisi
      </p>
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SearchIcon } from "@/components/ui/icons";
import { CATEGORIES } from "@/lib/constants";
import { formatCount } from "@/lib/format";
import { cn } from "@/lib/utils";

const statusOptions = [
  { value: "all", label: "Semua status" },
  { value: "open", label: "Pendaftaran dibuka" },
  { value: "upcoming", label: "Segera dibuka" },
  { value: "closed", label: "Pendaftaran ditutup" },
  { value: "ongoing", label: "Berlangsung" },
  { value: "finished", label: "Selesai" },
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
    router.replace(buildHref(patch), { scroll: false });
  };

  const hasFilters = Boolean(q) || category !== "all" || status !== "all";

  return (
    <div className="rounded-card border border-line bg-white p-5">
      <form
        className="flex flex-col gap-3 sm:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          const value = new FormData(event.currentTarget).get("q");
          update({ q: typeof value === "string" ? value : "" });
        }}
      >
        <div className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          <Input
            key={q}
            name="q"
            defaultValue={q}
            placeholder="Cari kompetisi, tag, atau penyelenggara"
            aria-label="Cari kompetisi"
            className="pl-9"
          />
        </div>
        <Button type="submit" variant="inverse" className="sm:w-28">
          Cari
        </Button>
      </form>

      <div className="mt-5 flex flex-col gap-4 border-t border-line pt-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
          {[
            { value: "all", label: "Semua" },
            ...CATEGORIES.map((item) => ({ value: item.slug, label: item.label })),
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={category === option.value}
              onClick={() => update({ category: option.value })}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime",
                category === option.value
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-white text-ink/60 hover:border-ink/30 hover:text-ink",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="status-filter" className="text-xs font-medium text-ink/50">
            Status
          </label>
          <select
            id="status-filter"
            value={status}
            onChange={(event) => update({ status: event.target.value })}
            className="h-10 rounded-lg border border-line bg-white px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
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
              className="text-xs font-semibold text-ink/50 underline-offset-4 hover:text-ink hover:underline"
            >
              Reset
            </Link>
          ) : null}
        </div>
      </div>

      <p className="mt-4 text-xs text-ink/45" aria-live="polite">
        Menampilkan {formatCount(resultCount)} kompetisi
      </p>
    </div>
  );
}

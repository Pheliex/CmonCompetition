import Link from "next/link";
import { CompetitionCard } from "@/components/features/competitions/competition-card";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import type { Competition } from "@/types";

export function CompetitionGrid({
  competitions,
  emptyTitle = "Belum ada kompetisi",
  emptyDescription = "Kompetisi akan tampil di sini setelah tersedia.",
  showReset = false,
}: {
  competitions: Competition[];
  emptyTitle?: string;
  emptyDescription?: string;
  showReset?: boolean;
}) {
  if (competitions.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        action={
          showReset ? (
            <Link href="/competitions" className={buttonVariants({ variant: "primary" })}>
              Hapus filter
            </Link>
          ) : undefined
        }
      />
    );
  }

  return (
    <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {competitions.map((competition) => (
        <StaggerItem key={competition.slug} className="h-full">
          <CompetitionCard competition={competition} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function CompetitionGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="overflow-hidden rounded-2xl border border-line bg-white">
          <Skeleton className="h-40 rounded-none sm:h-44" />
          <div className="space-y-3 p-5">
            <Skeleton className="h-5 w-24 rounded-full" />
            <Skeleton className="h-5 w-4/5" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
            <div className="space-y-2 border-t border-line pt-4">
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-3/4" />
              <Skeleton className="h-3 w-5/6" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

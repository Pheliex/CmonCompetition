import { CompetitionGridSkeleton } from "@/components/features/competitions/competition-grid";
import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main>
      <div className="relative overflow-hidden bg-ink py-14 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-fine opacity-30"
        />
        <Container className="relative space-y-4">
          <Skeleton className="h-3 w-32 bg-white/10" />
          <Skeleton className="h-10 w-80 max-w-full bg-white/10" />
          <Skeleton className="h-4 w-full max-w-xl bg-white/10" />
          <div className="grid max-w-md grid-cols-3 gap-3 pt-2">
            <Skeleton className="h-20 rounded-2xl bg-white/10" />
            <Skeleton className="h-20 rounded-2xl bg-white/10" />
            <Skeleton className="h-20 rounded-2xl bg-white/10" />
          </div>
        </Container>
      </div>
      <Container className="py-10">
        <Skeleton className="h-44 w-full rounded-2xl" />
        <div className="mt-8">
          <CompetitionGridSkeleton />
        </div>
      </Container>
    </main>
  );
}

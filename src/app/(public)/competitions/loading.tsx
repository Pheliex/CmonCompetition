import { CompetitionGridSkeleton } from "@/components/features/competitions/competition-grid";
import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main>
      <div className="border-b border-line bg-white py-12">
        <Container className="space-y-4">
          <Skeleton className="h-3 w-32" />
          <Skeleton className="h-9 w-72" />
          <Skeleton className="h-4 w-full max-w-lg" />
        </Container>
      </div>
      <Container className="py-10">
        <Skeleton className="h-40 w-full rounded-card" />
        <div className="mt-8">
          <CompetitionGridSkeleton />
        </div>
      </Container>
    </main>
  );
}

import { CompetitionGridSkeleton } from "@/components/features/competitions/competition-grid";
import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="py-16">
      <Container className="space-y-5">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-10 w-72 max-w-full" />
        <Skeleton className="h-4 w-full max-w-xl" />
        <div className="pt-4">
          <CompetitionGridSkeleton count={3} />
        </div>
      </Container>
    </main>
  );
}

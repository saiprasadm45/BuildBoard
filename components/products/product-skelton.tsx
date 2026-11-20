import { Skeleton } from "@/components/ui/skeleton";

export default function ProductSkeleton() {
  return (
    <section className="page-section">
      <div className="wrapper space-y-8">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48 rounded-lg" />
          <Skeleton className="h-4 w-72 rounded-md" />
        </div>

        <div className="grid-wrapper">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="border border-border/60 rounded-xl p-5 bg-card/50 space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-5 w-3/4 rounded-md" />
                  <Skeleton className="h-3 w-1/2 rounded-md" />
                  <Skeleton className="h-10 w-full rounded-md" />
                </div>
                <Skeleton className="size-11 rounded-lg shrink-0" />
              </div>
              <div className="pt-2 border-t border-border/40 flex gap-2">
                <Skeleton className="h-5 w-14 rounded-md" />
                <Skeleton className="h-5 w-16 rounded-md" />
                <Skeleton className="h-5 w-12 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

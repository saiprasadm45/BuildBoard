import { Skeleton } from "@/components/ui/skeleton";

export default function WorkplaceSkeleton() {
  return (
    <div className="py-12 sm:py-16">
      <div className="wrapper space-y-10">
        {/* Section Header Skeleton */}
        <div className="mb-6">
          <div className="flex items-center gap-2.5 mb-2">
            <Skeleton className="size-8 rounded-lg" />
            <Skeleton className="h-8 w-44 rounded-lg" />
          </div>
          <Skeleton className="h-5 w-72 rounded-md ml-[42px]" />
        </div>

        {/* Stats Cards Skeleton */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl border border-border/60 p-4.5 space-y-2 bg-surface/40"
            >
              <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-24 rounded-md" />
                <Skeleton className="size-5 rounded-md" />
              </div>
              <Skeleton className="h-9 w-14 rounded-md" />
            </div>
          ))}
        </div>

        {/* Projects List Skeleton */}
        <section className="space-y-4">
          <Skeleton className="h-6 w-32 rounded-md" />
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="border border-border/60 rounded-xl p-5 bg-card/50"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-2">
                      <Skeleton className="h-5 w-40 rounded-md" />
                      <Skeleton className="h-5 w-16 rounded-full" />
                    </div>
                    <Skeleton className="h-4 w-full max-w-xs rounded-md" />
                    <div className="flex gap-1.5">
                      <Skeleton className="h-5 w-14 rounded-md" />
                      <Skeleton className="h-5 w-16 rounded-md" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Skeleton className="h-8 w-20 rounded-lg" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

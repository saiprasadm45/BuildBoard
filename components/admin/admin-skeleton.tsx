import { Skeleton } from "@/components/ui/skeleton";

export default function AdminSkeleton() {
  return (
    <div className="py-12 sm:py-16">
      <div className="wrapper space-y-10">
        {/* Section Header Skeleton */}
        <div className="mb-6">
          <div className="flex items-center gap-2.5 mb-2">
            <Skeleton className="size-8 rounded-lg" />
            <Skeleton className="h-8 w-56 rounded-lg" />
          </div>
          <Skeleton className="h-5 w-80 rounded-md ml-[42px]" />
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

        {/* Pending Reviews Section Skeleton */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Skeleton className="h-6 w-36 rounded-md" />
            <Skeleton className="h-5 w-8 rounded-full" />
          </div>
          <div className="space-y-3">
            {Array.from({ length: 2 }).map((_, i) => (
              <AdminProductCardSkeleton key={`pending-${i}`} />
            ))}
          </div>
        </section>

        {/* All Submissions Section Skeleton */}
        <section className="space-y-4 pt-4 border-t border-border/60">
          <div className="flex items-center gap-2">
            <Skeleton className="h-6 w-36 rounded-md" />
            <Skeleton className="h-5 w-8 rounded-full" />
          </div>
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <AdminProductCardSkeleton key={`all-${i}`} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function AdminProductCardSkeleton() {
  return (
    <div className="border border-border/60 rounded-xl p-5 bg-card/50">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
        <div className="flex-1 min-w-0 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <Skeleton className="h-5 w-48 rounded-md" />
            <Skeleton className="h-5 w-16 rounded-full" />
          </div>
          <Skeleton className="h-4 w-full max-w-sm rounded-md" />
          <div className="flex gap-1.5">
            <Skeleton className="h-5 w-14 rounded-md" />
            <Skeleton className="h-5 w-16 rounded-md" />
            <Skeleton className="h-5 w-12 rounded-md" />
          </div>
          <div className="flex items-center gap-4 pt-1">
            <Skeleton className="h-4 w-28 rounded-md" />
            <Skeleton className="h-4 w-24 rounded-md" />
          </div>
        </div>
        <div className="flex items-center gap-2 lg:shrink-0">
          <Skeleton className="h-8 w-20 rounded-lg" />
          <Skeleton className="h-8 w-20 rounded-lg" />
          <Skeleton className="h-8 w-16 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

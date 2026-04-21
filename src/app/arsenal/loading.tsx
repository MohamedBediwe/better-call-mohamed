import Skeleton from "@/components/Skeleton";

// Mimics the filter bar
function FilterBarSkeleton() {
  return (
    <div className="flex flex-wrap gap-3 mb-12">
      {Array.from({ length: 6 }).map((_, i) => (
        <Skeleton key={i} className="h-9 rounded-none" style={{ width: `${70 + i * 12}px` }} />
      ))}
    </div>
  );
}

// Mimics a single StackCard
function CardSkeleton() {
  return (
    <div className="border border-white/[0.07] p-6 flex flex-col gap-3">
      {/* Icon */}
      <Skeleton className="h-9 w-9 rounded-none" />
      {/* Name */}
      <Skeleton className="h-7 w-32 rounded-none" />
      {/* Role */}
      <Skeleton className="h-3 w-20 rounded-none" />
      {/* Description lines */}
      <div className="flex flex-col gap-2 mt-1">
        <Skeleton className="h-3 w-full rounded-none" />
        <Skeleton className="h-3 w-4/5 rounded-none" />
      </div>
      {/* Badge */}
      <Skeleton className="h-6 w-16 rounded-none mt-auto" />
    </div>
  );
}

export default function ArsenalLoading() {
  return (
    <section className="min-h-screen px-6 pt-40 pb-24">
      <div className="max-w-7xl mx-auto">

        {/* Header skeleton */}
        <div className="mb-16 flex flex-col gap-4">
          <Skeleton className="h-3 w-40 rounded-none" />
          <Skeleton className="h-20 w-80 rounded-none" />
          <Skeleton className="h-4 w-96 rounded-none" />
          <Skeleton className="h-4 w-72 rounded-none" />
        </div>

        {/* Filter bar skeleton */}
        <FilterBarSkeleton />

        {/* Count line */}
        <Skeleton className="h-3 w-28 rounded-none mb-8" />

        {/* Cards grid skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>

      </div>
    </section>
  );
}
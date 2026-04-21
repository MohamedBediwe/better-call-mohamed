import Skeleton from "@/components/Skeleton";

function CaseCardSkeleton() {
  return (
    <div className="border border-white/[0.07] flex flex-col">
      {/* Card header */}
      <div className="flex items-start justify-between p-6 pb-0">
        <Skeleton className="h-4 w-28 rounded-none" />
        <Skeleton className="h-6 w-24 rounded-none" />
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-6 gap-3">
        <Skeleton className="h-9 w-3/4 rounded-none" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-3 w-full rounded-none" />
          <Skeleton className="h-3 w-5/6 rounded-none" />
        </div>
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto pt-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-6 w-16 rounded-none" />
          ))}
        </div>
      </div>

      {/* Card footer */}
      <div className="px-6 py-4 border-t border-white/[0.05] flex justify-between">
        <Skeleton className="h-3 w-8 rounded-none" />
        <Skeleton className="h-3 w-16 rounded-none" />
      </div>
    </div>
  );
}

export default function CasesLoading() {
  return (
    <section className="min-h-screen px-6 pt-40 pb-24">
      <div className="max-w-7xl mx-auto">

        {/* Header skeleton */}
        <div className="mb-16 flex flex-col gap-4">
          <Skeleton className="h-3 w-36 rounded-none" />
          <Skeleton className="h-20 w-96 rounded-none" />
          <Skeleton className="h-4 w-80 rounded-none" />
          <Skeleton className="h-4 w-64 rounded-none" />
        </div>

        {/* Grid skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <CaseCardSkeleton key={i} />
          ))}
        </div>

      </div>
    </section>
  );
}
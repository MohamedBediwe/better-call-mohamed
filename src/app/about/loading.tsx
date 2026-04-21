import Skeleton from "@/components/Skeleton";

export default function AboutLoading() {
  return (
    <section className="min-h-screen px-6 pt-40 pb-24">
      <div className="max-w-7xl mx-auto">

        {/* Two column grid — matches the real About layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Left column */}
          <div className="flex flex-col gap-5">
            <Skeleton className="h-3 w-24 rounded-none" />
            {/* Big quote lines */}
            <div className="flex flex-col gap-3">
              <Skeleton className="h-12 w-full rounded-none" />
              <Skeleton className="h-12 w-5/6 rounded-none" />
              <Skeleton className="h-12 w-4/5 rounded-none" />
            </div>
            {/* Body text */}
            <div className="flex flex-col gap-2 mt-2">
              <Skeleton className="h-4 w-full rounded-none" />
              <Skeleton className="h-4 w-full rounded-none" />
              <Skeleton className="h-4 w-3/4 rounded-none" />
            </div>
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-full rounded-none" />
              <Skeleton className="h-4 w-5/6 rounded-none" />
            </div>
          </div>

          {/* Right column — skill bars card */}
          <div className="border border-white/[0.07] p-10 flex flex-col gap-6">
            <Skeleton className="h-4 w-36 rounded-none" />
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="h-3 w-28 rounded-none flex-shrink-0" />
                <Skeleton className="h-0.5 flex-1 rounded-none" />
                <Skeleton className="h-4 w-8 rounded-none flex-shrink-0" />
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
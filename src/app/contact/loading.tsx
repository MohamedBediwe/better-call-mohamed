import Skeleton from "@/components/Skeleton";

export default function ContactLoading() {
  return (
    <section className="min-h-screen px-6 pt-40 pb-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

          {/* Left — heading */}
          <div className="flex flex-col gap-5">
            <Skeleton className="h-3 w-32 rounded-none" />
            <div className="flex flex-col gap-3">
              <Skeleton className="h-20 w-full rounded-none" />
              <Skeleton className="h-20 w-4/5 rounded-none" />
            </div>
            <div className="flex flex-col gap-2 mt-2">
              <Skeleton className="h-4 w-full rounded-none" />
              <Skeleton className="h-4 w-5/6 rounded-none" />
              <Skeleton className="h-4 w-3/4 rounded-none" />
            </div>
            {/* Social links */}
            <div className="flex gap-4 mt-4">
              <Skeleton className="h-12 w-32 rounded-none" />
              <Skeleton className="h-12 w-28 rounded-none" />
            </div>
          </div>

          {/* Right — form */}
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Skeleton className="h-3 w-16 rounded-none" />
                <Skeleton className="h-12 w-full rounded-none" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-3 w-16 rounded-none" />
                <Skeleton className="h-12 w-full rounded-none" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Skeleton className="h-3 w-16 rounded-none" />
              <Skeleton className="h-12 w-full rounded-none" />
            </div>
            <div className="flex flex-col gap-2">
              <Skeleton className="h-3 w-20 rounded-none" />
              <Skeleton className="h-36 w-full rounded-none" />
            </div>
            <Skeleton className="h-14 w-full rounded-none mt-2" />
          </div>

        </div>
      </div>
    </section>
  );
}
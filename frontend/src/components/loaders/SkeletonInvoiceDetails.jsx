// Skeleton for InvoiceDetails loading state
// Optimized for Light & Dark mode

function Shimmer({ className = "" }) {
  return (
    <div className={`relative overflow-hidden bg-zinc-100 dark:bg-zinc-800 rounded-xl ${className}`}>
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-zinc-200/50 dark:via-zinc-700/50 to-transparent" />
    </div>
  );
}

function SkeletonInvoiceDetails() {
  return (
    <div className="space-y-6">
      {/* breadcrumb */}
      <div className="flex items-center gap-2">
        <Shimmer className="h-3 w-16 rounded-full" />
        <Shimmer className="h-3 w-3 rounded-full" />
        <Shimmer className="h-3 w-24 rounded-full" />
      </div>

      {/* header */}
      <div className="flex items-start justify-between gap-6 flex-wrap">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Shimmer className="h-9 w-52 rounded-xl" />
            <Shimmer className="h-6 w-24 rounded-full" />
          </div>
          <Shimmer className="h-3 w-48 rounded-full" />
        </div>
        <Shimmer className="h-10 w-24 rounded-2xl" />
      </div>

      {/* analytics cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-3xl border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-5 py-5">
            <div className="flex items-start justify-between">
              <div className="space-y-3">
                <Shimmer className="h-3 w-20 rounded-full" />
                <Shimmer className="h-8 w-16 rounded-lg" />
              </div>
              <Shimmer className="w-11 h-11 rounded-2xl shrink-0" />
            </div>
          </div>
        ))}
      </div>

      {/* form section */}
      <div className="rounded-[30px] border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
        <div className="grid grid-cols-1 xl:grid-cols-[1.12fr_0.88fr] min-h-[600px]">
          {/* left - image preview skeleton */}
          <div className="border-r border-zinc-100 dark:border-zinc-800 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1.5">
                <Shimmer className="h-2.5 w-28 rounded-full" />
                <Shimmer className="h-5 w-32 rounded-lg" />
              </div>
              <Shimmer className="h-6 w-24 rounded-full" />
            </div>
            <Shimmer className="w-full h-[520px] rounded-[26px]" />
          </div>

          {/* right - fields skeleton */}
          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1.5">
                <Shimmer className="h-2.5 w-24 rounded-full" />
                <Shimmer className="h-5 w-32 rounded-lg" />
              </div>
              <Shimmer className="w-9 h-9 rounded-2xl" />
            </div>

            <div className="space-y-2.5">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="rounded-2xl border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5">
                  <Shimmer className="h-2 w-20 rounded-full mb-2" />
                  <Shimmer className="h-4 w-36 rounded-full" />
                </div>
              ))}
            </div>

            <div className="rounded-[26px] border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="space-y-1.5">
                  <Shimmer className="h-2.5 w-20 rounded-full" />
                  <Shimmer className="h-6 w-14 rounded-lg" />
                </div>
                <Shimmer className="w-9 h-9 rounded-2xl" />
              </div>
              <Shimmer className="h-1.5 w-full rounded-full" />
            </div>

            <Shimmer className="h-11 w-full rounded-2xl mt-5" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkeletonInvoiceDetails;
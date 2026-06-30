// Skeleton for Dashboard loading state
// Optimized for Light & Dark mode

function Shimmer({ className = "" }) {
  return (
    <div
      className={`relative overflow-hidden bg-zinc-100 dark:bg-zinc-800 rounded-xl ${className}`}
    >
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-zinc-200/50 dark:via-zinc-700/50 to-transparent" />
    </div>
  );
}

function SkeletonDashboard() {
  return (
    <div className="space-y-4">
      {/* header row */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="space-y-2">
          <Shimmer className="h-3 w-28 rounded-full" />
          <Shimmer className="h-7 w-40 rounded-xl" />
          <Shimmer className="h-3 w-72 rounded-full" />
        </div>

        <div className="flex gap-3">
          <Shimmer className="h-10 w-36 rounded-xl" />
          <Shimmer className="h-10 w-32 rounded-xl" />
        </div>
      </div>

      {/* stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="rounded-2xl border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-3.5"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2 flex-1">
                <Shimmer className="h-2.5 w-24 rounded-full" />
                <Shimmer className="h-7 w-16 rounded-lg" />
              </div>
              <Shimmer className="w-10 h-10 rounded-xl shrink-0" />
            </div>
          </div>
        ))}
      </div>

      {/* table card */}
      <div className="rounded-2xl border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
        {/* table top bar */}
        <div className="px-5 py-3.5 border-b border-zinc-100 dark:border-zinc-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5">
            <Shimmer className="h-4 w-36 rounded-lg" />
            <Shimmer className="h-3 w-52 rounded-full" />
          </div>
          <Shimmer className="h-11 w-full lg:w-[280px] rounded-xl" />
        </div>

        {/* table header */}
        <div className="px-5 py-3 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 grid grid-cols-5 gap-4">
          {["Invoice", "Vendor", "Amount", "Confidence", "Source"].map((col) => (
            <Shimmer key={col} className="h-2.5 w-16 rounded-full" />
          ))}
        </div>

        {/* table rows */}
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-800 grid grid-cols-5 gap-4 items-center"
          >
            <div className="space-y-1.5">
              <Shimmer className="h-3.5 w-24 rounded-full" />
              <Shimmer className="h-2.5 w-16 rounded-full" />
            </div>
            <Shimmer className="h-3 w-28 rounded-full" />
            <Shimmer className="h-3 w-16 rounded-full" />
            <div className="flex items-center gap-2">
              <Shimmer className="h-1.5 w-[80px] rounded-full" />
              <Shimmer className="h-2.5 w-7 rounded-full" />
            </div>
            <Shimmer className="h-5 w-10 rounded-full" />
          </div>
        ))}

        {/* pagination footer */}
        <div className="px-5 py-3.5 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
          <Shimmer className="h-3 w-24 rounded-full" />
          <div className="flex gap-2">
            <Shimmer className="h-9 w-20 rounded-lg" />
            <Shimmer className="h-9 w-16 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkeletonDashboard;
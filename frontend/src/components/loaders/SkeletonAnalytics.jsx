// Skeleton for Analytics loading state
// Matches header, 4 stat cards, 2 chart panels, insights section

function Shimmer({ className = "" }) {
  return (
    <div className={`relative overflow-hidden bg-zinc-100 rounded-xl ${className}`}>
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
    </div>
  );
}

function SkeletonAnalytics() {
  return (
    <div className="space-y-4">
      {/* header */}
      <div className="space-y-2">
        <Shimmer className="h-3 w-24 rounded-full" />
        <Shimmer className="h-7 w-36 rounded-xl" />
        <Shimmer className="h-3 w-72 rounded-full" />
      </div>

      {/* stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-2xl border border-zinc-100 bg-white px-4 py-3.5">
            <div className="flex items-start justify-between">
              <div className="space-y-2 flex-1">
                <Shimmer className="h-2.5 w-24 rounded-full" />
                <Shimmer className="h-6 w-14 rounded-lg" />
              </div>
              <Shimmer className="w-10 h-10 rounded-xl shrink-0" />
            </div>
          </div>
        ))}
      </div>

      {/* chart panels */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-zinc-100 bg-white p-5 space-y-3">
          <div className="space-y-1.5">
            <Shimmer className="h-4 w-36 rounded-lg" />
            <Shimmer className="h-3 w-48 rounded-full" />
          </div>
          <Shimmer className="h-[220px] w-full rounded-xl" />
        </div>

        <div className="rounded-2xl border border-zinc-100 bg-white p-5 space-y-3">
          <div className="space-y-1.5">
            <Shimmer className="h-4 w-32 rounded-lg" />
            <Shimmer className="h-3 w-44 rounded-full" />
          </div>
          <Shimmer className="h-[220px] w-full rounded-xl" />
        </div>
      </div>

      {/* insights */}
      <div className="rounded-2xl border border-zinc-100 bg-white p-5 space-y-3">
        <Shimmer className="h-4 w-28 rounded-lg" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-xl border border-zinc-100 p-4 space-y-2">
              <Shimmer className="h-3 w-20 rounded-full" />
              <Shimmer className="h-5 w-16 rounded-lg" />
              <Shimmer className="h-2.5 w-32 rounded-full" />
            </div>
          ))}
        </div>
      </div>

      {/* extraction status */}
      <div className="rounded-2xl border border-zinc-100 bg-white p-5 space-y-3">
        <Shimmer className="h-4 w-40 rounded-lg" />
        <div className="flex items-center justify-center">
          <Shimmer className="h-[200px] w-[200px] rounded-full" />
        </div>
      </div>
    </div>
  );
}

export default SkeletonAnalytics;

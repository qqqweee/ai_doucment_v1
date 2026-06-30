// TableSkeleton — shimmer row skeleton for table refresh states
// Optimized for Light & Dark mode

function Shimmer({ className = "" }) {
  return (
    <div
      className={`relative overflow-hidden bg-zinc-100 dark:bg-zinc-800 rounded-lg ${className}`}
    >
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-zinc-200/50 dark:via-zinc-700/50 to-transparent" />
    </div>
  );
}

function TableSkeleton({ rows = 5 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={i} className="border-b border-zinc-100 dark:border-zinc-800">
          <td className="px-5 py-4">
            <div className="space-y-1.5">
              <Shimmer className="h-3.5 w-24" />
              <Shimmer className="h-2.5 w-16" />
            </div>
          </td>
          <td className="px-5 py-4">
            <Shimmer className="h-3 w-28" />
          </td>
          <td className="px-5 py-4">
            <Shimmer className="h-3 w-16" />
          </td>
          <td className="px-5 py-4">
            <div className="flex items-center gap-2">
              <Shimmer className="h-1.5 w-[80px] rounded-full" />
              <Shimmer className="h-2.5 w-7" />
            </div>
          </td>
          <td className="px-5 py-4">
            <Shimmer className="h-5 w-10 rounded-full" />
          </td>
        </tr>
      ))}
    </>
  );
}

export default TableSkeleton;

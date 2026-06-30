function ExtractionStatusChart({ successful, failed }) {
  const total = successful + failed;
  const successPercentage = total > 0 ? Math.round((successful / total) * 100) : 0;
  const failedPercentage = total > 0 ? Math.round((failed / total) * 100) : 0;

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 mt-3 shadow-sm">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-white">
          Extraction Status
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
          Successful vs failed AI extractions.
        </p>
      </div>

      <div className="space-y-5">
        {/* Success */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-zinc-900 dark:bg-white"></div>
              <p className="text-sm text-zinc-700 dark:text-zinc-300">Successful</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-zinc-500 dark:text-zinc-400">{successful}</span>
              <span className="text-sm font-semibold text-zinc-900 dark:text-white">{successPercentage}%</span>
            </div>
          </div>
          <div className="h-3 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-zinc-900 dark:bg-white transition-all duration-500"
              style={{ width: `${successPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Failed */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-zinc-300 dark:bg-zinc-600"></div>
              <p className="text-sm text-zinc-700 dark:text-zinc-300">Failed</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-zinc-500 dark:text-zinc-400">{failed}</span>
              <span className="text-sm font-semibold text-zinc-900 dark:text-white">{failedPercentage}%</span>
            </div>
          </div>
          <div className="h-3 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-zinc-300 dark:bg-zinc-600 transition-all duration-500"
              style={{ width: `${failedPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExtractionStatusChart;
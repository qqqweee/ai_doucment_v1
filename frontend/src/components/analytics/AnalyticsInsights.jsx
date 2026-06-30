function AnalyticsInsights({ analytics }) {
  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-white">
          Extraction Insights
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
          AI extraction performance metrics.
        </p>
      </div>

      <div className="space-y-4">
        <InsightRow
          label="Successful Extractions"
          value={analytics?.successfulExtractions || 0}
        />
        <InsightRow
          label="Failed Extractions"
          value={analytics?.failedExtractions || 0}
        />
        <InsightRow
          label="Total Token Usage"
          value={analytics?.totalTokenUsage || 0}
        />
        <InsightRow
          label="Estimated Cost"
          value={`${analytics?.totalEstimatedCost?.toFixed(4) || "0.0000"}`}
        />
        <InsightRow
          label="Average Extraction Score"
          value={`${Math.round(analytics?.averageExtractionScore || 0) || 0}%`}
        />
      </div>
    </div>
  );
}

function InsightRow({ label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3 last:border-none last:pb-0">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{label}</p>
      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        {value}
      </p>
    </div>
  );
}

export default AnalyticsInsights;

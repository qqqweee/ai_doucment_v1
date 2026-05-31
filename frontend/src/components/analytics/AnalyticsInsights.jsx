function AnalyticsInsights({ analytics }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-md">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-zinc-900">
          Extraction Insights
        </h2>

        <p className="text-xs text-zinc-500 mt-1">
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
    <div className="flex items-center justify-between border-b border-zinc-100 pb-3 last:border-none last:pb-0">
      <p className="text-sm text-zinc-600">{label}</p>

      <p className="text-sm font-semibold text-zinc-900">{value}</p>
    </div>
  );
}

export default AnalyticsInsights;

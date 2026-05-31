function ExtractionStatusChart({
  successful,
  failed,
}) {
  const total =
    successful + failed;

  const successPercentage =
    total > 0
      ? Math.round(
          (successful / total) * 100,
        )
      : 0;

  const failedPercentage =
    total > 0
      ? Math.round(
          (failed / total) * 100,
        )
      : 0;

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 mt-3 shadow-md">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-zinc-900">
          Extraction Status
        </h2>

        <p className="text-xs text-zinc-500 mt-1">
          Successful vs failed AI extractions.
        </p>
      </div>

      <div className="space-y-5">
        {/* success */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-zinc-900"></div>

              <p className="text-sm text-zinc-700">
                Successful
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-zinc-500">
                {successful}
              </span>

              <span className="text-sm font-semibold text-zinc-900">
                {successPercentage}%
              </span>
            </div>
          </div>

          <div className="h-3 rounded-full bg-zinc-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-zinc-900 transition-all duration-500"
              style={{
                width: `${successPercentage}%`,
              }}
            ></div>
          </div>
        </div>

        {/* failed */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-zinc-300"></div>

              <p className="text-sm text-zinc-700">
                Failed
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-zinc-500">
                {failed}
              </span>

              <span className="text-sm font-semibold text-zinc-900">
                {failedPercentage}%
              </span>
            </div>
          </div>

          <div className="h-3 rounded-full bg-zinc-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-zinc-300 transition-all duration-500"
              style={{
                width: `${failedPercentage}%`,
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExtractionStatusChart;
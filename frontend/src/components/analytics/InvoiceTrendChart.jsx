import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import CustomTooltip from "./CustomTooltip";

function InvoiceTrendChart({ data }) {
  return (
    <div className="w-full min-w-0 rounded-2xl border shadow-sm border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-white">
          Invoice Trends
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
          Daily invoice extraction activity.
        </p>
      </div>

      <div className="w-full h-[300px] min-w-0">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data || []}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--color-zinc-200)"
              className="dark:stroke-zinc-800"
            />
            <XAxis
              dataKey="_id"
              tick={{ fill: "currentColor" }}
              className="text-zinc-500 dark:text-zinc-400 text-xs"
            />
            <YAxis
              tick={{ fill: "currentColor" }}
              className="text-zinc-500 dark:text-zinc-400 text-xs"
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="count"
              stroke="currentColor"
              className="text-zinc-950 dark:text-violet-400"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default InvoiceTrendChart;

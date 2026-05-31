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
    <div className="w-full min-w-0 rounded-2xl border shadow-md border-zinc-200 bg-white p-5">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-zinc-900">
          Invoice Trends
        </h2>

        <p className="text-xs text-zinc-500 mt-1">
          Daily invoice extraction activity.
        </p>
      </div>

      <div className="w-full h-[300px] min-w-0">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data || []}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />

            <XAxis dataKey="_id" />

            <YAxis />

            <Tooltip content={<CustomTooltip />} />

            <Line
              type="monotone"
              dataKey="count"
              stroke="#18181b"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default InvoiceTrendChart;

import { PieChart, Pie, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#18181b", "#71717a", "#a855f7", "#3b82f6"];

function ModelUsageChart({ data }) {
  const total = (data || []).reduce((acc, item) => acc + item.count, 0);

  const chartData = (data || []).map((item, index) => ({
    ...item,

    fill: COLORS[index % COLORS.length],

    percentage: total > 0 ? Math.round((item.count / total) * 100) : 0,
  }));

  return (
    <div className="w-full min-w-0 rounded-2xl border shadow-md border-zinc-200 bg-white p-5">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-zinc-900">Model Usage</h2>

        <p className="text-xs text-zinc-500 mt-1">AI model distribution.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
        {/* chart */}
        <div className="w-full h-[320px]">
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="count"
                nameKey="_id"
                innerRadius={75}
                outerRadius={120}
                paddingAngle={3}
                labelLine={false}
                label={({
                  percentage,
                  cx,
                  cy,
                  midAngle,
                  innerRadius,
                  outerRadius,
                }) => {
                  if (percentage < 4) {
                    return null;
                  }

                  const RADIAN = Math.PI / 180;

                  const radius =
                    innerRadius + (outerRadius - innerRadius) * 0.5;

                  const x = cx + radius * Math.cos(-midAngle * RADIAN);

                  const y = cy + radius * Math.sin(-midAngle * RADIAN);

                  return (
                    <text
                      x={x}
                      y={y}
                      fill="white"
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="text-xs font-semibold"
                    >
                      {percentage}%
                    </text>
                  );
                }}
              />

              <Tooltip formatter={(value, name) => [`${value} usage`, name]} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* legend */}
        <div className="space-y-5">
          {chartData.map((item) => (
            <div
              key={item._id}
              className="flex items-center gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-3 h-3 rounded-sm flex-shrink-0"
                  style={{
                    backgroundColor: item.fill,
                  }}
                ></div>

                <p className="text-sm text-zinc-700 truncate">{item._id}</p>
              </div>

              <div className="flex items-center gap-4 flex-shrink-0">
                {/* <span className="text-sm text-zinc-500">{item.count}</span> */}

                <span className="text-sm font-semibold text-zinc-900 w-10 text-right">
                  {item.percentage}%
                </span>
              </div>
            </div>
          ))}

          <div className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-2">
            <div className="flex items-center justify-between">
              <p className="text-sm text-zinc-600">Total Model Usage</p>

              <p className="text-lg font-semibold text-zinc-900">{total}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ModelUsageChart;

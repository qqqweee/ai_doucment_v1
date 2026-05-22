function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white px-3 py-2 shadow-sm">
        <p className="text-xs text-zinc-500 mb-1">{label}</p>

        <p className="text-sm font-semibold text-zinc-900">
          {payload[0].value}
        </p>
      </div>
    );
  }

  return null;
}

export default CustomTooltip;

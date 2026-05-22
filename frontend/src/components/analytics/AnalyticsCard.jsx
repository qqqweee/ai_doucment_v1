function AnalyticsCard({ title, value, icon }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-2 hover:border-zinc-300 hover:shadow-sm transition-all duration-200">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] font-small uppercase tracking-wide text-zinc-500">
            {title}
          </p>

          <h2 className="text-[18px] font-semibold tracking-tight mt-2 text-zinc-900">
            {value}
          </h2>
        </div>

        <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-700">
          {icon}
        </div>
      </div>
    </div>
  );
}

export default AnalyticsCard;

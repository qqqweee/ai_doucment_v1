import { motion } from "framer-motion";

function AnalyticsCard({ title, value, icon, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      className="rounded-xl border shadow-sm border-zinc-200/60 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2 py-3 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300 group cursor-default"
    >
      <div className="flex items-start justify-between px-2 gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-500 dark:group-hover:text-zinc-400 transition-colors">
            {title}
          </p>

          <h2 className="text-[20px] font-bold tracking-tight mt-1 text-zinc-950 dark:text-white">
            {value}
          </h2>
        </div>

        <div className="w-10 h-10 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 flex items-center justify-center text-zinc-500 dark:text-zinc-400 group-hover:bg-zinc-900 dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-zinc-900 group-hover:border-zinc-900 transition-all duration-350 shrink-0">
          {icon}
        </div>
      </div>
    </motion.div>
  );
}

export default AnalyticsCard;
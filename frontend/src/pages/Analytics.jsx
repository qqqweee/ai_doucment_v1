import { useEffect, useState } from "react";
import {
  FileText,
  Brain,
  Sparkles,
  Clock3,
  CheckCircle2,
  Coins,
  Wallet,
} from "lucide-react";

import AnalyticsCard from "../components/analytics/AnalyticsCard";
import InvoiceTrendChart from "../components/analytics/InvoiceTrendChart";
import { getAnalytics } from "../services/analyticsApi";
import ModelUsageChart from "../components/analytics/ModelUsageChart";
import AnalyticsInsights from "../components/analytics/AnalyticsInsights";
import ExtractionStatusChart from "../components/analytics/ExtractionStatusChart";
import SkeletonAnalytics from "../components/loaders/SkeletonAnalytics";

function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await getAnalytics();
      setAnalytics(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <SkeletonAnalytics />;
  }

  const successRate =
    (analytics?.successfulExtractions || 0) +
      (analytics?.failedExtractions || 0) >
    0
      ? Math.round(
          ((analytics?.successfulExtractions || 0) /
            ((analytics?.successfulExtractions || 0) +
              (analytics?.failedExtractions || 0))) *
            100,
        )
      : 0;

  return (
    <div className="relative z-10 space-y-6 pb-10 min-h-max text-zinc-900 dark:text-zinc-100">
      {/* Header */}
      <div className="relative z-10">
        <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mb-1.5 tracking-wider uppercase">
          Workspace Insights
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
          Analytics
        </h1>

        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-xl leading-relaxed">
          Monitor AI extraction performance and invoice intelligence metrics.
        </p>
      </div>

      {/* Primary Stats */}
      <div className="flex gap-4">
        <AnalyticsCard
          title="Total Invoices"
          value={analytics?.totalInvoices || 0}
          icon={<FileText size={17} />}
          delay={0}
        />

        <AnalyticsCard
          title="AI Processed"
          value={analytics?.successfulExtractions || 0}
          icon={<Brain size={17} />}
          delay={0.05}
        />

        <AnalyticsCard
          title="Avg Confidence"
          value={`${analytics?.averageConfidence || 0}%`}
          icon={<Sparkles size={17} />}
          delay={0.1}
        />

        <AnalyticsCard
          title="Avg Processing"
          value={`${Math.round(
            (analytics?.averageExecutionTime || 0) / 1000,
          )}s`}
          icon={<Clock3 size={17} />}
          delay={0.15}
        />
      </div>

      {/* KPI Row */}
      <div className=" flex gap-4">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Success Rate
            </span>

            <CheckCircle2 size={16} className="text-emerald-500" />
          </div>

          <h3 className="mt-3 text-lg font-bold text-zinc-900 dark:text-white">
            {successRate}%
          </h3>

          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Extraction reliability
          </p>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Token Usage
            </span>

            <Coins size={16} className="text-violet-500" />
          </div>

          <h3 className="mt-3 text-lg font-bold text-zinc-900 dark:text-white">
            {(
              analytics?.totalTokenUsage ||
              analytics?.totalTokens ||
              0
            ).toLocaleString()}
          </h3>

          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Total AI tokens consumed
          </p>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              AI Cost
            </span>

            <Wallet size={16} className="text-amber-500" />
          </div>

          <h3 className="mt-3 text-lg font-bold text-zinc-900 dark:text-white">
            $
            {Number(
              analytics?.totalEstimatedCost || 0,
            ).toFixed(4)}
          </h3>

          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Estimated model spend
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="relative z-10 grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 shadow-sm">
          <InvoiceTrendChart data={analytics?.dailyExtractions || []} />
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 shadow-sm">
          <ModelUsageChart data={analytics?.modelUsage || []} />
        </div>
      </div>

      {/* Insights */}
      <div className="relative z-10 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm">
        <AnalyticsInsights analytics={analytics} />
      </div>

      {/* Status */}
      <div className="relative z-10 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm">
        <ExtractionStatusChart
          successful={analytics?.successfulExtractions || 0}
          failed={analytics?.failedExtractions || 0}
        />
      </div>
    </div>
  );
}

export default Analytics;

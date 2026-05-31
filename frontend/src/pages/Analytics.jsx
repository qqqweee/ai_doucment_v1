import { useEffect, useState } from "react";
import { FileText, Brain, Sparkles, Clock3 } from "lucide-react";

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
      console.log(response.data)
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

  return (
    <div className="relative z-10 space-y-6 pb-10 min-h-max">
      {/* Header */}
      <div className="relative z-10">
        <p className="text-[11px] font-semibold text-zinc-500 mb-1.5 tracking-wider uppercase">
          Workspace Insights
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-zinc-950">
          Analytics
        </h1>

        <p className="text-sm text-zinc-500 mt-1 max-w-xl leading-relaxed">
          Monitor AI extraction performance and invoice intelligence metrics.
        </p>
      </div>

      {/* Stat Cards */}
      <div className=" flex gap-4">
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
          value={`${
            Math.round((analytics?.averageExecutionTime || 0) / 1000) || 0
          }s`}
          icon={<Clock3 size={17} />}
          delay={0.15}
        />
      </div>

      {/* Charts */}
      <div className="relative z-10 grid grid-cols-1 xl:grid-cols-2 gap-4">
        <InvoiceTrendChart data={analytics?.dailyExtractions || []} />

        <ModelUsageChart data={analytics?.modelUsage || []} />
      </div>

      {/* Insights */}
      <div className="relative z-10">
        <AnalyticsInsights analytics={analytics} />
      </div>

      {/* Status */}
      <div className="relative z-10">
        <ExtractionStatusChart
          successful={analytics?.successfulExtractions || 0}
          failed={analytics?.failedExtractions || 0}
        />
      </div>
    </div>
  );
}

export default Analytics;

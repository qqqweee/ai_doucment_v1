import { useEffect, useState } from "react";

import { FileText, Brain, Sparkles, Clock3 } from "lucide-react";

import AppLayout from "../components/layout/AppLayout";

import AnalyticsCard from "../components/analytics/AnalyticsCard";

import InvoiceTrendChart from "../components/analytics/InvoiceTrendChart";

import { getAnalytics } from "../services/analyticsApi";
import ModelUsageChart from "../components/analytics/ModelUsageChart";
import AnalyticsInsights from "../components/analytics/AnalyticsInsights";
import ExtractionStatusChart from "../components/analytics/ExtractionStatusChart";
import { div } from "framer-motion/client";

function Analytics() {
  const [analytics, setAnalytics] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await getAnalytics();

      //   console.log(response.data.monthlyInvoices);

      setAnalytics(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F7F5] p-6">
        <div className="max-w-7xl mx-auto space-y-4 animate-pulse">
          <div className="h-8 w-48 rounded-xl bg-zinc-200"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-28 rounded-2xl bg-white border border-zinc-200"
              ></div>
            ))}
          </div>

          <div className="h-[320px] rounded-2xl bg-white border border-zinc-200"></div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="space-y-4">
        
        {/* header */}
        <div>

          <p className="text-[15px] font-bold text-zinc-800 tracking-[0.15em] uppercase">
            AI Analytics
          </p>
          {/* 
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
            Analytics
          </h1> */}

          {/* ambient glow */}
       

          <p className="text-sm text-zinc-500 max-w-xl leading-relaxed">
            Monitor AI extraction performance and invoice intelligence metrics.
          </p>
        </div>

        {/* cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          <AnalyticsCard
            title="Total Invoices"
            value={analytics?.totalInvoices || 0}
            icon={<FileText size={17} />}
          />

          <AnalyticsCard
            title="AI Processed"
            value={analytics?.successfulExtractions || 0}
            icon={<Brain size={17} />}
          />

          <AnalyticsCard
            title="Avg Confidence"
            value={`${analytics?.averageConfidence || 0}%`}
            icon={<Sparkles size={17} />}
          />

          <AnalyticsCard
            title="Avg Processing"
            value={`${
              Math.round((analytics?.averageExecutionTime || 0) / 1000) || 0
            }s`}
            icon={<Clock3 size={17} />}
          />
        </div>

        {/* charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <InvoiceTrendChart data={analytics?.dailyExtractions || []} />

          <ModelUsageChart data={analytics?.modelUsage || []} />
        </div>

        <AnalyticsInsights analytics={analytics} />
      </div>

      <ExtractionStatusChart
        successful={analytics?.successfulExtractions || 0}
        failed={analytics?.failedExtractions || 0}
      />
    </div>
  );
}

export default Analytics;

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Search,
  FileText,
  Sparkles,
  Brain,
  Clock3,
  UploadCloud,
} from "lucide-react";

import { getInvoices } from "../services/invoiceApi";
import SkeletonDashboard from "../components/loaders/SkeletonDashboard";
import TableSkeleton from "../components/loaders/TableSkeleton";

function Dashboard() {
  const navigate = useNavigate();

  const [invoices, setInvoices] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  const [totalInvoices, setTotalInvoices] = useState(0);

  const [tableLoading, setTableLoading] = useState(false);

  useEffect(() => {
    fetchInvoices();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    fetchInvoices(debouncedSearch);
  }, [debouncedSearch, page]);

  const fetchInvoices = async (searchValue = "") => {
    try {
      if (!loading) {
        setTableLoading(true);
      }

      const response = await getInvoices(searchValue, page);

      setInvoices(response.data);

      setTotalPages(response.pagination.totalPages);

      setTotalInvoices(response.pagination.totalInvoices);
    } catch (error) {
      console.log(error);

      alert("Failed to fetch invoices");
    } finally {
      setLoading(false);

      setTableLoading(false);
    }
  };

  const averageConfidence =
    invoices.length > 0
      ? Math.round(
          invoices.reduce(
            (acc, invoice) => acc + (invoice?.metadata?.confidenceScore || 0),
            0,
          ) / invoices.length,
        )
      : 0;

  const aiInvoices = invoices.filter(
    (invoice) => invoice.sourceType === "ai",
  ).length;

  const averageProcessing =
    invoices.length > 0
      ? Math.round(
          invoices.reduce(
            (acc, invoice) => acc + (invoice?.metadata?.executionTime || 0),
            0,
          ) /
            invoices.length /
            1000,
        )
      : 0;

  if (loading) {
    return <SkeletonDashboard />;
  }

  return (
    <div className="relative space-y-4">
      {/* header */}
      <div className="relative flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mb-1.5 tracking-wider uppercase">
            AI Invoice Intelligence
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Dashboard
          </h1>

          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-xl leading-relaxed">
            Monitor invoice extraction, confidence scoring, and AI processing
            activity.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/upload"
            className="h-10 px-4 rounded-xl bg-zinc-900 dark:bg-zinc-700 text-white text-sm font-semibold flex items-center justify-center hover:bg-zinc-800 dark:hover:bg-violet-500 transition-colors shadow-sm"
          >
            Upload Invoice
          </Link>

          <Link
            to="/manual-invoice"
            className="h-10 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 text-sm font-semibold flex items-center justify-center hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
          >
            Manual Entry
          </Link>
        </div>
      </div>

      {/* analytics */}
      <div className="flex flex-wrap gap-3">
        <DashboardCard
          title="Total Invoices"
          value={totalInvoices}
          subtitle="+2 this month"
          icon={<FileText size={18} />}
          iconBg="bg-violet-50 dark:bg-violet-950/40"
          iconColor="text-violet-600 dark:text-violet-400"
          delay={0}
        />

        <DashboardCard
          title="AI Processed"
          value={aiInvoices}
          subtitle={`${Math.round(
            (aiInvoices / Math.max(totalInvoices, 1)) * 100,
          )}% of total`}
          icon={<Brain size={18} />}
          iconBg="bg-emerald-50 dark:bg-emerald-950/40"
          iconColor="text-emerald-600 dark:text-emerald-400"
          delay={0.05}
        />

        <DashboardCard
          title="Avg Confidence"
          value={`${averageConfidence}%`}
          subtitle="Needs improvement"
          icon={<Sparkles size={18} />}
          iconBg="bg-amber-50 dark:bg-amber-950/40"
          iconColor="text-amber-600 dark:text-amber-400"
          delay={0.1}
        />

        <DashboardCard
          title="Avg Processing"
          value={`${averageProcessing}s`}
          subtitle="Per invoice"
          icon={<Clock3 size={18} />}
          iconBg="bg-sky-50 dark:bg-sky-950/40"
          iconColor="text-sky-600 dark:text-sky-400"
          delay={0.15}
        />
      </div>

      {/* invoice table */}
      <div className="relative rounded-2xl border border-zinc-200/60 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-sm">
        <div className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-zinc-900 dark:text-white">
              Invoice Activity
            </h2>

            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              AI processed invoices and extraction activity.
            </p>
          </div>

          <div className="relative w-full lg:w-[280px]">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500"
            />

            <input
              type="text"
              placeholder="Search invoices..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full h-10 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white pl-10 pr-4 text-sm outline-none focus:border-zinc-400 dark:focus:border-violet-500 focus:bg-white dark:focus:bg-zinc-950 transition-all"
            />
          </div>
        </div>

        {invoices.length === 0 && !tableLoading ? (
          <div className="py-16 text-center">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 flex items-center justify-center text-zinc-400 dark:text-zinc-500 mb-3">
              <UploadCloud size={20} />
            </div>

            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
              No invoices found
            </h3>

            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-[280px] mx-auto leading-relaxed">
              Upload an invoice or create one manually to get started with AI
              extraction.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
                  <th className="text-left px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Invoice
                  </th>

                  <th className="text-left px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Vendor
                  </th>

                  <th className="text-left px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Amount
                  </th>

                  <th className="text-left px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Confidence
                  </th>

                  <th className="text-left px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Source
                  </th>
                </tr>
              </thead>

              <tbody>
                {tableLoading ? (
                  <TableSkeleton rows={invoices.length || 5} />
                ) : (
                  invoices.map((invoice) => (
                    <tr
                      key={invoice._id}
                      onClick={() => navigate(`/invoice/${invoice._id}`)}
                      className="border-b border-zinc-100/60 dark:border-zinc-800 hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50 transition-colors duration-200 cursor-pointer"
                    >
                      <td className="px-5 py-4">
                        <div>
                          <p className="font-semibold text-sm text-zinc-900 dark:text-white hover:text-indigo-600 dark:hover:text-violet-400 transition-colors">
                            {invoice.invoiceNumber?.value || "N/A"}
                          </p>

                          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                            {invoice.invoiceDate?.value || "N/A"}
                          </p>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-zinc-600 dark:text-zinc-300 font-medium">
                        {invoice.vendor?.value || "N/A"}
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold text-zinc-900 dark:text-white">
                        {invoice.currency?.value} {invoice.totalAmount?.value}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-[80px] h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-zinc-900 dark:bg-violet-500"
                              style={{
                                width: `${
                                  invoice?.metadata?.confidenceScore || 0
                                }%`,
                              }}
                            />
                          </div>

                          <span className="text-xs text-zinc-600 dark:text-zinc-300 font-medium">
                            {invoice?.metadata?.confidenceScore || 0}%
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                            invoice.sourceType === "manual"
                              ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                              : "bg-zinc-950  dark:bg-violet-500/25 dark:text-violet-400 dark:border dark:border-violet-500/30 text-white shadow-sm"
                          }`}
                        >
                          {invoice.sourceType === "manual" ? "Manual" : "AI"}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            <div className="px-5 py-3.5 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800">
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                Page {page} of {totalPages}
              </p>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                  disabled={page === 1}
                  className="h-9 px-3.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-bold text-zinc-900 dark:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800 disabled:opacity-40 transition shadow-sm"
                >
                  Previous
                </button>

                <button
                  onClick={() => setPage((prev) => prev + 1)}
                  disabled={page === totalPages}
                  className="h-9 px-3.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-semibold text-zinc-900 dark:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800 disabled:opacity-40 transition shadow-sm"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function DashboardCard({
  title,
  value,
  subtitle,
  icon,
  iconBg,
  iconColor,
  delay,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      className="
                  flex items-center gap-3
                  rounded-2xl
                  border border-zinc-200/70 dark:border-zinc-800
                  bg-white dark:bg-zinc-950
                  px-4 py-3
                  shadow-sm
                  hover:shadow-md
                  transition-all duration-300
                  min-w-[220px]
              "
    >
      <div
        className={`
          h-10 w-10
          rounded-xl
          flex items-center justify-center
          shrink-0
          ${iconBg}
          ${iconColor}
        `}
      >
        {icon}
      </div>

      <div>
        <p className="text-[11px] uppercase font-semibold tracking-wider text-zinc-400 dark:text-zinc-500">
          {title}
        </p>

        <div className="flex items-end gap-2 mt-1">
          <h2 className="text-2xl font-bold text-zinc-950 dark:text-white">
            {value}
          </h2>

          <span className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
            {subtitle}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default Dashboard;

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { Search, FileText, Sparkles, Brain, Clock3 } from "lucide-react";

import { getInvoices } from "../services/invoiceApi";

import AppLayout from "../components/layout/AppLayout";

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
    return (
      <div className="min-h-screen bg-[#F7F7F5] p-6">
        <div className="max-w-7xl mx-auto space-y-4 animate-pulse">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <div className="h-3 w-28 bg-zinc-200 rounded-full"></div>

              <div className="h-8 w-44 bg-zinc-200 rounded-xl"></div>

              <div className="h-3 w-72 bg-zinc-200 rounded-full"></div>
            </div>

            <div className="flex gap-3">
              <div className="h-10 w-32 bg-zinc-200 rounded-xl"></div>

              <div className="h-10 w-32 bg-zinc-200 rounded-xl"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-28 rounded-2xl bg-white border border-zinc-200"
              ></div>
            ))}
          </div>

          <div className="h-[450px] rounded-2xl bg-white border border-zinc-200"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative space-y-4 overflow-hidden">
      {/* ambient glow */}
      <div className="pointer-events-none absolute top-[-140px] right-[-120px] w-[420px] h-[420px] rounded-full bg-gradient-to-br from-zinc-900/10 via-zinc-400/10 to-transparent blur-3xl opacity-70"></div>

      {/* header */}
      <div className="relative flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-[11px] font-medium text-zinc-500 mb-2 tracking-[0.15em] uppercase">
            AI Invoice Intelligence
          </p>

          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
            Dashboard
          </h1>

          <p className="text-sm text-zinc-500 mt-2 max-w-xl leading-relaxed">
            Monitor invoice extraction, confidence scoring, and AI processing
            activity.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/upload"
            className="h-10 px-4 rounded-xl bg-zinc-900 text-white text-sm font-medium flex items-center justify-center hover:bg-zinc-800 transition"
          >
            Upload Invoice
          </Link>

          <Link
            to="/manual-invoice"
            className="h-10 px-4 rounded-xl border border-zinc-200 bg-white text-zinc-700 text-sm font-medium flex items-center justify-center hover:bg-zinc-50 transition"
          >
            Manual Entry
          </Link>
        </div>
      </div>

      {/* analytics */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <DashboardCard
          title="Total Invoices"
          value={totalInvoices}
          icon={<FileText size={17} />}
        />

        <DashboardCard
          title="AI Processed"
          value={aiInvoices}
          icon={<Brain size={17} />}
        />

        <DashboardCard
          title="Avg Confidence"
          value={`${averageConfidence}%`}
          icon={<Sparkles size={17} />}
        />

        <DashboardCard
          title="Avg Processing"
          value={`${averageProcessing}s`}
          icon={<Clock3 size={17} />}
        />
      </div>

      {/* invoice table */}
      <div className="relative rounded-2xl border border-zinc-200 bg-white overflow-hidden">
        {/* top */}
        <div className="px-5 py-3.5 border-b border-zinc-100 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-zinc-900">
              Invoice Activity
            </h2>

            <p className="text-xs text-zinc-500 mt-1">
              AI processed invoices and extraction activity.
            </p>
          </div>

          <div className="relative w-full lg:w-[280px]">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
            />

            <input
              type="text"
              placeholder="Search invoices..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);

                setPage(1);
              }}
              className="w-full h-11 rounded-xl border border-zinc-200 bg-zinc-50 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-zinc-300 transition"
            />
          </div>
        </div>

        {/* loading bar */}
        {tableLoading && (
          <div className="h-[2px] w-full bg-zinc-100 overflow-hidden">
            <div className="h-full w-1/3 bg-zinc-900 animate-pulse"></div>
          </div>
        )}

        {/* empty */}
        {invoices.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-sm text-zinc-500">No invoices found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-100 bg-zinc-50/50">
                  <th className="text-left px-5 py-3 text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                    Invoice
                  </th>

                  <th className="text-left px-5 py-3 text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                    Vendor
                  </th>

                  <th className="text-left px-5 py-3 text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                    Amount
                  </th>

                  <th className="text-left px-5 py-3 text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                    Confidence
                  </th>

                  <th className="text-left px-5 py-3 text-[11px] font-medium uppercase tracking-wide text-zinc-400">
                    Source
                  </th>
                </tr>
              </thead>

              <tbody>
                {invoices.map((invoice) => (
                  <tr
                    key={invoice._id}
                    onClick={() => navigate(`/invoice/${invoice._id}`)}
                    className="border-b border-zinc-100 hover:bg-zinc-50/80 transition-colors duration-200 cursor-pointer"
                  >
                    <td className="px-5 py-3.5">
                      <div>
                        <p className="font-medium text-sm text-zinc-900">
                          {invoice.invoiceNumber?.value || "N/A"}
                        </p>

                        <p className="text-xs text-zinc-500 mt-1">
                          {invoice.invoiceDate?.value || "N/A"}
                        </p>
                      </div>
                    </td>

                    <td className="px-5 py-3.5 text-sm text-zinc-700">
                      {invoice.vendor?.value || "N/A"}
                    </td>

                    <td className="px-5 py-3.5 text-sm font-medium text-zinc-900">
                      {invoice.currency?.value} {invoice.totalAmount?.value}
                    </td>

                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-[80px] h-1.5 rounded-full bg-zinc-200 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-zinc-900"
                            style={{
                              width: `${
                                invoice?.metadata?.confidenceScore || 0
                              }%`,
                            }}
                          />
                        </div>

                        <span className="text-xs text-zinc-600">
                          {invoice?.metadata?.confidenceScore || 0}%
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-3.5">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                          invoice.sourceType === "manual"
                            ? "bg-zinc-100 text-zinc-600"
                            : "bg-zinc-900 text-white"
                        }`}
                      >
                        {invoice.sourceType === "manual" ? "Manual" : "AI"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* pagination */}
            <div className="px-5 py-3.5 flex items-center justify-between border-t border-zinc-100">
              <p className="text-xs text-zinc-500">
                Page {page} of {totalPages}
              </p>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                  disabled={page === 1}
                  className="h-9 px-3 rounded-lg border border-zinc-200 bg-white text-xs text-zinc-700 hover:bg-zinc-50 disabled:opacity-40 transition"
                >
                  Previous
                </button>

                <button
                  onClick={() => setPage((prev) => prev + 1)}
                  disabled={page === totalPages}
                  className="h-9 px-3 rounded-lg border border-zinc-200 bg-white text-xs text-zinc-700 hover:bg-zinc-50 disabled:opacity-40 transition"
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

function DashboardCard({ title, value, icon }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-3.5 hover:border-zinc-300 hover:shadow-sm transition-all duration-200">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">
            {title}
          </p>

          <h2 className="text-[26px] font-semibold tracking-tight mt-2 text-zinc-900">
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

export default Dashboard;

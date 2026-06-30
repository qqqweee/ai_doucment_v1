import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Sparkles, Clock3, Brain, ShieldCheck, Trash2 } from "lucide-react";

import InvoiceForm from "../components/InvoiceForm";
import SkeletonInvoiceDetails from "../components/loaders/SkeletonInvoiceDetails";

import {
  getInvoiceById,
  updateInvoice,
  deleteInvoice,
} from "../services/invoiceApi";

function InvoiceDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [invoiceData, setInvoiceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeField, setActiveField] = useState(null);

  useEffect(() => {
    fetchInvoice();
  }, []);

  const fetchInvoice = async () => {
    try {
      const response = await getInvoiceById(id);
      setInvoiceData(response.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch invoice");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateInvoice = async () => {
    try {
      setSaving(true);
      const response = await updateInvoice(id, invoiceData);
      setInvoiceData(response.data);
      alert(response.message);
    } catch (error) {
      console.log(error);
      alert("Failed to update invoice");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteInvoice = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this invoice?",
    );
    if (!confirmDelete) return;
    try {
      const response = await deleteInvoice(id);
      alert(response.message);
      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Failed to delete invoice");
    }
  };

  if (loading) return <SkeletonInvoiceDetails />;

  if (!invoiceData) {
    return (
      <div className="py-16 text-center">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          Invoice not found
        </h3>
      </div>
    );
  }

  const isManual = invoiceData.sourceType === "manual";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-6 flex-wrap">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Link
              to="/"
              className="text-xs font-semibold text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <span className="text-zinc-300 dark:text-zinc-700 text-xs">/</span>
            <p className="text-xs font-semibold text-zinc-900 dark:text-white">
              Invoice Details
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {invoiceData.invoiceNumber?.value || "Invoice"}
            </h1>
            <span
              className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                isManual
                  ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                  : "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900"
              }`}
            >
              {isManual ? "Manual Entry" : "AI Processed"}
            </span>
          </div>

          <p className="text-zinc-500 dark:text-zinc-400 mt-1.5 text-xs font-medium">
            {invoiceData.vendor?.value || "Unknown Vendor"} •{" "}
            {invoiceData.invoiceDate?.value || "No Date"}
          </p>
        </div>

        <button
          onClick={handleDeleteInvoice}
          className="h-10 px-4 rounded-xl border border-red-200 dark:border-red-900 bg-red-50/50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-sm font-semibold flex items-center gap-2 hover:bg-red-50 dark:hover:bg-red-900/50 transition"
        >
          <Trash2 size={15} />
          Delete
        </button>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          {
            label: "Confidence",
            val: isManual
              ? "N/A"
              : `${invoiceData?.metadata?.confidenceScore || 0}%`,
            icon: Sparkles,
          },
          {
            label: "Processing",
            val: isManual
              ? "Manual"
              : `${Math.round((invoiceData?.metadata?.executionTime || 0) / 1000)}s`,
            icon: Clock3,
          },
          {
            label: "Source",
            val: isManual ? "Manual" : "AI Extracted",
            icon: Brain,
          },
          {
            label: "Quality",
            val: isManual
              ? "Manual"
              : invoiceData?.metadata?.extractionScore?.extractionQuality ||
                "Good",
            icon: ShieldCheck,
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-zinc-200/60 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-5 py-4 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  {item.label}
                </p>
                <h2 className="text-[24px] font-bold tracking-tight text-zinc-950 dark:text-white capitalize">
                  {item.val}
                </h2>
              </div>
              <div className="w-10 h-10 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 flex items-center justify-center">
                <item.icon
                  size={16}
                  className="text-zinc-500 dark:text-zinc-400"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Form Section */}
      <div className="rounded-2xl border border-zinc-200/60 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm overflow-hidden">
        <InvoiceForm
          invoiceData={invoiceData}
          setInvoiceData={setInvoiceData}
          previewUrl={invoiceData.imageUrl}
          activeField={activeField}
          setActiveField={setActiveField}
          handleSaveInvoice={handleUpdateInvoice}
          saving={saving}
          metadata={invoiceData.metadata}
        />
      </div>
    </div>
  );
}

export default InvoiceDetails;

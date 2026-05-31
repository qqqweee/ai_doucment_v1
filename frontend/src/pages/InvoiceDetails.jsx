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

  if (loading) {
    return <SkeletonInvoiceDetails />;
  }

  if (!invoiceData) {
    return (
      <div className="py-16 text-center">
        <h3 className="text-sm font-semibold text-zinc-900">Invoice not found</h3>
      </div>
    );
  }

  const isManual = invoiceData.sourceType === "manual";

  return (
    <div className="space-y-6">
      {/* header */}
      <div className="flex items-start justify-between gap-6 flex-wrap">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Link
              to="/"
              className="text-xs font-semibold text-zinc-400 hover:text-zinc-900 transition-colors"
            >
              Dashboard
            </Link>

            <span className="text-zinc-300 text-xs">/</span>

            <p className="text-xs font-semibold text-zinc-900">Invoice Details</p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-950">
              {invoiceData.invoiceNumber?.value || "Invoice"}
            </h1>

            <span
              className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                isManual
                  ? "bg-zinc-100 text-zinc-600"
                  : "bg-emerald-955 bg-emerald-50 text-emerald-700 border border-emerald-100"
              }`}
            >
              {isManual ? "Manual Entry" : "AI Processed"}
            </span>
          </div>

          <p className="text-zinc-500 mt-1.5 text-xs font-medium">
            {invoiceData.vendor?.value || "Unknown Vendor"} • {invoiceData.invoiceDate?.value || "No Date"}
          </p>
        </div>

        <button
          onClick={handleDeleteInvoice}
          className="h-10 px-4 rounded-xl border border-red-200 bg-red-50/50 text-red-600 text-sm font-semibold flex items-center gap-2 hover:bg-red-50 hover:text-red-700 transition shadow-sm"
        >
          <Trash2 size={15} />
          Delete
        </button>
      </div>

      {/* analytics cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-zinc-200/60 bg-white px-5 py-4 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">Confidence</p>

              <h2 className="text-[26px] font-bold tracking-tight text-zinc-950">
                {isManual
                  ? "N/A"
                  : `${invoiceData?.metadata?.confidenceScore || 0}%`}
              </h2>
            </div>

            <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center">
              <Sparkles size={16} className="text-zinc-500" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200/60 bg-white px-5 py-4 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">Processing</p>

              <h2 className="text-[26px] font-bold tracking-tight text-zinc-950">
                {isManual
                  ? "Manual"
                  : `${Math.round((invoiceData?.metadata?.executionTime || 0) / 1000)}s`}
              </h2>
            </div>

            <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center">
              <Clock3 size={16} className="text-zinc-500" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200/60 bg-white px-5 py-4 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">Source</p>

              <h2 className="text-[24px] font-bold tracking-tight text-zinc-950">
                {isManual ? "Manual" : "AI Extracted"}
              </h2>
            </div>

            <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center">
              <Brain size={16} className="text-zinc-500" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200/60 bg-white px-5 py-4 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">Quality</p>

              <h2 className="text-[24px] font-bold tracking-tight text-zinc-950 capitalize">
                {isManual
                  ? "Manual Entry"
                  : invoiceData?.metadata?.extractionScore?.extractionQuality ||
                    "Good"}
              </h2>
            </div>

            <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center">
              <ShieldCheck size={16} className="text-zinc-500" />
            </div>
          </div>
        </div>
      </div>

      {/* form section */}
      <div className="rounded-2xl border border-zinc-200/60 bg-white shadow-sm overflow-hidden">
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

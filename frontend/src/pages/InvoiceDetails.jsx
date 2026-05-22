import { useEffect, useState } from "react";

import { useParams, Link, useNavigate } from "react-router-dom";

import { Sparkles, Clock3, Brain, ShieldCheck, Trash2 } from "lucide-react";

import InvoiceForm from "../components/InvoiceForm";

import AppLayout from "../components/layout/AppLayout";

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
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F7F5]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-zinc-300 border-t-zinc-900 rounded-full animate-spin"></div>

          <p className="text-zinc-500 text-sm">Loading invoice...</p>
        </div>
      </div>
    );
  }

  if (!invoiceData) {
    return <div className="p-10 text-center">Invoice not found</div>;
  }

  const isManual = invoiceData.sourceType === "manual";

  return (
    <div className="space-y-6">
      {/* header */}
      <div className="flex items-start justify-between gap-6 flex-wrap">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <Link
              to="/"
              className="text-sm text-zinc-500 hover:text-zinc-900 transition"
            >
              Dashboard
            </Link>

            <span className="text-zinc-300">/</span>

            <p className="text-sm text-zinc-900 font-medium">Invoice Details</p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-900">
              {invoiceData.invoiceNumber?.value}
            </h1>

            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                isManual
                  ? "bg-zinc-200 text-zinc-700"
                  : "bg-emerald-100 text-emerald-700"
              }`}
            >
              {isManual ? "Manual Entry" : "AI Processed"}
            </span>
          </div>

          <p className="text-zinc-500 mt-3 text-sm">
            {invoiceData.vendor?.value} • {invoiceData.invoiceDate?.value}
          </p>
        </div>

        <button
          onClick={handleDeleteInvoice}
          className="h-10 px-4 rounded-2xl border border-red-200 bg-red-50 text-red-600 text-sm font-medium flex items-center gap-2 hover:bg-red-100 transition"
        >
          <Trash2 size={15} />
          Delete
        </button>
      </div>

      {/* analytics cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-3xl border border-zinc-200 bg-white/90 backdrop-blur-sm px-5 py-5 shadow-[0_10px_30px_rgba(0,0,0,0.03)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-zinc-500">Confidence</p>

              <h2 className="text-3xl font-semibold tracking-tight mt-3 text-zinc-900">
                {isManual
                  ? "N/A"
                  : `${invoiceData?.metadata?.confidenceScore || 0}%`}
              </h2>
            </div>

            <div className="w-11 h-11 rounded-2xl bg-gradient-to-b from-zinc-100 to-zinc-50 flex items-center justify-center">
              <Sparkles size={18} className="text-zinc-700" />
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white/90 backdrop-blur-sm px-5 py-5 shadow-[0_10px_30px_rgba(0,0,0,0.03)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-zinc-500">Processing</p>

              <h2 className="text-3xl font-semibold tracking-tight mt-3 text-zinc-900">
                {isManual
                  ? "Manual"
                  : `${Math.round((invoiceData?.metadata?.executionTime || 0) / 1000)}s`}
              </h2>
            </div>

            <div className="w-11 h-11 rounded-2xl bg-gradient-to-b from-zinc-100 to-zinc-50 flex items-center justify-center">
              <Clock3 size={18} className="text-zinc-700" />
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white/90 backdrop-blur-sm px-5 py-5 shadow-[0_10px_30px_rgba(0,0,0,0.03)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-zinc-500">Source</p>

              <h2 className="text-2xl font-semibold tracking-tight mt-3 text-zinc-900">
                {isManual ? "Manual" : "AI Extracted"}
              </h2>
            </div>

            <div className="w-11 h-11 rounded-2xl bg-gradient-to-b from-zinc-100 to-zinc-50 flex items-center justify-center">
              <Brain size={18} className="text-zinc-700" />
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white/90 backdrop-blur-sm px-5 py-5 shadow-[0_10px_30px_rgba(0,0,0,0.03)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-zinc-500">Quality</p>

              <h2 className="text-2xl font-semibold tracking-tight mt-3 text-zinc-900 capitalize">
                {isManual
                  ? "Manual Entry"
                  : invoiceData?.metadata?.extractionScore?.extractionQuality ||
                    "Good"}
              </h2>
            </div>

            <div className="w-11 h-11 rounded-2xl bg-gradient-to-b from-zinc-100 to-zinc-50 flex items-center justify-center">
              <ShieldCheck size={18} className="text-zinc-700" />
            </div>
          </div>
        </div>
      </div>

      {/* form section */}
      <div className="rounded-[30px] border border-zinc-200 bg-white/90 backdrop-blur-sm shadow-[0_10px_30px_rgba(0,0,0,0.03)] overflow-hidden">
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

import { useRef, useState, useEffect, useMemo } from "react";
import { Sparkles, Brain, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import SaveLoader from "./loaders/SaveLoader";

function InvoiceForm({
  invoiceData,
  setInvoiceData,
  previewUrl,
  activeField,
  setActiveField,
  handleSaveInvoice,
  saving,
  metadata,
}) {
  const imageRef = useRef(null);
  const [imageMetrics, setImageMetrics] = useState({
    renderedWidth: 0,
    renderedHeight: 0,
    offsetX: 0,
    offsetY: 0,
  });

  const updateSize = () => {
    if (!imageRef.current) return;
    const img = imageRef.current;
    const container = img.parentElement;
    const renderedWidth = img.clientWidth;
    const renderedHeight = img.clientHeight;
    const offsetX = (container.clientWidth - renderedWidth) / 2;
    const offsetY = (container.clientHeight - renderedHeight) / 2;

    setImageMetrics({ renderedWidth, renderedHeight, offsetX, offsetY });
  };

  useEffect(() => {
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const scale = useMemo(() => {
    if (!activeField?.bbox || imageMetrics.renderedWidth === 0) return null;
    const bbox = activeField.bbox;
    const isNormalized = bbox.every((v) => v <= 1);
    return isNormalized
      ? { x: imageMetrics.renderedWidth, y: imageMetrics.renderedHeight }
      : {
          x: imageMetrics.renderedWidth / 1000,
          y: imageMetrics.renderedHeight / 1000,
        };
  }, [activeField, imageMetrics]);

  const confidencePercent = useMemo(() => {
    const raw = parseFloat(metadata?.extractionScore?.extractionScore) || 0;
    const normalized = raw <= 1 ? raw * 100 : raw;
    return Math.min(Math.max(normalized, 0), 100);
  }, [metadata]);

  const fields = [
    { label: "Vendor", key: "vendor" },
    { label: "Invoice Number", key: "invoiceNumber" },
    { label: "Invoice Date", key: "invoiceDate" },
    { label: "Total Amount", key: "totalAmount" },
  ];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1.12fr_0.88fr] min-h-[600px]">
      {/* LEFT: Preview */}
      <div className="border-r border-zinc-200 dark:border-zinc-800 p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Document Preview
            </p>
            <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white mt-1">
              Invoice Scan
            </h2>
          </div>
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-[11px] font-medium">
            <Sparkles size={12} /> Live Highlight
          </div>
        </div>

        <div className="relative rounded-[26px] border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-5 flex items-center justify-center overflow-auto">
          <img
            ref={imageRef}
            src={previewUrl}
            alt="Invoice"
            onLoad={updateSize}
            className="max-w-full max-h-[720px] object-contain rounded-2xl shadow-sm bg-white"
          />

          {activeField?.bbox?.length === 4 && scale && (
            <div
              className="absolute pointer-events-none z-10 transition-all duration-300"
              style={{
                left: imageMetrics.offsetX + activeField.bbox[0] * scale.x,
                top: imageMetrics.offsetY + activeField.bbox[1] * scale.y,
                width:
                  Math.abs(activeField.bbox[2] - activeField.bbox[0]) * scale.x,
                height:
                  Math.abs(activeField.bbox[3] - activeField.bbox[1]) * scale.y,
              }}
            >
              <div className="absolute inset-0 bg-violet-400/20 blur-md rounded-xl"></div>
              <div className="relative w-full h-full rounded-xl border-2 border-violet-400 bg-violet-300/15">
                <div className="absolute inset-0 rounded-xl border-2 border-violet-400 animate-pulse opacity-50"></div>
                <div className="absolute -top-8 left-0 px-3 py-1.5 rounded-full bg-violet-500 text-white text-[10px] font-semibold shadow-lg whitespace-nowrap flex items-center gap-1.5">
                  <CheckCircle2 size={10} />{" "}
                  {(activeField.value || "Field").substring(0, 20)}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT: Form */}
      <div className="p-5 bg-zinc-50 dark:bg-zinc-900 rounded-3xl">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Extracted Data
            </p>
            <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white mt-1">
              Invoice Details
            </h2>
          </div>
          <div className="w-9 h-9 rounded-2xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 flex items-center justify-center">
            <Brain size={15} />
          </div>
        </div>

        <div className="space-y-2.5">
          {fields.map((field) => (
            <motion.div
              key={field.key}
              onClick={() => setActiveField(invoiceData[field.key])}
              whileTap={{ scale: 0.99 }}
              className={`rounded-2xl border transition-all cursor-pointer p-3.5 ${
                activeField === invoiceData[field.key]
                  ? "border-violet-300 dark:border-violet-700 bg-violet-50 dark:bg-violet-950/40"
                  : "border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 hover:border-zinc-300 dark:hover:border-zinc-600"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400 dark:text-zinc-500 mb-1.5">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    value={invoiceData[field.key]?.value || ""}
                    onChange={(e) => {
                      const newData = { ...invoiceData };
                      newData[field.key].value = e.target.value;
                      setInvoiceData(newData);
                    }}
                    className="w-full bg-transparent text-[15px] font-semibold text-zinc-900 dark:text-zinc-100 outline-none"
                  />
                </div>
                <CheckCircle2
                  size={15}
                  className={`mt-0.5 ${activeField === invoiceData[field.key] ? "text-violet-500" : "text-zinc-300 dark:text-zinc-600"}`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Analytics Card */}
        {metadata && (
          <div className="mt-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-[11px] text-zinc-400 font-semibold">
                  AI Confidence
                </p>
                <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white mt-1">
                  {confidencePercent.toFixed(0)}%
                </h3>
              </div>
              <div className="w-9 h-9 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 flex items-center justify-center">
                <Sparkles
                  size={15}
                  className="text-zinc-500 dark:text-zinc-400"
                />
              </div>
            </div>
            <div className="w-full h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-violet-500 transition-all duration-700"
                style={{ width: `${confidencePercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Metadata */}
        {metadata && (
          <div className="mt-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-[11px] text-zinc-400 font-semibold">
                  Extraction Metadata
                </p>
                <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white mt-1">
                  AI Processing Details
                </h3>
              </div>
              <div className="w-9 h-9 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 flex items-center justify-center shrink-0">
                <Brain size={15} className="text-zinc-500 dark:text-zinc-400" />
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-500 dark:text-zinc-400">Model</span>
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {metadata?.modelUsed || "Gemini"}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-500 dark:text-zinc-400">
                  Execution Time
                </span>
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {metadata?.executionTime
                    ? `${(metadata.executionTime / 1000).toFixed(1)}s`
                    : "N/A"}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-500 dark:text-zinc-400">
                  Extraction Quality
                </span>
                <span className="font-semibold text-zinc-900 dark:text-zinc-100 capitalize">
                  {metadata?.extractionScore?.extractionQuality || "Good"}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-500 dark:text-zinc-400">
                  Source Type
                </span>
                <span className="font-semibold text-zinc-900 dark:text-zinc-100 capitalize">
                  {invoiceData?.sourceType || "AI"}
                </span>
              </div>
            </div>
          </div>
        )}

        <motion.button
          onClick={handleSaveInvoice}
          disabled={saving}
          whileTap={{ scale: 0.985 }}
          className="w-full h-11 rounded-2xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-sm font-semibold mt-5 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors disabled:opacity-50 flex items-center justify-center shadow-sm"
        >
          {saving ? <SaveLoader label="Saving..." /> : "Save Invoice"}
        </motion.button>
      </div>
    </div>
  );
}

export default InvoiceForm;

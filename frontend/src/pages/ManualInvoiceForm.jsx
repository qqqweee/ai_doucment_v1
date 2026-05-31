import { useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";

import { saveManualInvoice } from "../services/invoiceApi";
import SaveLoader from "../components/loaders/SaveLoader";

const InputField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  activeField,
  setActiveField,
}) => {
  const isDate = type === "date";
  const isFocused = activeField === name;
  const hasValue = value !== undefined && value !== null && value !== "";

  return (
    <div className="relative group">
      <label
        htmlFor={name}
        className={`
          absolute left-4 px-1.5 z-10 text-[11px] font-semibold tracking-wide transition-all duration-200 pointer-events-none
          ${
            hasValue || isDate
              ? "-top-2 bg-white text-zinc-400 font-bold"
              : "top-3.5 text-zinc-400 group-focus-within:-top-2 group-focus-within:bg-white group-focus-within:text-zinc-800"
          }
        `}
      >
        {label}
      </label>

      <input
        id={name}
        type={type}
        name={name}
        value={value ?? ""}
        onChange={onChange}
        onFocus={() => setActiveField(name)}
        onBlur={() => setActiveField(null)}
        className={`
          w-full h-11 rounded-xl border px-4 text-zinc-900 outline-none transition-all duration-200 font-medium text-sm
          ${
            isFocused
              ? "border-zinc-900 bg-white ring-4 ring-zinc-900/5 shadow-sm"
              : "border-zinc-200 bg-zinc-50/50 hover:border-zinc-300"
          }
        `}
      />
    </div>
  );
};

export default function ManualInvoiceForm() {
  const [loading, setLoading] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [activeField, setActiveField] = useState(null);

  const [formData, setFormData] = useState({
    invoiceNumber: "",
    vendor: "",
    invoiceDate: "",
    dueDate: "",
    subtotal: "",
    tax: "",
    totalAmount: "",
    currency: "",
    paymentMethod: "",
    image: null,
  });

  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    if (formData.image) {
      const url = URL.createObjectURL(formData.image);
      setPreviewUrl(url);
      setIsScanning(true);

      const timer = setTimeout(() => setIsScanning(false), 1400);

      return () => {
        URL.revokeObjectURL(url);
        clearTimeout(timer);
      };
    } else {
      setPreviewUrl(null);
      setIsScanning(false);
    }
  }, [formData.image]);

  const { scrollY } = useScroll();
  const formTranslation = useTransform(scrollY, [0, 1000], [0, 480]);
  const smoothFormY = useSpring(formTranslation, {
    stiffness: 75,
    damping: 20,
    mass: 0.4,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : (value ?? ""),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const invoicePayload = {
        sourceType: "manual",
        invoiceNumber: {
          value: formData.invoiceNumber,
        },
        vendor: {
          value: formData.vendor,
        },
        invoiceDate: {
          value: formData.invoiceDate,
        },
        dueDate: {
          value: formData.dueDate,
        },
        subtotal: {
          value: formData.subtotal,
        },
        tax: {
          value: formData.tax,
        },
        totalAmount: {
          value: formData.totalAmount,
        },
        currency: {
          value: formData.currency,
        },
        paymentMethod: {
          value: formData.paymentMethod,
        },
        lineItems: [],
      };

      const submitData = new FormData();
      submitData.append("invoiceData", JSON.stringify(invoicePayload));

      if (formData.image) {
        submitData.append("image", formData.image);
      }

      await saveManualInvoice(submitData);
      alert("Invoice saved successfully");

      setFormData({
        invoiceNumber: "",
        vendor: "",
        invoiceDate: "",
        dueDate: "",
        subtotal: "",
        tax: "",
        totalAmount: "",
        currency: "",
        paymentMethod: "",
        image: null,
      });
    } catch (error) {
      console.error(error);
      alert("Failed to save invoice");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      {/* header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <p className="text-[11px] font-semibold text-zinc-500 mb-1.5 tracking-wider uppercase">
            Document Workspace
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-950">
            Manual Audit Flow
          </h1>
          <p className="text-sm text-zinc-500 mt-1 max-w-xl leading-relaxed">
            Upload a document preview and manually index key-value fields for
            verification.
          </p>
        </div>
      </div>

      {/* WORKSPACE */}
      <div className="flex flex-col xl:flex-row gap-6 items-start relative">
        {/* LEFT PANEL - Source Document */}
        <div className="w-full xl:w-[42%] xl:sticky xl:top-[80px] z-10">
          <div className="rounded-2xl border border-zinc-200/60 bg-white shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                Source Document
              </span>

              {isScanning && (
                <span className="text-xs text-zinc-900 font-semibold animate-pulse">
                  Analyzing...
                </span>
              )}
            </div>

            <div className="p-5">
              {!formData.image ? (
                <label className="group flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-200 bg-zinc-50/30 h-[370px] cursor-pointer hover:border-zinc-900 hover:bg-zinc-50/50 transition-all duration-300">
                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleChange}
                    className="hidden"
                  />
                  <span className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-200">
                    📄
                  </span>
                  <h3 className="text-sm font-semibold text-zinc-900">
                    Upload Invoice Capture
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">PNG, JPG, or PDF</p>
                </label>
              ) : (
                <div className="rounded-xl overflow-hidden border border-zinc-200 bg-zinc-50/30 p-1.5 relative">
                  <div
                    data-lenis-prevent
                    className="rounded-lg overflow-y-auto bg-white h-[480px] relative custom-scrollbar"
                  >
                    <img
                      src={previewUrl}
                      alt="Invoice View"
                      className="w-full h-auto object-contain block"
                    />

                    <AnimatePresence>
                      {isScanning && (
                        <motion.div
                          initial={{ top: "0%" }}
                          animate={{ top: "100%" }}
                          exit={{ opacity: 0 }}
                          transition={{
                            duration: 1.4,
                            ease: "easeInOut",
                          }}
                          className="absolute left-0 w-full h-[2px] bg-zinc-900 shadow-[0_0_8px_rgba(0,0,0,0.5)] z-20"
                        />
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL - Extracted Key-Values */}
        <div className="w-full xl:w-[52%]">
          <motion.div
            style={{
              y: smoothFormY,
            }}
            className="w-full rounded-2xl border border-zinc-200/60 bg-white shadow-sm overflow-hidden will-change-transform"
          >
            <div className="px-5 py-3.5 border-b border-zinc-100 bg-zinc-50/50">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                Extracted Key-Values
              </span>
            </div>

            <form
              id="manual-form"
              onSubmit={handleSubmit}
              className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <InputField
                label="Invoice Number"
                name="invoiceNumber"
                value={formData.invoiceNumber}
                onChange={handleChange}
                activeField={activeField}
                setActiveField={setActiveField}
              />

              <InputField
                label="Vendor Name"
                name="vendor"
                value={formData.vendor}
                onChange={handleChange}
                activeField={activeField}
                setActiveField={setActiveField}
              />

              <InputField
                label="Issue Date"
                name="invoiceDate"
                type="date"
                value={formData.invoiceDate}
                onChange={handleChange}
                activeField={activeField}
                setActiveField={setActiveField}
              />

              <InputField
                label="Due Date"
                name="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={handleChange}
                activeField={activeField}
                setActiveField={setActiveField}
              />

              <InputField
                label="Subtotal Amount"
                name="subtotal"
                type="number"
                value={formData.subtotal}
                onChange={handleChange}
                activeField={activeField}
                setActiveField={setActiveField}
              />

              <InputField
                label="Tax Value"
                name="tax"
                type="number"
                value={formData.tax}
                onChange={handleChange}
                activeField={activeField}
                setActiveField={setActiveField}
              />

              <InputField
                label="Total Amount"
                name="totalAmount"
                type="number"
                value={formData.totalAmount}
                onChange={handleChange}
                activeField={activeField}
                setActiveField={setActiveField}
              />

              <InputField
                label="Currency Type"
                name="currency"
                value={formData.currency}
                onChange={handleChange}
                activeField={activeField}
                setActiveField={setActiveField}
              />

              <div className="md:col-span-2">
                <InputField
                  label="Preferred Payment Method"
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  activeField={activeField}
                  setActiveField={setActiveField}
                />
              </div>
            </form>

            <div className="flex justify-end gap-3 px-5 py-4 border-t border-zinc-100 bg-zinc-50/30">
              {formData.image && (
                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      image: null,
                    }))
                  }
                  className="h-10 px-4 rounded-xl border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900 hover:border-zinc-300 transition-all text-sm font-semibold shadow-sm"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                form="manual-form"
                disabled={loading || isScanning}
                className="h-10 px-5 rounded-xl bg-zinc-950 hover:bg-zinc-900 text-white text-sm font-semibold transition-all shadow-sm flex items-center justify-center gap-2"
              >
                {loading ? (
                  <SaveLoader label="Verifying..." />
                ) : (
                  "Verify & Save"
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

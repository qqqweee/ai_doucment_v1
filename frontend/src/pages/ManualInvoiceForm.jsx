import { useEffect, useState } from "react";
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
  error,
  setErrors,
}) => {
  const isDate = type === "date";
  const isFocused = activeField === name;
  const hasValue = value !== undefined && value !== null && value !== "";

  return (
    <div className="relative group">
      <label
        htmlFor={name}
        className={`absolute left-4 px-1.5 z-10 text-[11px] font-semibold tracking-wide transition-all duration-200 pointer-events-none ${
          hasValue || isDate
            ? "-top-2 bg-white dark:bg-zinc-950 text-zinc-500 dark:text-zinc-400 font-bold"
            : "top-3.5 text-zinc-400 dark:text-zinc-500 group-focus-within:-top-2 group-focus-within:bg-white dark:group-focus-within:bg-zinc-950 group-focus-within:text-zinc-900 dark:group-focus-within:text-zinc-200"
        } ${error ? "!text-red-500" : ""}`}
      >
        {label}
      </label>

      <input
        id={name}
        type={type}
        name={name}
        value={value ?? ""}
        onFocus={() => {
          setActiveField(name);
          if (error) setErrors((prev) => ({ ...prev, [name]: null }));
        }}
        onBlur={() => setActiveField(null)}
        onChange={(e) => {
          if (error) setErrors((prev) => ({ ...prev, [name]: null }));
          onChange(e);
        }}
        className={`w-full h-11 rounded-xl border px-4 outline-none transition-all duration-200 font-medium text-sm ${
          error
            ? "border-red-500 bg-red-50 dark:bg-red-950/20 ring-1 ring-red-500"
            : isFocused
              ? "border-zinc-900 dark:border-zinc-600 bg-white dark:bg-zinc-900 ring-4 ring-zinc-900/5 dark:ring-zinc-800 shadow-sm"
              : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-zinc-700"
        }`}
      />
      {error && (
        <p className="text-[10px] text-red-500 mt-1 ml-1 font-medium">
          {error}
        </p>
      )}
    </div>
  );
};

export default function ManualInvoiceForm() {
  const [loading, setLoading] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [activeField, setActiveField] = useState(null);
  const [errors, setErrors] = useState({});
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

  const validateForm = () => {
    const newErrors = {};
    const required = ["invoiceNumber", "vendor", "invoiceDate", "totalAmount"];
    required.forEach((f) => {
      if (!formData[f]) newErrors[f] = "Required";
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : (value ?? ""),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm() || isScanning) return;
    setLoading(true);
    try {
      await saveManualInvoice(new FormData());
      alert("Invoice saved successfully");
    } catch (error) {
      alert("Failed to save invoice");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto space-y-6 p-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mb-1.5 tracking-wider uppercase">
            Document Workspace
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Manual Audit Flow
          </h1>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-6 items-start relative">
        <div className="w-full xl:w-[42%] xl:sticky xl:top-[80px] z-10">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between bg-zinc-50 dark:bg-zinc-900/50">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Source Document
              </span>
              {isScanning && (
                <span className="text-xs text-zinc-900 dark:text-white font-semibold animate-pulse">
                  Analyzing...
                </span>
              )}
            </div>
            <div className="p-5">
              {!formData.image ? (
                <label className="group flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/30 h-[370px] cursor-pointer hover:border-zinc-400 dark:hover:border-zinc-600 transition-all">
                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleChange}
                    className="hidden"
                  />
                  <span className="text-3xl mb-3">📄</span>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-200">
                    Upload Invoice Capture
                  </h3>
                </label>
              ) : (
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-1.5">
                  <div
                    data-lenis-prevent
                    className="h-[480px] overflow-y-auto custom-scrollbar rounded-lg bg-zinc-100 dark:bg-zinc-950"
                  >
                    <img
                      src={previewUrl}
                      alt="Invoice"
                      className="w-full h-auto block"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="w-full xl:w-[52%]">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-sm overflow-hidden">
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
                error={errors.invoiceNumber}
                setErrors={setErrors}
              />
              <InputField
                label="Vendor Name"
                name="vendor"
                value={formData.vendor}
                onChange={handleChange}
                activeField={activeField}
                setActiveField={setActiveField}
                error={errors.vendor}
                setErrors={setErrors}
              />
              <InputField
                label="Issue Date"
                name="invoiceDate"
                type="date"
                value={formData.invoiceDate}
                onChange={handleChange}
                activeField={activeField}
                setActiveField={setActiveField}
                error={errors.invoiceDate}
                setErrors={setErrors}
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
                error={errors.totalAmount}
                setErrors={setErrors}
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
            <div className="flex justify-end gap-3 px-5 py-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/30">
              {formData.image && (
                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, image: null }))
                  }
                  className="h-10 px-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-600 transition-all text-sm font-semibold"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                form="manual-form"
                disabled={loading || isScanning}
                className="h-10 px-5 rounded-xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-sm font-semibold transition-all shadow-sm flex items-center justify-center gap-2"
              >
                {loading ? (
                  <SaveLoader label="Verifying..." />
                ) : (
                  "Verify & Save"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

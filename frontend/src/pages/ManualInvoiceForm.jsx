import { useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";

import { saveManualInvoice } from "../services/invoiceApi";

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
          absolute left-5 px-1 z-10 text-xs font-medium tracking-wide transition-all duration-200 pointer-events-none
          ${
            hasValue || isDate
              ? "-top-2.5 bg-white text-[#8b8071] font-semibold"
              : "top-5 text-[#8b8071] group-focus-within:-top-2.5 group-focus-within:text-xs group-focus-within:bg-white group-focus-within:text-[#2f2b26]"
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
          w-full h-16 rounded-[22px] border px-5 text-[#2f2b26] outline-none transition-all duration-200 font-medium text-sm
          ${
            isFocused
              ? "border-[#2f2b26] bg-white ring-4 ring-[#2f2b26]/5 shadow-sm"
              : "border-[#ddd4c7] bg-[#faf8f5] hover:border-[#bcae9e]"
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
    <div className="min-h-screen bg-[#faf9f6] px-8 pb-10 pt-6 subpixel-antialiased">
      <div className="max-w-[1800px] mx-auto">
        {/* HEADER */}
        <div className="sticky top-[10px] z-[120] mb-8">
          <div className="rounded-[24px] border border-[#e9e2d7] bg-[#faf9f6]/95 backdrop-blur-xl shadow-sm">
          
            <div className="flex items-center justify-between px-7 py-5">
              {/* LEFT */}
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#8b8071]">
                  Document Workspace
                </p>

                <h1 className="text-[30px] font-semibold tracking-tight text-[#2f2b26] mt-1">
                  Manual Audit Flow
                </h1>
              </div>

              {/* RIGHT */}
              <div className="flex items-center gap-3 shrink-0">
                {formData.image && (
                  <button
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        image: null,
                      }))
                    }
                    className="h-11 px-5 rounded-xl border border-[#ddd4c7] bg-white text-[#6b6257] hover:text-[#2f2b26] hover:border-[#c8bcac] transition-all text-sm font-medium"
                  >
                    Clear
                  </button>
                )}

                <button
                  type="submit"
                  form="manual-form"
                  disabled={loading || isScanning}
                  className="h-11 px-6 rounded-xl bg-[#2f2b26] hover:bg-[#1f1b17] text-white text-sm font-semibold transition-all shadow-md active:scale-[0.98]"
                >
                  {loading ? "Saving..." : "Verify & Save"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* WORKSPACE */}
        <div className="flex flex-col xl:flex-row gap-8 items-start relative">
          {/* LEFT PANEL */}
          <div className="w-full xl:w-[50%] xl:sticky xl:top-[130px] z-20">
            <div className="rounded-[28px] border border-[#e7e1d7] bg-white shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-[#efe7dc] flex items-center justify-between bg-[#faf8f5]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#8b8071]">
                  Source Document
                </span>

                {isScanning && (
                  <span className="text-xs text-[#2f2b26] font-medium animate-pulse">
                    Analyzing...
                  </span>
                )}
              </div>

              <div className="p-6">
                {!formData.image ? (
                  <label className="group flex flex-col items-center justify-center rounded-[20px] border-2 border-dashed border-[#d7cfc3] bg-[#faf8f5] h-[450px] cursor-pointer hover:border-[#2f2b26] hover:bg-white transition-all">
                    <input
                      type="file"
                      name="image"
                      accept="image/*"
                      onChange={handleChange}
                      className="hidden"
                    />

                    <span className="text-3xl mb-3">📄</span>

                    <h3 className="text-base font-bold text-[#2f2b26]">
                      Upload Invoice Capture
                    </h3>
                  </label>
                ) : (
                  <div className="space-y-3">
                    <div className="rounded-[20px] overflow-hidden border border-[#e7e1d7] bg-[#faf8f5] p-2 relative">
                      <div className="rounded-[14px] overflow-y-auto bg-white h-[calc(100vh-280px)] min-h-[450px] relative custom-scrollbar">
                        <img
                          src={previewUrl}
                          alt="Invoice View"
                          className="w-full h-auto object-contain block"
                        />

                        <AnimatePresence>
                          {isScanning && (
                            <motion.div
                              initial={{
                                top: "0%",
                              }}
                              animate={{
                                top: "100%",
                              }}
                              exit={{
                                opacity: 0,
                              }}
                              transition={{
                                duration: 1.4,
                                ease: "easeInOut",
                              }}
                              className="absolute left-0 w-full h-1 bg-[#2f2b26] shadow-[0_0_8px_#2f2b26] z-20"
                            />
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="w-full xl:w-[50%]">
            <motion.div
              style={{
                y: smoothFormY,
              }}
              className="w-full rounded-[28px] border border-[#e7e1d7] bg-white shadow-sm overflow-hidden will-change-transform"
            >
              <div className="px-6 py-4 border-b border-[#efe7dc] bg-[#faf8f5]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#8b8071]">
                  Extracted Key-Values
                </span>
              </div>

              <form
                id="manual-form"
                onSubmit={handleSubmit}
                className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5"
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
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useRef, useState, useEffect, useMemo } from "react";

function InvoiceForm({
  invoiceData,
  setInvoiceData,
  previewUrl,
  activeField,
  setActiveField,
  handleSaveInvoice,
  saving,
}) {
  const imageRef = useRef(null);
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });

  // Update sizes whenever the window or image changes
  const updateSize = () => {
    if (imageRef.current) {
      setImageSize({
        width: imageRef.current.clientWidth,
        height: imageRef.current.clientHeight,
      });
    }
  };

  useEffect(() => {
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Determine if the coordinates are 0-1000 or 0-1
  // Wrapped in useMemo to prevent unnecessary calculations on re-renders
  const scale = useMemo(() => {
    if (!activeField?.bbox || imageSize.width === 0) return { x: 1, y: 1 };
    
    const is1000Scale = activeField.bbox.some(val => val > 1.1);
    
    return {
      x: is1000Scale ? imageSize.width / 1000 : imageSize.width,
      y: is1000Scale ? imageSize.height / 1000 : imageSize.height
    };
  }, [activeField?.bbox, imageSize]);

  // Safely calculate the confidence percentage to avoid layout overflow
  const confidencePercent = useMemo(() => {
    const raw = parseFloat(invoiceData.confidence) || 0;
    // Cap at 100 and ensure it's not a crazy long decimal
    const normalized = raw <= 1 ? raw * 100 : raw;
    return Math.min(Math.max(normalized, 0), 100);
  }, [invoiceData.confidence]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-10 max-w-7xl mx-auto p-4 overflow-hidden">
      {/* LEFT: Image Preview */}
      <div className="flex flex-col min-w-0">
        <h2 className="text-2xl font-bold mb-4 text-slate-800">Invoice Preview</h2>
        
        <div className="relative border-2 border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
          <img
            ref={imageRef}
            src={previewUrl}
            alt="Invoice"
            onLoad={updateSize}
            className="w-full h-auto block"
          />

          {/* THE HIGHLIGHTER */}
          {activeField?.bbox?.length === 4 && imageSize.width > 0 && (
            <div
              className="absolute border-2 border-red-500 bg-red-500/10 transition-all duration-200 rounded sm:rounded-md pointer-events-none z-10"
              style={{
                left: activeField.bbox[0] * scale.x,
                top: activeField.bbox[1] * scale.y,
                width: Math.abs(activeField.bbox[2] - activeField.bbox[0]) * scale.x,
                height: Math.abs(activeField.bbox[3] - activeField.bbox[1]) * scale.y,
              }}
            >
              <div className="absolute -top-7 left-0 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded whitespace-nowrap shadow-sm">
                {(activeField.value || "Field").substring(0, 20)}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT: Data Form */}
      <div className="flex flex-col gap-6 min-w-0">
        <h2 className="text-2xl font-bold mb-4 text-slate-800">Extracted Details</h2>
        
        <div className="space-y-4">
          {[
            { label: "Vendor", key: "vendor" },
            { id: "invoiceNumber", label: "Invoice Number", key: "invoiceNumber" },
            { label: "Date", key: "date" },
            { label: "Total Amount", key: "totalAmount" },
          ].map((field) => (
            <div 
              key={field.key}
              onClick={() => setActiveField(invoiceData[field.key])}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                activeField === invoiceData[field.key] 
                ? "border-red-500 bg-red-50/50 shadow-sm" 
                : "border-gray-100 hover:border-gray-300 bg-gray-50/30"
              }`}
            >
              <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1">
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
                className="w-full bg-transparent text-lg font-semibold text-slate-700 outline-none"
              />
            </div>
          ))}

          {/* Optimized Confidence Score */}
          <div className="pt-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold uppercase text-slate-400 tracking-tighter">AI Confidence</label>
              <span className="text-sm font-black text-slate-600">{confidencePercent.toFixed(0)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div 
                className={`h-full transition-all duration-700 ${confidencePercent > 80 ? 'bg-green-500' : 'bg-orange-400'}`} 
                style={{ width: `${confidencePercent}%` }}
              />
            </div>
          </div>

          <button
            onClick={handleSaveInvoice}
            disabled={saving}
            className="w-full bg-slate-900 hover:bg-black text-white font-bold py-4 rounded-xl mt-6 shadow-lg transition-all active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {saving ? (
               <span className="flex items-center justify-center gap-2">
                 <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                 Saving...
               </span>
            ) : "Confirm & Save"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default InvoiceForm;
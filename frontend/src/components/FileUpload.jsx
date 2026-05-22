import { uploadInvoice } from "../services/invoiceApi";

import AIExtractionLoader from "../components/loaders/AIExtractionLoader";

import {
  Upload,
  CheckCircle2,
  Sparkles,
  FileSearch,
  ScanSearch,
  Receipt,
  FileText,
  X,
} from "lucide-react";

function FileUpload({
  image,
  setImage,
  setInvoiceData,
  setMetadata,
  loading,
  setLoading,
  setPreviewUrl,
  previewUrl,
  setActiveField,
  setTempImagePath,
  invoiceData,
  setValidation,
}) {
  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    setImage(file);

    setPreviewUrl(URL.createObjectURL(file));

    setInvoiceData(null);

    setActiveField(null);
  };

  const handleUpload = async () => {
    if (!image) return;

    const formData = new FormData();

    formData.append("invoice", image);

    try {
      setLoading(true);

      const data = await uploadInvoice(formData);

      console.log(data);

      setInvoiceData(data.data);

      setMetadata(data.metadata);

      setTempImagePath(data.imagePath);

      setValidation(data.validation);
    } catch (error) {
      console.log(error);

      alert(error.response?.data?.message || "Invoice extraction failed");
    } finally {
      setLoading(false);
    }
  };

  const removeFile = () => {
    setImage(null);

    setPreviewUrl(null);

    setInvoiceData(null);

    setActiveField(null);
  };

  const extractedFields = [
    {
      icon: Receipt,
      title: "Vendor Detection",
    },

    {
      icon: FileSearch,
      title: "Invoice Number",
    },

    {
      icon: ScanSearch,
      title: "Date Extraction",
    },

    {
      icon: Sparkles,
      title: "Tax & Totals",
    },

    {
      icon: FileSearch,
      title: "Line Item Parsing",
    },

    {
      icon: Sparkles,
      title: "BBox Highlighting",
    },
  ];

  const uploadCompleted = !!image;

  const extractionCompleted = !!invoiceData;

  return (
    <>
      {loading && <AIExtractionLoader />}

      <div className="relative overflow-hidden rounded-[32px] border border-zinc-200 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.05)] isolate">
        {/* ambient glow */}
        <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-gradient-to-br from-zinc-900/20 via-zinc-500/10 to-transparent blur-3xl"></div>

        <div className="relative p-6 lg:p-8">
          {/* header */}
          <div className="mb-8">
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-zinc-500" />

              <p className="text-xs uppercase tracking-[0.18em] font-medium text-zinc-500">
                AI Invoice Workspace
              </p>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 mt-3">
              AI Invoice Automation
            </h1>

            <p className="text-sm text-zinc-500 mt-3 max-w-2xl leading-relaxed">
              Upload invoices and let AI extract structured invoice data with
              intelligent OCR and smart field detection.
            </p>
          </div>

          {/* timeline */}
          <div className="mb-8">
            <div className="flex items-center justify-between gap-4">
              {/* step 1 */}
              <div className="flex-1 flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition ${
                    uploadCompleted
                      ? "bg-emerald-500 text-white"
                      : "bg-zinc-900 text-white"
                  }`}
                >
                  {uploadCompleted ? <CheckCircle2 size={18} /> : "1"}
                </div>

                <div>
                  <p className="text-sm font-semibold text-zinc-900">Upload</p>

                  <p className="text-xs text-zinc-500">Add invoice image</p>
                </div>
              </div>

              <div
                className={`flex-1 h-[2px] transition ${
                  uploadCompleted ? "bg-emerald-400" : "bg-zinc-200"
                }`}
              ></div>

              {/* step 2 */}
              <div className="flex-1 flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full border flex items-center justify-center text-sm font-semibold transition ${
                    loading
                      ? "bg-zinc-900 border-zinc-900 text-white"
                      : extractionCompleted
                        ? "bg-emerald-500 border-emerald-500 text-white"
                        : "bg-zinc-100 border-zinc-200 text-zinc-500"
                  }`}
                >
                  {extractionCompleted ? <CheckCircle2 size={18} /> : "2"}
                </div>

                <div>
                  <p className="text-sm font-semibold text-zinc-900">
                    AI Processing
                  </p>

                  <p className="text-xs text-zinc-500">Extract invoice data</p>
                </div>
              </div>

              <div
                className={`flex-1 h-[2px] transition ${
                  extractionCompleted ? "bg-emerald-400" : "bg-zinc-200"
                }`}
              ></div>

              {/* step 3 */}
              <div className="flex-1 flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full border flex items-center justify-center text-sm font-semibold transition ${
                    extractionCompleted
                      ? "bg-emerald-500 border-emerald-500 text-white"
                      : "bg-zinc-100 border-zinc-200 text-zinc-500"
                  }`}
                >
                  {extractionCompleted ? <CheckCircle2 size={18} /> : "3"}
                </div>

                <div>
                  <p className="text-sm font-semibold text-zinc-900">Results</p>

                  <p className="text-xs text-zinc-500">Review extraction</p>
                </div>
              </div>
            </div>
          </div>

          {/* main */}
          <div className="grid items-start grid-cols-1 xl:grid-cols-[1.1fr_0.9fr] gap-6">
            {/* left */}
            <div className="space-y-5">
              <div className="rounded-3xl border border-zinc-200 bg-zinc-50/40 p-5">
                {/* top */}
                <div className="mb-5">
                  <p className="text-xs uppercase tracking-wide font-medium text-zinc-500">
                    Upload & Preview
                  </p>

                  <h2 className="text-xl font-semibold tracking-tight text-zinc-900 mt-2">
                    Invoice Workspace
                  </h2>
                </div>

                {/* upload state */}
                {!image ? (
                  <label className="group relative flex flex-col items-center justify-center border-2 border-dashed border-zinc-200 rounded-3xl p-14 cursor-pointer hover:border-zinc-400 hover:bg-white transition overflow-hidden">
                    <input
                      type="file"
                      onChange={handleImageChange}
                      className="hidden"
                    />

                    <div className="w-20 h-20 rounded-[28px] bg-zinc-100 flex items-center justify-center mb-6">
                      <Upload size={34} className="text-zinc-700" />
                    </div>

                    <h3 className="text-lg font-semibold text-zinc-900">
                      Drag & drop invoice
                    </h3>

                    <p className="text-sm text-zinc-500 mt-2">
                      or click to browse
                    </p>

                    <p className="text-xs text-zinc-400 mt-4">
                      PNG, JPG, JPEG supported
                    </p>
                  </label>
                ) : (
                  <div className="space-y-5">
                    {/* uploaded file */}
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-white border border-emerald-200 flex items-center justify-center">
                          <FileText size={22} className="text-emerald-600" />
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-zinc-900 max-w-[220px] truncate">
                            {image?.name}
                          </p>

                          <p className="text-xs text-emerald-700 mt-1">
                            File uploaded successfully
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={removeFile}
                        className="w-9 h-9 rounded-xl bg-white border border-zinc-200 flex items-center justify-center hover:bg-zinc-50 transition"
                      >
                        <X size={16} className="text-zinc-600" />
                      </button>
                    </div>

                    {/* preview */}
                    <div className="rounded-3xl overflow-hidden border border-zinc-200 bg-zinc-100">
                      <div className="px-4 py-3 border-b border-zinc-200 bg-white flex items-center justify-between">
                        <div>
                          <p className="text-sm font-semibold text-zinc-900">
                            Document Preview
                          </p>

                          <p className="text-xs text-zinc-500 mt-1">
                            Uploaded invoice image
                          </p>
                        </div>

                        <div className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium">
                          Ready
                        </div>
                      </div>

                      <div className="flex items-center justify-center p-2 bg-zinc-100">
                        <img
                          src={previewUrl || image}
                          alt="Invoice Preview"
                          className="w-full max-h-[275px] object-contain rounded-2xl border border-zinc-200 bg-white"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* button */}
                <div className="mt-5">
                  <button
                    onClick={handleUpload}
                    disabled={!image || loading}
                    className="w-full h-12 rounded-2xl bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800 disabled:bg-zinc-400 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Extracting Invoice...
                      </>
                    ) : (
                      <>
                        <Upload size={17} />
                        {image ? "Extract Invoice" : "Upload Invoice"}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* right */}
            <div className="space-y-5">
              <div className="rounded-3xl border border-zinc-200 bg-white p-5">
                <div className="mb-5">
                  <p className="text-xs uppercase tracking-wide font-medium text-zinc-500">
                    Supported Extraction
                  </p>

                  <h2 className="text-xl font-semibold tracking-tight text-zinc-900 mt-2">
                    AI Detected Fields
                  </h2>
                </div>

                <div className="space-y-3">
                  {extractedFields.map((field, index) => {
                    const Icon = field.icon;

                    return (
                      <div
                        key={index}
                        className="flex items-center justify-between rounded-2xl border border-zinc-100 bg-zinc-50/70 px-4 py-4 hover:border-zinc-200 transition"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-11 h-11 rounded-2xl bg-white border border-zinc-200 flex items-center justify-center">
                            <Icon size={18} className="text-zinc-700" />
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-zinc-800">
                              {field.title}
                            </p>

                            <p className="text-xs text-zinc-500 mt-1">
                              AI extracted invoice information
                            </p>
                          </div>
                        </div>

                        <CheckCircle2 size={17} className="text-emerald-600" />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default FileUpload;

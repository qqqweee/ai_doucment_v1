import { useState } from "react";
import FileUpload from "../components/FileUpload";
import InvoiceForm from "../components/InvoiceForm";
import { saveInvoice } from "../services/invoiceApi";

function UploadInvoice() {
  const [image, setImage] = useState(null);

  const [invoiceData, setInvoiceData] = useState(null);

  const [metadata, setMetadata] = useState(null);

  const [tempImagePath, setTempImagePath] = useState("");

  const [loading, setLoading] = useState(false);

  const [saving, setSaving] = useState(false);

  const [previewUrl, setPreviewUrl] = useState("");

  const [activeField, setActiveField] = useState(null);

  const handleSaveInvoice = async () => {
    try {
      setSaving(true);

      const response = await saveInvoice({
        invoiceData,

        metadata,

        imagePath: tempImagePath,
      });

      alert(response.message);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save invoice");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-6xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-3xl font-bold mb-6 text-center">
          AI Invoice Automation
        </h1>

        <FileUpload
          image={image}
          setImage={setImage}
          setInvoiceData={setInvoiceData}
          setMetadata={setMetadata}
          loading={loading}
          setLoading={setLoading}
          setPreviewUrl={setPreviewUrl}
          setActiveField={setActiveField}
          setTempImagePath={setTempImagePath}
        />

        {invoiceData && (
          <InvoiceForm
            invoiceData={invoiceData}
            setInvoiceData={setInvoiceData}
            previewUrl={previewUrl}
            activeField={activeField}
            setActiveField={setActiveField}
            handleSaveInvoice={handleSaveInvoice}
            saving={saving}
            metadata={metadata}
          />
        )}
      </div>
    </div>
  );
}

export default UploadInvoice;

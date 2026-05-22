import { useState } from "react";
import FileUpload from "../components/FileUpload";
import InvoiceForm from "../components/InvoiceForm";
import { saveInvoice } from "../services/invoiceApi";

function UploadInvoice() {
  const [image, setImage] = useState(null);

  const [invoiceData, setInvoiceData] = useState(null);

  const [metadata, setMetadata] = useState(null);

  const [validation, setValidation] = useState(null);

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
        tempImagePath,
        validation,
      });

      alert(response.message);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save invoice");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto p-2 rounded-[32px] shadow-md">
        <FileUpload
          image={image}
          setImage={setImage}
          setInvoiceData={setInvoiceData}
          setMetadata={setMetadata}
          loading={loading}
          setLoading={setLoading}
          previewUrl={previewUrl}
          setPreviewUrl={setPreviewUrl}
          setActiveField={setActiveField}
          setTempImagePath={setTempImagePath}
          invoiceData={invoiceData}
          setValidation={setValidation}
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

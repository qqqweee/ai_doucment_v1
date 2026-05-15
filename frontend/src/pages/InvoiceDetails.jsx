import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import InvoiceForm from "../components/InvoiceForm";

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
    return <div className="p-10 text-center">Loading...</div>;
  }

  if (!invoiceData) {
    return <div className="p-10 text-center">Invoice not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-6xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Invoice Details</h1>

          <Link to="/" className="bg-black text-white px-4 py-2 rounded-lg">
            Back
          </Link>

          <button
            onClick={handleDeleteInvoice}
            className="bg-red-500 text-white px-4 py-2 rounded-lg"
          >
            Delete
          </button>
        </div>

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

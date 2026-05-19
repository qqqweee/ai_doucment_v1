import { useState } from "react";
import { saveManualInvoice } from "../services/invoiceApi";

export default function ManualInvoiceForm() {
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

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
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
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white shadow-xl rounded-2xl p-6 border border-gray-200">
        <h1 className="text-3xl font-bold mb-8">Manual Invoice Entry</h1>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="relative group">
            <label
              className={`
                absolute left-3 px-1 text-sm text-gray-600
                transition-all duration-200 z-10
                ${formData.invoiceNumber ? "-top-2 text-xs bg-white" : "top-3"}
                group-focus-within:-top-2
                group-focus-within:text-xs
                group-focus-within:bg-white
              `}
            >
              Invoice Number
            </label>

            <input
              type="text"
              name="invoiceNumber"
              value={formData.invoiceNumber}
              onChange={handleChange}
              className="border rounded-xl p-3 w-full focus:outline-none"
            />
          </div>

          <div className="relative group">
            <label
              className={`
                absolute left-3 px-1 text-sm text-gray-600
                transition-all duration-200 z-10
                ${formData.vendor ? "-top-2 text-xs bg-white" : "top-3"}
                group-focus-within:-top-2
                group-focus-within:text-xs
                group-focus-within:bg-white
              `}
            >
              Vendor
            </label>

            <input
              type="text"
              name="vendor"
              value={formData.vendor}
              onChange={handleChange}
              className="border rounded-xl p-3 w-full focus:outline-none"
            />
          </div>

          <div className="relative">
            <label className="absolute -top-2 left-3 bg-white px-1 text-sm text-gray-600 z-10">
              Invoice Date
            </label>

            <input
              type="date"
              name="invoiceDate"
              value={formData.invoiceDate}
              onChange={handleChange}
              className="border rounded-xl p-3 w-full focus:outline-none"
            />
          </div>

          <div className="relative">
            <label className="absolute -top-2 left-3 bg-white px-1 text-sm text-gray-600 z-10">
              Due Date
            </label>

            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className="border rounded-xl p-3 w-full focus:outline-none"
            />
          </div>

          <div className="relative group">
            <label
              className={`
                absolute left-3 px-1 text-sm text-gray-600
                transition-all duration-200 z-10
                ${formData.subtotal ? "-top-2 text-xs bg-white" : "top-3"}
                group-focus-within:-top-2
                group-focus-within:text-xs
                group-focus-within:bg-white
              `}
            >
              Subtotal
            </label>

            <input
              type="number"
              name="subtotal"
              value={formData.subtotal}
              onChange={handleChange}
              className="border rounded-xl p-3 w-full focus:outline-none"
            />
          </div>

          <div className="relative group">
            <label
              className={`
                absolute left-3 px-1 text-sm text-gray-600
                transition-all duration-200 z-10
                ${formData.tax ? "-top-2 text-xs bg-white" : "top-3"}
                group-focus-within:-top-2
                group-focus-within:text-xs
                group-focus-within:bg-white
              `}
            >
              Tax
            </label>

            <input
              type="number"
              name="tax"
              value={formData.tax}
              onChange={handleChange}
              className="border rounded-xl p-3 w-full focus:outline-none"
            />
          </div>

          <div className="relative group">
            <label
              className={`
              absolute left-3 px-1 text-sm text-gray-600
              transition-all duration-200 z-10
              ${formData.totalAmount ? "-top-2 text-xs bg-white" : "top-3"}
              group-focus-within:-top-2
              group-focus-within:text-xs
              group-focus-within:bg-white
            `}
            >
              Total Amount
            </label>

            <input
              type="number"
              name="totalAmount"
              value={formData.totalAmount}
              onChange={handleChange}
              className="border rounded-xl p-3 w-full focus:outline-none"
            />
          </div>

          <div className="relative group">
            <label
              className={`
              absolute left-3 px-1 text-sm text-gray-600
              transition-all duration-200 z-10
              ${formData.currency ? "-top-2 text-xs bg-white" : "top-3"}
              group-focus-within:-top-2
              group-focus-within:text-xs
              group-focus-within:bg-white
            `}
            >
              Currency
            </label>

            <input
              type="text"
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              className="border rounded-xl p-3 w-full focus:outline-none"
            />
          </div>

          <div className="relative group">
            <label
              className={`
                absolute left-3 px-1 text-sm text-gray-600
                transition-all duration-200 z-10
                ${formData.paymentMethod ? "-top-2 text-xs bg-white" : "top-3"}
                group-focus-within:-top-2
                group-focus-within:text-xs
                group-focus-within:bg-white
              `}
            >
              Payment Method
            </label>

            <input
              type="text"
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              className="border rounded-xl p-3 w-full focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Upload Invoice Image
            </label>

            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              className="w-full border rounded-xl p-3"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-black text-white rounded-xl p-3 mt-4 hover:opacity-90 transition md:col-span-2"
          >
            {loading ? "Saving..." : "Save Invoice"}
          </button>
        </form>
      </div>
    </div>
  );
}

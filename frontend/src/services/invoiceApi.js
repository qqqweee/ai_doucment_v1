import axios from "axios";

export const uploadInvoice =
  async (formData) => {

    const response =
      await axios.post(
        "http://localhost:5000/api/invoice/extract",
        formData
      );

    return response.data;

  };

export const saveInvoice = async (invoiceData) => {

  const response = await axios.post(
    "http://localhost:5000/api/invoice/save",
    invoiceData
  );

  return response.data;
};
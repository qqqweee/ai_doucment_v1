import axios from "axios";

export const uploadInvoice = async (formData) => {
  const response = await axios.post(
    "http://localhost:5000/api/invoice/extract",
    formData,
  );

  return response.data;
};

export const saveInvoice = async ({
  invoiceData,
  metadata,
  tempImagePath,
  validation,
}) => {
  const response = await axios.post("http://localhost:5000/api/invoice/save", {
    invoiceData,

    metadata,

    tempImagePath,

    validation,
  });

  return response.data;
};

export const getInvoices = async (search = "", page = 1) => {
  const response = await axios.get(
    `http://localhost:5000/api/invoice?search=${search}&page=${page}`,
  );

  return response.data;
};

export const getInvoiceById = async (id) => {
  const response = await axios.get(`http://localhost:5000/api/invoice/${id}`);

  return response.data;
};

export const updateInvoice = async (id, invoiceData) => {
  const response = await axios.put(
    `http://localhost:5000/api/invoice/${id}`,
    invoiceData,
  );

  return response.data;
};

export const deleteInvoice = async (id) => {
  const response = await axios.delete(
    `http://localhost:5000/api/invoice/${id}`,
  );

  return response.data;
};

export const saveManualInvoice = async (formData) => {
  const response = await axios.post(
    "http://localhost:5000/api/invoice/save-manual",
    formData,
  );

  return response.data;
};

import mongoose from "mongoose";

const invoiceFieldSchema =
  new mongoose.Schema(
    {
      value: {
        type: String,
        default: "",
      },

      bbox: {
        type: [Number],
        default: [],
      },
    },
    { _id: false }
  );

const invoiceSchema =
  new mongoose.Schema(
    {
      invoiceNumber:
        invoiceFieldSchema,

      vendor:
        invoiceFieldSchema,

      date: invoiceFieldSchema,

      totalAmount:
        invoiceFieldSchema,

      confidence: {
        type: String,
        default: "",
      },

      imageUrl: {
        type: String,
        default: "",
      },

      cloudinaryId: {
        type: String,
        default: "",
      },
    },
    {
      timestamps: true,
    }
  );

// Prevent duplicate invoices
invoiceSchema.index(
  {
    "invoiceNumber.value": 1,
    "vendor.value": 1,
  },
  {
    unique: true,
  }
);

const Invoice = mongoose.model(
  "Invoice",
  invoiceSchema
);

export default Invoice;
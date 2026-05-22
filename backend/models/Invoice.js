import mongoose from "mongoose";

const invoiceFieldSchema = new mongoose.Schema(
  {
    value: {
      type: String,
      default: null,
    },

    confidence: {
      type: Number,
      default: null,
    },

    bbox: {
      type: [Number],
      default: null,
    },
  },
  { _id: false },
);

const lineItemSchema = new mongoose.Schema(
  {
    description: invoiceFieldSchema,

    quantity: invoiceFieldSchema,

    unitPrice: invoiceFieldSchema,

    amount: invoiceFieldSchema,
  },
  { _id: false },
);

const attemptSchema = new mongoose.Schema(
  {
    provider: {
      type: String,
      default: "",
    },

    model: {
      type: String,
      default: "",
    },

    success: {
      type: Boolean,
      default: false,
    },

    executionTime: {
      type: Number,
      default: 0,
    },

    tokenUsage: {
      type: Number,
      default: 0,
    },

    estimatedCost: {
      type: Number,
      default: 0,
    },

    retryAttempt: {
      type: Number,
      default: 0,
    },

    errorType: {
      type: String,
      default: "",
    },

    reason: {
      type: String,
      default: "",
    },
  },
  { _id: false },
);

const invoiceSchema = new mongoose.Schema(
  {
    sourceType: {
      type: String,
      enum: ["ai", "manual"],
      default: "ai",
    },

    invoiceNumber: invoiceFieldSchema,

    vendor: invoiceFieldSchema,

    invoiceDate: invoiceFieldSchema,

    dueDate: invoiceFieldSchema,

    subtotal: invoiceFieldSchema,

    tax: invoiceFieldSchema,

    totalAmount: invoiceFieldSchema,

    currency: invoiceFieldSchema,

    paymentMethod: invoiceFieldSchema,

    lineItems: {
      type: [lineItemSchema],
      default: [],
    },

    isInvoice: {
      type: Boolean,
      default: true,
    },

    imageUrl: {
      type: String,
      default: "",
    },

    cloudinaryId: {
      type: String,
      default: "",
    },

    metadata: {
      modelUsed: {
        type: String,
        default: null,
      },

      executionTime: {
        type: Number,
        default: 0,
      },

      tokenUsage: {
        type: Number,
        default: 0,
      },

      estimatedCost: {
        type: Number,
        default: 0,
      },

      confidenceScore: {
        type: Number,
        default: 0,
      },

      extractionScore: {
        extractionScore: {
          type: Number,
          default: 0,
        },

        extractionQuality: {
          type: String,
          default: "unknown",
        },
      },

      attempts: {
        type: [attemptSchema],
        default: [],
      },
    },

    validation: {
      isValidInvoice: {
        type: Boolean,
        default: false,
      },

      errors: {
        type: [String],
        default: [],
      },

      warnings: {
        type: [String],
        default: [],
      },
    },
  },
  {
    timestamps: true,
  },
);

invoiceSchema.index(
  {
    "invoiceNumber.value": 1,
    "vendor.value": 1,
  },
  {
    unique: true,
    sparse: true,
  },
);

const Invoice = mongoose.model("Invoice", invoiceSchema);

export default Invoice;

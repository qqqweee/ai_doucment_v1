import mongoose from "mongoose";

const providerAttemptSchema = new mongoose.Schema(
  {
    provider: String,
    model: String,
    success: Boolean,
    executionTime: Number,
    errorType: String,
    retryAttempt: Number,
  },
  { _id: false },
);

const extractionAnalyticsSchema = new mongoose.Schema(
  {
    invoiceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Invoice",
    },

    sourceType: {
      type: String,
      enum: ["ai", "manual"],
      default: "ai",
    },
    dayKey: {
      type: String,
      default: "",
    },

    monthKey: {
      type: String,
      default: "",
    },

    yearKey: {
      type: String,
      default: "",
    },

    extractionSuccess: Boolean,

    isValidInvoice: Boolean,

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

    confidenceScore: Number,

    modelUsed: String,

    fallbackUsed: Boolean,

    retryCount: Number,

    executionTime: Number,

    tokenUsage: Number,

    estimatedCost: Number,

    fieldsDetected: Number,

    missingFields: [String],

    invalidFields: [String],

    bboxFieldsDetected: Number,

    lineItemCount: Number,

    currencyDetected: String,

    invoiceType: String,

    extractionWarnings: [String],

    providerAttempts: [providerAttemptSchema],
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("ExtractionAnalytics", extractionAnalyticsSchema);

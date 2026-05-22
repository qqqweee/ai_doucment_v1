export const buildAnalyticsPayload = ({
  invoiceData,
  metadata,
  validation,
}) => {
  const requiredFields = [
    "vendor",
    "invoiceNumber",
    "invoiceDate",
    "totalAmount",
  ];

  const missingFields = requiredFields.filter(
    (field) => !invoiceData?.[field]?.value,
  );

  const invalidFields = [];

  const fieldsDetected = Object.values(invoiceData).filter(
    (field) =>
      field &&
      typeof field === "object" &&
      field.value,
  ).length;

  const bboxFieldsDetected = Object.values(
    invoiceData,
  ).filter((field) => field?.bbox?.length)
    .length;

  const lineItemCount = Array.isArray(
    invoiceData?.lineItems,
  )
    ? invoiceData.lineItems.length
    : 0;

  const retryCount =
    metadata?.attempts?.length || 0;

  const fallbackUsed = retryCount > 1;

  const now = new Date();

  const dayKey = now
    .toISOString()
    .split("T")[0];

  const monthKey = `${now.getFullYear()}-${String(
    now.getMonth() + 1,
  ).padStart(2, "0")}`;

  const yearKey = String(
    now.getFullYear(),
  );

  return {
    sourceType:
      invoiceData?.sourceType || "ai",

    dayKey,

    monthKey,

    yearKey,

    extractionSuccess:
      metadata?.attempts?.some(
        (attempt) => attempt.success,
      ) || false,

    isValidInvoice:
      validation?.isValidInvoice ?? false,

    extractionScore:
      metadata?.extractionScore
        ?.extractionScore || 0,

    extractionQuality:
      metadata?.extractionScore
        ?.extractionQuality ||
      "Unknown",

    confidenceScore:
      metadata?.confidenceScore || 0,

    modelUsed:
      metadata?.modelUsed || "",

    fallbackUsed,

    retryCount,

    executionTime:
      metadata?.executionTime || 0,

    tokenUsage:
      metadata?.tokenUsage || 0,

    estimatedCost:
      metadata?.estimatedCost || 0,

    fieldsDetected,

    missingFields,

    invalidFields,

    bboxFieldsDetected,

    lineItemCount,

    currencyDetected:
      invoiceData?.currency?.value || "",

    invoiceType:
      invoiceData?.invoiceType?.value || "",

    extractionWarnings:
      validation?.warnings || [],

    providerAttempts:
      metadata?.attempts || [],
  };
};
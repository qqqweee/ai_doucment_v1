import ExtractionAnalytics from "../models/ExtractionAnalytics.js";

import { buildAnalyticsPayload } from "./analyticsPayloadBuilder.js";

export const saveExtractionAnalytics = async ({
  invoiceId,
  invoiceData,
  metadata,
  validation,
}) => {
  try {
    if (invoiceData?.sourceType === "manual") {
      return;
    }

    const analyticsPayload = buildAnalyticsPayload({
      invoiceData,
      metadata,
      validation,
    });

    await ExtractionAnalytics.create({
      invoiceId,

      ...analyticsPayload,
    });

    console.log("Analytics saved successfully");
  } catch (error) {
    console.log("Analytics save failed:");

    console.log(error.message);
  }
};

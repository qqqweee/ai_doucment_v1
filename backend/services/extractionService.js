import fs from "fs";

import { runAIExtraction } from "./aiRouter.js";

import { buildInvoicePrompt } from "../config/invoicePrompt.js";
import { scoreExtraction } from "./extractionScoringService.js";
import { validateInvoiceData } from "./validationService.js";

/*
===========================================================
FINAL EXTRACTION SERVICE
===========================================================

Responsibilities:
- read uploaded file
- convert to base64
- build prompt
- call AI router
- standardize response
- central orchestration layer

Controller should ONLY call this service.

===========================================================
*/

export const processInvoiceExtraction = async ({ filePath, mimeType }) => {
  try {
    // validate file
    if (!filePath || !fs.existsSync(filePath)) {
      throw new Error("Invoice file not found");
    }

    // convert file to base64
    const fileBuffer = await fs.promises.readFile(filePath);

    const base64File = fileBuffer.toString("base64");

    // build extraction prompt
    const prompt = buildInvoicePrompt();

    // run AI extraction
    const extractionResult = await runAIExtraction({
      prompt,
      fileData: base64File,
      mimeType,
    });

    // AI extraction failed
    if (!extractionResult.success) {
      throw new Error(extractionResult.error);
    }
    const extractionMetrics = scoreExtraction(extractionResult.data);

    const validationResult = validateInvoiceData(extractionResult.data);

    return {
      success: true,

      data: extractionResult.data,

      metadata: {
        ...extractionResult.metadata,

        extractionScore: {
          extractionScore: extractionMetrics.extractionScore,

          extractionQuality: extractionMetrics.extractionQuality,
        },

        confidenceScore: extractionMetrics.confidenceScore,
      },

      validation: validationResult,
    };
  } catch (error) {
    console.log("EXTRACTION SERVICE ERROR:");
    console.log(error.message);

    throw error;
  }
};

import { generateGeminiResponse } from "./geminiServices.js";
import { validateExtractionResponse } from "./responseValidationService.js";
import { normalizeInvoiceData } from "./invoiceNormalizer.js";

const MODELS = [
  "gemini-3.1-flash-lite",
  "gemini-3-flash-preview",
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
];

// const EXTRACTION_CONFIG = {
//   temperature: 0,
//   topP: 0.1,
//   topK: 1,
//   maxOutputTokens: 8192,
// };

function extractJson(text) {
  const jsonMatch = text.match(/\{[\s\S]*\}/);

  if (!jsonMatch) {
    throw new Error("No valid JSON found");
  }

  return jsonMatch[0];
}

function cleanJsonResponse(text) {
  try {
    const cleanedText = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const extractedJson = extractJson(cleanedText);

    try {
      return JSON.parse(extractedJson);
    } catch {
      const repaired = extractedJson
        .replace(/,\s*}/g, "}")
        .replace(/,\s*]/g, "]");

      return JSON.parse(repaired);
    }
  } catch {
    throw new Error("INVALID_JSON");
  }
}

function classifyError(error) {
  const message =
    error.message?.toLowerCase() || "";

  if (message.includes("429")) {
    return "RATE_LIMIT_ERROR";
  }

  if (message.includes("safety")) {
    return "SAFETY_BLOCK";
  }

  if (message.includes("invalid_json")) {
    return "INVALID_JSON";
  }

  if (message.includes("network")) {
    return "NETWORK_ERROR";
  }

  return "UNKNOWN_ERROR";
}

function calculateEstimatedCost({
  tokenUsage,
  model,
}) {
  const pricing = {
    "gemini-3.1-flash-lite": 0.000001,
    "gemini-2.5-flash": 0.000002,
    "gemini-2.5-flash-lite": 0.0000008,
    "gemini-3-flash-preview": 0.000003,
  };

  return Number(
    (
      (tokenUsage || 0) *
      (pricing[model] || 0)
    ).toFixed(6)
  );
}

export const runAIExtraction = async ({
  prompt,
  fileData,
  mimeType,
}) => {
  const overallStartTime = Date.now();

  const attempts = [];

  for (let i = 0; i < MODELS.length; i++) {
    const modelName = MODELS[i];

    const modelStartTime = Date.now();

    try {
      console.log(`Trying model: ${modelName}`);

      const rawResponse =
        await generateGeminiResponse({
          modelName,
          prompt,
          fileData,
          mimeType,
        });

      const modelExecutionTime =
        Date.now() - modelStartTime;

      const parsedResponse =
        cleanJsonResponse(rawResponse.text);

      const validatedResponse =
        validateExtractionResponse(
          parsedResponse
        );

      const normalizedResponse =
        normalizeInvoiceData(
          validatedResponse
        );

      const tokenUsage =
        rawResponse?.usageMetadata
          ?.totalTokenCount || 0;

      const estimatedCost =
        calculateEstimatedCost({
          tokenUsage,
          model: modelName,
        });

      attempts.push({
        provider: "google",

        model: modelName,

        success: true,

        executionTime:
          modelExecutionTime,

        tokenUsage,

        estimatedCost,

        retryAttempt: i + 1,
      });

      const totalExecutionTime =
        Date.now() -
        overallStartTime;

      console.log("SUCCESS");

      return {
        success: true,

        data: normalizedResponse,

        metadata: {
          modelUsed: modelName,

          executionTime:
            totalExecutionTime,

          attempts,

          tokenUsage,

          estimatedCost,
        },

        error: null,
      };
    } catch (error) {
      const modelExecutionTime =
        Date.now() - modelStartTime;

      const errorType =
        classifyError(error);

      console.log(
        `FAILED: ${modelName}`
      );

      console.log(error.message);

      attempts.push({
        provider: "google",

        model: modelName,

        success: false,

        executionTime:
          modelExecutionTime,

        tokenUsage: 0,

        estimatedCost: 0,

        errorType,

        reason: error.message,

        retryAttempt: i + 1,
      });

      if (
        errorType ===
        "SAFETY_BLOCK"
      ) {
        break;
      }
    }
  }

  const totalExecutionTime =
    Date.now() - overallStartTime;

  return {
    success: false,

    data: null,

    metadata: {
      modelUsed: null,

      executionTime:
        totalExecutionTime,

      attempts,

      tokenUsage: 0,

      estimatedCost: 0,
    },

    error: "All AI models failed",
  };
};
import { generateGeminiResponse } from "./geminiServices.js";
import { validateExtractionResponse } from "./responseValidationService.js";
import { normalizeInvoiceData } from "./invoiceNormalizer.js";

const MODELS = [
  "gemini-3.1-flash-lite",
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-3-flash-preview",
];

const EXTRACTION_CONFIG = {
  temperature: 0,
  topP: 0.1,
  topK: 1,
  maxOutputTokens: 8192,
};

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
  const message = error.message?.toLowerCase() || "";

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

export const runAIExtraction = async ({
  prompt,
  fileData,
  mimeType,
}) => {
  const startTime = Date.now();

  const attempts = [];

  for (const modelName of MODELS) {
    try {
      console.log(`Trying model: ${modelName}`);

      const rawResponse = await generateGeminiResponse({
        modelName,
        prompt,
        fileData,
        mimeType,
        generationConfig: EXTRACTION_CONFIG,
      });

      const parsedResponse =
        cleanJsonResponse(rawResponse);

      const validatedResponse =
        validateExtractionResponse(parsedResponse);

      const normalizedResponse =
        normalizeInvoiceData(validatedResponse);

      const executionTime = Date.now() - startTime;

      attempts.push({
        model: modelName,
        status: "success",
      });

      console.log(`success`);


      return {
        success: true,

        data: normalizedResponse,

        metadata: {
          modelUsed: modelName,
          executionTime,
          attempts,
        },

        error: null,
      };
    } catch (error) {
      const errorType = classifyError(error);

      console.log(`FAILED: ${modelName}`);

      console.log(error.message);

      attempts.push({
        model: modelName,
        status: "failed",
        errorType,
        reason: error.message,
      });

      if (errorType === "SAFETY_BLOCK") {
        break;
      }
    }
  }

  const executionTime = Date.now() - startTime;

  return {
    success: false,

    data: null,

    metadata: {
      modelUsed: null,
      executionTime,
      attempts,
    },

    error: "All AI models failed",
  };
};
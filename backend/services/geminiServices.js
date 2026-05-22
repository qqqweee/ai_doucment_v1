import { GoogleGenerativeAI } from "@google/generative-ai";

import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const generateGeminiResponse = async ({
  modelName,
  prompt,
  fileData,
  mimeType,
  generationConfig = {},
}) => {
  try {
    const model = genAI.getGenerativeModel({
      model: modelName,

      generationConfig,
    });

    const result = await model.generateContent([
      prompt,

      {
        inlineData: {
          mimeType,
          data: fileData,
        },
      },
    ]);

    const response = await result.response;

    const text = response.text();

    if (!text || !text.trim()) {
      throw new Error("EMPTY_RESPONSE");
    }

    return {
      text,

      usageMetadata: response.usageMetadata || {},
    };
  } catch (error) {
    console.log("GEMINI SERVICE ERROR:");

    console.log(error.message);

    throw error;
  }
};

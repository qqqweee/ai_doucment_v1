import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "fs-extra";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-3.1-flash-lite-preview",
});

const extractInvoiceData = async (imagePath, mimeType) => {
  try {
    const imageFile = await fs.readFile(imagePath);

    const imageBase64 = imageFile.toString("base64");

    const prompt = `
Analyze this invoice image carefully.

Extract these fields:
- invoiceNumber
- vendor
- date
- totalAmount
- confidence

Rules:
1. Return ONLY pure valid JSON
2. Do NOT return markdown
3. Do NOT use triple backticks
4. Do NOT add explanations
5. If a field is missing, return empty string
6. confidence should be a number from 0 to 100
7. bbox should contain approximate coordinates:
[x1, y1, x2, y2]

Return JSON in this exact format:

{
  "invoiceNumber": {
    "value": "",
    "bbox": []
  },

  "vendor": {
    "value": "",
    "bbox": []
  },

  "date": {
    "value": "",
    "bbox": []
  },

  "totalAmount": {
    "value": "",
    "bbox": []
  },

  "confidence": ""
}
`;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          mimeType: mimeType,
          data: imageBase64,
        },
      },
    ]);

    const response = await result.response;

    const rawText = response.text();

    const cleanedText = rawText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let parsedData;

    try {
      parsedData = JSON.parse(cleanedText);
    } catch (error) {
      parsedData = {
        invoiceNumber: "",
        vendor: "",
        date: "",
        totalAmount: "",
        confidence: "",
      };
    }

    return {
      invoiceNumber: parsedData.invoiceNumber || "",

      vendor: parsedData.vendor || "",

      date: parsedData.date || "",

      totalAmount: parsedData.totalAmount || "",

      confidence: parsedData.confidence || "",
    };
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export default extractInvoiceData;

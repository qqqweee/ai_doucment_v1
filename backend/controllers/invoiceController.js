import fs from "fs";

import extractInvoiceData from "../services/geminiServices.js";
import Invoice from "../models/Invoice.js";

export const testInvoiceExtraction = async (req, res) => {
  try {
    const sampleText =
      "Invoice number 123 from Amazon total amount 500";

    const result = await extractInvoiceData(sampleText);

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const extractInvoice = async (req, res) => {
  try {
    const imagePath = req.file.path;

    const mimeType = req.file.mimetype;

    const result = await extractInvoiceData(
      imagePath,
      mimeType
    );

    // delete uploaded image after extraction
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.log(error);

    // delete uploaded image even if error happens
    if (
      req.file?.path &&
      fs.existsSync(req.file.path)
    ) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const saveInvoice = async (req, res) => {
  try {
    const invoiceData = req.body;

    if (!invoiceData) {
      return res.status(400).json({
        success: false,
        message: "Invoice data is required",
      });
    }

    const savedInvoice = await Invoice.create(
      invoiceData
    );

    return res.status(201).json({
      success: true,
      message: "Invoice saved successfully",
      data: savedInvoice,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Invoice already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
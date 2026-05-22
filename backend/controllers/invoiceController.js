import fs from "fs";
import uploadToCloudinary from "../services/cloudinaryService.js";
// import extractInvoiceData from "../services/geminiServices.js";
import Invoice from "../models/Invoice.js";
import cloudinary from "../config/cloudinary.js";
import { processInvoiceExtraction } from "../services/extractionService.js";
import { saveExtractionAnalytics } from "../services/analyticsService.js";
import ExtractionAnalytics from "../models/ExtractionAnalytics.js";

// export const testInvoiceExtraction = async (req, res) => {
//   try {
//     const sampleText = "Invoice number 123 from Amazon total amount 500";

//     const result = await extractInvoiceData(sampleText);

//     res.json({
//       success: true,
//       data: result,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

export const extractInvoice = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Invoice image is required",
      });
    }

    const imagePath = req.file.path;

    const mimeType = req.file.mimetype;

    const extractionResult = await processInvoiceExtraction({
      filePath: imagePath,
      mimeType,
    });

    return res.status(200).json({
      success: true,

      data: extractionResult.data,

      metadata: extractionResult.metadata,

      validation: extractionResult.validation,

      imagePath,
    });
  } catch (error) {
    console.log("EXTRACTION CONTROLLER ERROR:");

    console.log(error.message);

    if (req.file?.path && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    return res.status(500).json({
      success: false,

      message: error.message || "Invoice extraction failed",
    });
  }
};

export const saveInvoice = async (req, res) => {
  try {
    const { tempImagePath, invoiceData, metadata, validation } = req.body;

    if (!invoiceData) {
      return res.status(400).json({
        success: false,
        message: "Invoice data is required",
      });
    }

    let imageUrl = "";
    let cloudinaryId = "";

    // upload image to cloudinary
    if (tempImagePath) {
      const uploadedImage = await uploadToCloudinary(tempImagePath);

      imageUrl = uploadedImage.imageUrl;

      cloudinaryId = uploadedImage.cloudinaryId;

      // delete temp local file
      if (fs.existsSync(tempImagePath)) {
        fs.unlinkSync(tempImagePath);
      }
    }

    // console.log("INVOICE SAVE PAYLOAD:");

    // console.log(
    //   JSON.stringify(
    //     {
    //       ...invoiceData,

    //       metadata,

    //       imageUrl,

    //       cloudinaryId,
    //     },
    //     null,
    //     2,
    //   ),
    // );

    // save invoice
    const savedInvoice = await Invoice.create({
      ...invoiceData,

      metadata,

      validation,

      imageUrl,

      cloudinaryId,
    });
    
    // save analytics
    await saveExtractionAnalytics({
      invoiceId: savedInvoice._id,

      invoiceData: savedInvoice.toObject(),

      metadata: savedInvoice.metadata,

      validation: savedInvoice.validation,
    });

    return res.status(201).json({
      success: true,

      message: "Invoice saved successfully",

      data: savedInvoice,
    });
  } catch (error) {
    console.log("ERROR CODE:");
    console.log(error.code);

    console.log("ERROR MESSAGE:");
    console.log(error.message);

    console.log("KEY PATTERN:");
    console.log(error.keyPattern);

    console.log("KEY VALUE:");
    console.log(error.keyValue);

    console.log("FULL ERROR:");
    console.log(error);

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

export const getInvoices = async (req, res) => {
  try {
    const { search = "" } = req.query;

    const page = Number(req.query.page) || 1;

    const limit = 10;

    const skip = (page - 1) * limit;

    const query = {
      $or: [
        {
          "invoiceNumber.value": {
            $regex: search,
            $options: "i",
          },
        },

        {
          "vendor.value": {
            $regex: search,
            $options: "i",
          },
        },
      ],
    };

    const totalInvoices = await Invoice.countDocuments(query);

    const totalPages = Math.ceil(totalInvoices / limit);

    const invoices = await Invoice.find(query)
      .sort({
        createdAt: -1,
      })
      .skip(skip)
      .limit(limit);

    return res.status(200).json({
      success: true,

      data: invoices,

      pagination: {
        totalInvoices,
        totalPages,
        currentPage: page,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getInvoiceById = async (req, res) => {
  try {
    const { id } = req.params;

    const invoice = await Invoice.findById(id);

    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: invoice,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateInvoice = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedInvoice = await Invoice.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
    });

    if (!updatedInvoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Invoice updated successfully",
      data: updatedInvoice,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteInvoice = async (req, res) => {
  try {
    const { id } = req.params;

    const invoice = await Invoice.findById(id);

    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice not found",
      });
    }

    // delete cloudinary image
    if (invoice.cloudinaryId) {
      await cloudinary.uploader.destroy(invoice.cloudinaryId);
    }

    await ExtractionAnalytics.findOneAndDelete({
      invoiceId: id,
    });

    await Invoice.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Invoice deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const saveManualInvoice = async (req, res) => {
  try {
    const invoiceData = JSON.parse(req.body.invoiceData);

    let imageUrl = "";
    let cloudinaryId = "";

    if (req.file?.path) {
      const uploadedImage = await uploadToCloudinary(req.file.path);

      imageUrl = uploadedImage.imageUrl;

      cloudinaryId = uploadedImage.cloudinaryId;

      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
    }

    const savedInvoice = await Invoice.create({
      sourceType: "manual",

      ...invoiceData,

      imageUrl,

      cloudinaryId,
    });

    return res.status(201).json({
      success: true,
      message: "Manual invoice saved successfully",
      data: savedInvoice,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

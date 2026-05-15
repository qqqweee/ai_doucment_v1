import express from "express";

import {
  extractInvoice,
  getInvoices,
  saveInvoice,
  // testInvoiceExtraction,
  getInvoiceById,
  updateInvoice,
  deleteInvoice,
} from "../controllers/invoiceController.js";

import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

// router.post("/test", testInvoiceExtraction);

router.post("/extract", upload.single("invoice"), extractInvoice);

router.post("/save", upload.single("image"), saveInvoice);

router.get("/", getInvoices);

router.get("/:id", getInvoiceById);

router.put("/:id", updateInvoice);

router.delete("/:id", deleteInvoice);

export default router;

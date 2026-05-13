import express from "express";

import {
  testInvoiceExtraction,
  extractInvoice,
  saveInvoice,
} from "../controllers/invoiceController.js";

import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/test", testInvoiceExtraction);

router.post(
  "/extract",
  upload.single("invoice"),
  extractInvoice
);

router.post("/save", saveInvoice);

export default router;
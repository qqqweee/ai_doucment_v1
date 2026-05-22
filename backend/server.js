import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import invoiceRoutes from "./routes/invoiceRoutes.js";
import connectDB from "./config/db.js";

import cron from "node-cron";
import { cleanupUploads } from "./services/cleanupService.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/invoice", invoiceRoutes);
app.use("/api/analytics", analyticsRoutes);

app.get("/", (req, res) => {
  res.send("Backend Running");
});

// Run every 30 minutes
cron.schedule("*/30 * * * *", () => {
  console.log("Running uploads cleanup...");

  cleanupUploads();
});

const PORT = 5000;
connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
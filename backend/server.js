import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import invoiceRoutes from "./routes/invoiceRoutes.js";
import connectDB from "./config/db.js";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/invoice", invoiceRoutes);

app.get("/", (req, res) => {
  res.send("Backend Running");
});

const PORT = 5000;
connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
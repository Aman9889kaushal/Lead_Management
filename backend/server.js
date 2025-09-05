import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import leadsRouter from "./routes/leads.js";
import mongoose from "mongoose";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const MONGO_URI = process.env.MONGO_URI;

// If a Mongo URI is provided, connect; else fall back to in-memory store handled by controller.
if (MONGO_URI) {
  mongoose.connect(MONGO_URI).then(() => {
    console.log("✅ MongoDB connected");
  }).catch((e) => {
    console.error("MongoDB connection failed, continuing with in-memory store.", e.message);
  });
} else {
  console.log("ℹ️ No MONGO_URI provided. Using in-memory store.");
}

app.use("/api/leads", leadsRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 API running on http://localhost:${PORT}`));

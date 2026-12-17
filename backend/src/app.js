import express from "express";
import cors from "cors";

import "./config/supabase.js";

const app = express();

const FRONTEND_URL =
  process.env.FRONTEND_URL || "http://localhost:5173";


// CORS middleware
app.use(
  cors({
    origin: FRONTEND_URL,
  })
);

// JSON middleware
app.use(express.json());

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to FinTrack API",
  });
});

// Health check endpoint
app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "FinTrack API is running",
  });
});

export default app;
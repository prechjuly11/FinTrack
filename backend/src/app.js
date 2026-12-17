import express from "express";
import cors from "cors";

const app = express();

// CORS middleware
app.use(
  cors({
    origin: "http://localhost:5173",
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
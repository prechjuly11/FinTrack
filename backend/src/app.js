import express from "express";

import cors from "cors";

import "./config/supabase.js";


// ==========================================
// INITIALIZE EXPRESS APPLICATION
// ==========================================

const app = express();


// ==========================================
// ENVIRONMENT CONFIGURATION
// ==========================================

const FRONTEND_URL =
    process.env.FRONTEND_URL || "http://localhost:5173";


// ==========================================
// GLOBAL MIDDLEWARE
// ==========================================


// CORS middleware.

app.use(
    cors({
        origin: FRONTEND_URL
    })
);


// JSON request body middleware.

app.use(
    express.json({
        limit: "1mb"
    })
);


// ==========================================
// ROOT ENDPOINT
// GET /
// ==========================================

app.get("/", (req, res) => {
    return res.status(200).json({
        message: "Welcome to FinTrack API"
    });
});


// ==========================================
// HEALTH CHECK ENDPOINT
// GET /api/v1/health
// ==========================================

app.get("/api/v1/health", (req, res) => {
    return res.status(200).json({
        success: true,

        message: "FinTrack API is running"
    });
});


// ==========================================
// EXPORT EXPRESS APPLICATION
// ==========================================

export default app;
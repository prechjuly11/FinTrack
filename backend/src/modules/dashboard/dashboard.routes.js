import { Router } from "express";

import { requireAuth } from "../../middleware/authMiddleware.js";

import {
    getMyDashboardSummary,
    getMyDashboardTrends,
    getMyBreakdown,
    getMyConvertedSummary
} from "./dashboard.controller.js";


const router = Router();


// ==========================================
// GET DASHBOARD SUMMARY
// ==========================================

router.get(
    "/summary",
    requireAuth,
    getMyDashboardSummary
);


// ==========================================
// GET FINANCIAL TRENDS
// ==========================================

router.get(
    "/trends",
    requireAuth,
    getMyDashboardTrends
);


// ==========================================
// GET EXPENSE BREAKDOWN
// ==========================================

router.get(
    "/breakdown",
    requireAuth,
    getMyBreakdown
);


// ==========================================
// GET CONVERTED FINANCIAL SUMMARY
// ==========================================

router.get(
    "/converted",
    requireAuth,
    getMyConvertedSummary
);


export default router;
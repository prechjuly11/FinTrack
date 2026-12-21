import { Router } from "express";

import { requireAuth } from "../../middleware/authMiddleware.js";

import {
    getMyDashboardSummary,
    getMyDashboardTrends
} from "./dashboard.controller.js";

const router = Router();

router.get(
    "/summary",
    requireAuth,
    getMyDashboardSummary
);

router.get(
    "/trends",
    requireAuth,
    getMyDashboardTrends
);

export default router;
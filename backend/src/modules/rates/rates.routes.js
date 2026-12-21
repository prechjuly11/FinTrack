import { Router } from "express";

import { requireAuth } from "../../middleware/authMiddleware.js";

import { refreshRate } from "./rates.service.js";


const router = Router();


// ==========================================
// GET CURRENT EXCHANGE RATE
// GET /api/rates
// ==========================================

router.get("/", requireAuth, async (req, res, next) => {
    try {

        const rate = await refreshRate(req.db);

        const staleDuration = 36 * 60 * 60 * 1000;

        const isStale =
            !rate ||
            Date.now() - Date.parse(rate.effective_at) > staleDuration;

        return res.status(200).json({
            rate: rate,
            stale: isStale
        });

    } catch (error) {

        next(error);

    }
});


export default router;
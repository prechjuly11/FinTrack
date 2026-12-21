import { Router } from "express";

import { requireAuth } from "../../middleware/authMiddleware.js";

import { prepareRate } from "../rates/rates.service.js";

import * as controller from "./savings.controller.js";


const router = Router();


// ==========================================
// AUTHENTICATION MIDDLEWARE
// ==========================================

router.use(requireAuth);


// ==========================================
// GET ALL SAVINGS GOALS
// GET /api/savings
// ==========================================

router.get(
    "/",
    controller.list
);


// ==========================================
// CREATE SAVINGS GOAL
// POST /api/savings
// ==========================================

router.post(
    "/",
    controller.create
);


// ==========================================
// UPDATE SAVINGS GOAL
// PATCH /api/savings/:id
// ==========================================

router.patch(
    "/:id",
    controller.update
);


// ==========================================
// ARCHIVE SAVINGS GOAL
// PATCH /api/savings/:id/archive
// ==========================================

router.patch(
    "/:id/archive",
    controller.archive
);


// ==========================================
// GET SAVINGS CONTRIBUTIONS
// GET /api/savings/:id/contributions
// ==========================================

router.get(
    "/:id/contributions",
    controller.contributions
);


// ==========================================
// CREATE SAVINGS CONTRIBUTION
// POST /api/savings/:id/contributions
// ==========================================

router.post(
    "/:id/contributions",
    prepareRate,
    controller.contribute
);


// ==========================================
// DELETE SAVINGS CONTRIBUTION
// DELETE /api/savings/:id/contributions/:contributionId
// ==========================================

router.delete(
    "/:id/contributions/:contributionId",
    controller.removeContribution
);


export default router;
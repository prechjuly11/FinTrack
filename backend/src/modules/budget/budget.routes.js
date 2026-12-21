import { Router } from "express";

import { requireAuth } from "../../middleware/authMiddleware.js";

import { prepareRate } from "../rates/rates.service.js";

import * as controller from "./budget.controller.js";


const router = Router();


// ==========================================
// AUTHENTICATION MIDDLEWARE
// ==========================================

router.use(requireAuth);


// ==========================================
// GET MONTHLY BUDGETS
// GET /api/budgets
// ==========================================

router.get(
    "/",
    controller.list
);


// ==========================================
// CREATE BUDGET
// POST /api/budgets
// ==========================================

router.post(
    "/",
    prepareRate,
    controller.create
);


// ==========================================
// UPDATE BUDGET
// PATCH /api/budgets/:id
// ==========================================

router.patch(
    "/:id",
    prepareRate,
    controller.update
);


// ==========================================
// DELETE BUDGET
// DELETE /api/budgets/:id
// ==========================================

router.delete(
    "/:id",
    controller.remove
);


export default router;
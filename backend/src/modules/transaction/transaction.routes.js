import { Router } from "express";

import { requireAuth } from "../../middleware/authMiddleware.js";

import { prepareRate } from "../rates/rates.service.js";

import {
    getMyTransactions,
    createMyTransaction,
    updateMyTransaction,
    deleteMyTransaction
} from "./transaction.controller.js";


const router = Router();


// ==========================================
// AUTHENTICATION MIDDLEWARE
// ==========================================

router.use(requireAuth);


// ==========================================
// GET ALL USER TRANSACTIONS
// GET /api/transactions
// ==========================================

router.get(
    "/",
    getMyTransactions
);


// ==========================================
// CREATE TRANSACTION
// POST /api/transactions
// ==========================================

router.post(
    "/",
    prepareRate,
    createMyTransaction
);


// ==========================================
// UPDATE TRANSACTION
// PATCH /api/transactions/:id
// ==========================================

router.patch(
    "/:id",
    prepareRate,
    updateMyTransaction
);


// ==========================================
// DELETE TRANSACTION
// DELETE /api/transactions/:id
// ==========================================

router.delete(
    "/:id",
    deleteMyTransaction
);


export default router;
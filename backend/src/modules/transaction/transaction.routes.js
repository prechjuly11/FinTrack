import { Router } from "express";

import { requireAuth } from "../../middleware/authMiddleware.js";

import {
    getMyTransactions,
    createMyTransaction,
    updateMyTransaction,
    deleteMyTransaction
} from "./transaction.controller.js";

const router = Router();

router.get("/", requireAuth, getMyTransactions);

router.post("/", requireAuth, createMyTransaction);

router.patch("/:id", requireAuth, updateMyTransaction);

router.delete("/:id", requireAuth, deleteMyTransaction);

export default router;
import { Router } from "express";

import { requireAuth } from "../../middleware/authMiddleware.js";

import {
    getMyTransactions,
    createMyTransaction
} from "./transaction.controller.js";

const router = Router();

router.get("/", requireAuth, getMyTransactions);

router.post("/", requireAuth, createMyTransaction);

export default router;
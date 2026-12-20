import { Router } from "express";

import { requireAuth } from "../../middleware/authMiddleware.js";

import { getMyTransactions } from "./transaction.controller.js";

const router = Router();

router.get("/", requireAuth, getMyTransactions);

export default router;
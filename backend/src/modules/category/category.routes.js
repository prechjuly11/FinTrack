import { Router } from "express";

import { requireAuth } from "../../middleware/authMiddleware.js";

import {
    getMyCategories,
    createMyCategory,
    renameMyCategory,
    archiveMyCategory
} from "./category.controller.js";

const router = Router();

router.get("/", requireAuth, getMyCategories);

router.post("/", requireAuth, createMyCategory);

router.patch("/:id", requireAuth, renameMyCategory);

router.patch("/:id/archive", requireAuth, archiveMyCategory);

export default router;
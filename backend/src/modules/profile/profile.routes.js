import { Router } from "express";

import { requireAuth } from "../../middleware/authMiddleware.js";
import { getMyProfile } from "./profile.controller.js";

const router = Router();

router.get("/", requireAuth, getMyProfile);

export default router;
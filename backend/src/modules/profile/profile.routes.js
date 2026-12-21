import { Router } from "express";

import { requireAuth } from "../../middleware/authMiddleware.js";

import {
    getMyProfile,
    updateMyProfile
} from "./profile.controller.js";


const router = Router();


// ==========================================
// GET AUTHENTICATED USER PROFILE
// ==========================================

router.get(
    "/",
    requireAuth,
    getMyProfile
);


// ==========================================
// UPDATE AUTHENTICATED USER PROFILE
// ==========================================

router.patch(
    "/",
    requireAuth,
    updateMyProfile
);


export default router;
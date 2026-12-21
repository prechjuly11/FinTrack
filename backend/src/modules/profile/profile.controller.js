import {
    getProfile,
    updateProfile
} from "./profile.service.js";

import { AppError } from "../../utils/AppError.js";

import {
    text,
    currency,
    required
} from "../../utils/validation.js";


// ==========================================
// GET AUTHENTICATED USER PROFILE
// ==========================================

export async function getMyProfile(req, res, next) {
    try {

        const profile = await getProfile(
            req.db,
            req.user.id
        );

        if (!profile) {
            throw new AppError(
                "User profile not found.",
                404
            );
        }

        return res.status(200).json({
            message: "Profile retrieved successfully.",
            profile: profile
        });

    } catch (error) {

        next(error);

    }
}


// ==========================================
// UPDATE AUTHENTICATED USER PROFILE
// ==========================================

export async function updateMyProfile(req, res, next) {
    try {

        const body = req.body ?? {};

        const supportedLanguages = ["en", "km"];

        if (!supportedLanguages.includes(body.language)) {
            throw new AppError(
                "Invalid language.",
                400
            );
        }

        const values = {
            display_name: text(body.display_name),

            preferred_currency: currency(
                body.preferred_currency
            ),

            language: body.language
        };

        const result = await updateProfile(
            req.db,
            req.user.id,
            values
        );

        const profile = required(result);

        return res.status(200).json({
            message: "Profile updated successfully.",
            profile: profile
        });

    } catch (error) {

        next(error);

    }
}
import { getProfile } from "./profile.service.js";
import { AppError } from "../../utils/AppError.js";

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
            profile
        });

    } catch (error) {
        next(error);
    }
}
import {
    getDashboardSummary,
    getDashboardTrends
} from "./dashboard.service.js";

function getCurrentMonth() {
    const cambodiaDate = new Date(
        Date.now() + 7 * 60 * 60 * 1000
    );

    return cambodiaDate
        .toISOString()
        .slice(0, 7) + "-01";
}

export async function getMyDashboardSummary(req, res, next) {
    try {
        const month = getCurrentMonth();

        const summary = await getDashboardSummary(
            req.db,
            month
        );

        return res.status(200).json({
            message: "Dashboard summary retrieved successfully.",
            month,
            summary
        });

    } catch (error) {
        next(error);
    }
}

export async function getMyDashboardTrends(req, res, next) {
    try {
        const month = getCurrentMonth();

        const trends = await getDashboardTrends(
            req.db,
            month
        );

        return res.status(200).json({
            message: "Dashboard trends retrieved successfully.",
            trends
        });

    } catch (error) {
        next(error);
    }
}